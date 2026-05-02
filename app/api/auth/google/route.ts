import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  BP_GOOGLE_OAUTH_NEXT_COOKIE,
  BP_GOOGLE_OAUTH_STATE_COOKIE,
} from "@/lib/auth/cookies";
import { safeInternalPath } from "@/lib/auth/safe-next";
import { buildGoogleAuthorizeUrl } from "@/lib/auth/google-oauth";

export const runtime = "nodejs";

const oauthCookieBase = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  secure: process.env.NODE_ENV === "production",
  maxAge: 600,
} as const;

export async function GET(request: Request) {
  const url = new URL(request.url);
  const nextRaw = url.searchParams.get("next");
  const nextPath = safeInternalPath(nextRaw);

  const state = randomBytes(24).toString("hex");
  const authorizeUrl = buildGoogleAuthorizeUrl(request, state);
  if (!authorizeUrl) {
    return NextResponse.redirect(
      new URL("/signup?error=google_not_configured", request.url),
    );
  }

  const jar = await cookies();
  jar.set(BP_GOOGLE_OAUTH_STATE_COOKIE, state, oauthCookieBase);
  if (nextPath) {
    jar.set(BP_GOOGLE_OAUTH_NEXT_COOKIE, nextPath, oauthCookieBase);
  } else {
    jar.delete(BP_GOOGLE_OAUTH_NEXT_COOKIE);
  }

  return NextResponse.redirect(authorizeUrl);
}
