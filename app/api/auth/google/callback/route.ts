import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  BP_GOOGLE_OAUTH_NEXT_COOKIE,
  BP_GOOGLE_OAUTH_STATE_COOKIE,
  BP_PLAN_COOKIE,
  BP_SESSION_COOKIE,
} from "@/lib/auth/cookies";
import { ensureGoogleUser } from "@/lib/auth/ensure-google-user";
import {
  exchangeGoogleAuthCode,
  fetchGoogleUserProfile,
} from "@/lib/auth/google-oauth";
import { postAuthSignupRedirectPath } from "@/lib/auth/post-auth-redirect";
import { safeInternalPath } from "@/lib/auth/safe-next";
import { sessionCookieAttributes } from "@/lib/auth/session";

export const runtime = "nodejs";

function signupErrorRedirect(request: Request, code: string): NextResponse {
  const u = new URL("/signup", request.url);
  u.searchParams.set("error", code);
  return NextResponse.redirect(u);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const err = url.searchParams.get("error");
  if (err === "access_denied") {
    return signupErrorRedirect(request, "google_denied");
  }

  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  if (!code || !state) {
    return signupErrorRedirect(request, "google_failed");
  }

  const jar = await cookies();
  const expectedState = jar.get(BP_GOOGLE_OAUTH_STATE_COOKIE)?.value;
  const nextStored = jar.get(BP_GOOGLE_OAUTH_NEXT_COOKIE)?.value ?? null;
  const nextPath = safeInternalPath(nextStored);

  jar.delete(BP_GOOGLE_OAUTH_STATE_COOKIE);
  jar.delete(BP_GOOGLE_OAUTH_NEXT_COOKIE);

  if (!expectedState || state !== expectedState) {
    return signupErrorRedirect(request, "google_failed");
  }

  const tokenResult = await exchangeGoogleAuthCode(request, code);
  if ("error" in tokenResult) {
    return signupErrorRedirect(request, "google_failed");
  }

  const profileResult = await fetchGoogleUserProfile(tokenResult.accessToken);
  if ("error" in profileResult) {
    return signupErrorRedirect(request, "google_failed");
  }

  if (!profileResult.verifiedEmail) {
    return signupErrorRedirect(request, "google_unverified");
  }

  const userResult = await ensureGoogleUser(profileResult);
  if ("error" in userResult) {
    return signupErrorRedirect(request, "google_email_password");
  }

  jar.set(BP_SESSION_COOKIE, userResult.userId, sessionCookieAttributes);

  const planSlug = jar.get(BP_PLAN_COOKIE)?.value ?? "";
  const dest = postAuthSignupRedirectPath(planSlug, nextPath);
  return NextResponse.redirect(new URL(dest, request.url));
}
