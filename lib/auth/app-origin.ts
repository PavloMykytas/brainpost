/**
 * Canonical site origin for OAuth redirect_uri and post-login redirects.
 * Prefer `NEXT_PUBLIC_APP_URL` in production so it matches Google Cloud Console.
 */
export function appOriginFromRequest(request: Request): string {
  const explicit = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/$/, "");
  if (explicit) return explicit;

  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
  const protoHeader = request.headers.get("x-forwarded-proto");
  const proto =
    protoHeader ??
    (host.startsWith("localhost") || host.startsWith("127.0.0.1") ? "http" : "https");

  if (!host) return "http://localhost:3000";
  return `${proto}://${host}`;
}
