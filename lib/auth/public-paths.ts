/**
 * App paths that must stay reachable without a session (marketing, signup, pricing).
 * When you add auth middleware, allow these before checking cookies.
 */
const PUBLIC_PATHNAMES = new Set([
  "/",
  "/signup",
  "/pricing",
  "/intake",
  "/terms",
  "/privacy",
]);

export function isPublicPathname(pathname: string): boolean {
  if (PUBLIC_PATHNAMES.has(pathname)) return true;
  return false;
}
