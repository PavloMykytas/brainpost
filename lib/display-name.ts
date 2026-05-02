/** Shown in the app shell and avatar when displayName is unset. */
export function effectiveDisplayName(
  fullName: string,
  displayName: string | null | undefined,
): string {
  const d = displayName?.trim();
  return d ? d : fullName;
}

/** Default for the Profile “Display name” field when none is stored. */
export function defaultDisplayNameField(
  fullName: string,
  stored: string | null | undefined,
): string {
  if (stored?.trim()) return stored.trim();
  const first = fullName.trim().split(/\s+/)[0];
  return first || fullName;
}
