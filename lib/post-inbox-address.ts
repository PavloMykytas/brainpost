/** Placeholder post-by-email address for the Email settings panel. */
export function postInboxAddress(email: string, userId: string): string {
  const local =
    email
      .split("@")[0]
      ?.replace(/[^a-z0-9]/gi, "")
      .slice(0, 12) || "inbox";
  const suffix = userId.replace(/[^a-z0-9]/gi, "").slice(-4) || "bp";
  return `${local}-${suffix}@in.brainpost.app`;
}
