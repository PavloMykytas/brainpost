import { appOriginFromRequest } from "./app-origin";

const GOOGLE_AUTH = "https://accounts.google.com/o/oauth2/v2/auth";
const GOOGLE_TOKEN = "https://oauth2.googleapis.com/token";
const GOOGLE_USERINFO = "https://www.googleapis.com/oauth2/v2/userinfo";

const OAUTH_SCOPES = ["openid", "email", "profile"].join(" ");

export type GoogleProfile = {
  sub: string;
  email: string;
  name: string;
  verifiedEmail: boolean;
};

export function googleOAuthRedirectPath(): string {
  return "/api/auth/google/callback";
}

export function buildGoogleAuthorizeUrl(
  request: Request,
  state: string,
): string | null {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  if (!clientId) return null;

  const origin = appOriginFromRequest(request);
  const redirectUri = `${origin}${googleOAuthRedirectPath()}`;

  const u = new URL(GOOGLE_AUTH);
  u.searchParams.set("client_id", clientId);
  u.searchParams.set("redirect_uri", redirectUri);
  u.searchParams.set("response_type", "code");
  u.searchParams.set("scope", OAUTH_SCOPES);
  u.searchParams.set("state", state);
  u.searchParams.set("prompt", "select_account");
  return u.toString();
}

export async function exchangeGoogleAuthCode(
  request: Request,
  code: string,
): Promise<{ accessToken: string } | { error: string }> {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) {
    return { error: "missing_config" };
  }

  const origin = appOriginFromRequest(request);
  const redirectUri = `${origin}${googleOAuthRedirectPath()}`;

  const body = new URLSearchParams({
    code,
    client_id: clientId,
    client_secret: clientSecret,
    redirect_uri: redirectUri,
    grant_type: "authorization_code",
  });

  const res = await fetch(GOOGLE_TOKEN, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  if (!res.ok) {
    return { error: "token_exchange" };
  }

  const json = (await res.json()) as { access_token?: string };
  if (!json.access_token) {
    return { error: "no_access_token" };
  }

  return { accessToken: json.access_token };
}

export async function fetchGoogleUserProfile(
  accessToken: string,
): Promise<GoogleProfile | { error: string }> {
  const res = await fetch(GOOGLE_USERINFO, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!res.ok) {
    return { error: "userinfo" };
  }

  const j = (await res.json()) as {
    id?: string;
    email?: string;
    verified_email?: boolean;
    name?: string;
  };

  const sub = j.id?.trim();
  const email = j.email?.trim().toLowerCase() ?? "";
  if (!sub || !email) {
    return { error: "incomplete_profile" };
  }

  return {
    sub,
    email,
    name: (j.name?.trim() || email.split("@")[0] || "User").slice(0, 120),
    verifiedEmail: j.verified_email === true,
  };
}
