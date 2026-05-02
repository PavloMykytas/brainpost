/** Allowed post-signup redirects (open-redirect safe). */
const ALLOWED_PATHS = new Set(["/intake", "/pricing"]);

function isSafeAppPath(pathOnly: string): boolean {
  if (pathOnly.includes("..")) return false;
  if (pathOnly === "/app") return true;
  if (pathOnly.startsWith("/app/")) return true;
  if (pathOnly === "/settings") return true;
  return false;
}

export function safeInternalPath(raw: string | undefined | null): string | null {
  if (raw == null) return null;
  const t = raw.trim();
  if (!t.startsWith("/") || t.startsWith("//")) return null;
  const pathOnly = t.split("?")[0]?.split("#")[0] ?? "";
  if (isSafeAppPath(pathOnly)) return pathOnly;
  return ALLOWED_PATHS.has(pathOnly) ? pathOnly : null;
}
