/**
 * IANA time zones for settings + server validation.
 * Uses `Intl.supportedValuesOf("timeZone")` (Node 20+ / modern browsers).
 * Prisma stores `User.timeZone` as a plain string (IANA id).
 */

const MAX_TZ_LEN = 120;

/** Deprecated tzdb links → current primary zones (IANA renames). */
const LEGACY_TIME_ZONE_IDS: Readonly<Record<string, string>> = {
  "Europe/Kiev": "Europe/Kyiv",
};

/**
 * Map legacy ids (e.g. `Europe/Kiev`) to current IANA names (`Europe/Kyiv`)
 * for display, validation, and storage.
 */
export function normalizeTimeZoneId(raw: string): string {
  const t = raw.trim();
  if (!t) return t;
  return LEGACY_TIME_ZONE_IDS[t] ?? t;
}

/** When `supportedValuesOf` is unavailable (very old runtimes). */
const FALLBACK_TIME_ZONE_IDS: readonly string[] = [
  "UTC",
  "Africa/Cairo",
  "Africa/Johannesburg",
  "Africa/Lagos",
  "America/Anchorage",
  "America/Bogota",
  "America/Buenos_Aires",
  "America/Caracas",
  "America/Chicago",
  "America/Denver",
  "America/Halifax",
  "America/Lima",
  "America/Los_Angeles",
  "America/Mexico_City",
  "America/New_York",
  "America/Phoenix",
  "America/Santiago",
  "America/Sao_Paulo",
  "America/St_Johns",
  "America/Toronto",
  "America/Vancouver",
  "Asia/Bangkok",
  "Asia/Dubai",
  "Asia/Hong_Kong",
  "Asia/Jakarta",
  "Asia/Jerusalem",
  "Asia/Kolkata",
  "Asia/Seoul",
  "Asia/Shanghai",
  "Asia/Singapore",
  "Asia/Tel_Aviv",
  "Asia/Tokyo",
  "Asia/Yangon",
  "Australia/Adelaide",
  "Australia/Brisbane",
  "Australia/Melbourne",
  "Australia/Perth",
  "Australia/Sydney",
  "Europe/Amsterdam",
  "Europe/Athens",
  "Europe/Berlin",
  "Europe/Brussels",
  "Europe/Dublin",
  "Europe/Helsinki",
  "Europe/Istanbul",
  "Europe/Kyiv",
  "Europe/Lisbon",
  "Europe/London",
  "Europe/Madrid",
  "Europe/Moscow",
  "Europe/Paris",
  "Europe/Prague",
  "Europe/Rome",
  "Europe/Stockholm",
  "Europe/Vienna",
  "Europe/Warsaw",
  "Europe/Zurich",
  "Pacific/Auckland",
  "Pacific/Fiji",
  "Pacific/Guam",
  "Pacific/Honolulu",
];

let cachedSortedIds: readonly string[] | null = null;
let cachedSet: ReadonlySet<string> | null = null;

function loadSortedTimeZoneIds(): readonly string[] {
  try {
    const supportedValuesOf = (
      Intl as typeof Intl & {
        supportedValuesOf?: (key: string) => Iterable<string>;
      }
    ).supportedValuesOf;
    if (typeof supportedValuesOf === "function") {
      const raw = [...supportedValuesOf.call(Intl, "timeZone")] as string[];
      const unique = [...new Set(raw)].filter(
        (z) => z.length > 0 && z.length <= MAX_TZ_LEN,
      );
      unique.sort((a, b) => a.localeCompare(b));
      return Object.freeze(unique);
    }
  } catch {
    /* invalid engine */
  }
  return Object.freeze([...FALLBACK_TIME_ZONE_IDS]);
}

/** Sorted IANA time zone ids (full list when the engine supports it). */
export function getAllTimeZoneIds(): readonly string[] {
  if (!cachedSortedIds) {
    cachedSortedIds = loadSortedTimeZoneIds();
    cachedSet = new Set(cachedSortedIds);
  }
  return cachedSortedIds;
}

export function getKnownTimeZoneSet(): ReadonlySet<string> {
  getAllTimeZoneIds();
  return cachedSet as ReadonlySet<string>;
}

/** Browser / OS time zone (client only); safe to call on server (returns null). */
export function detectBrowserTimeZone(): string | null {
  if (typeof Intl === "undefined") return null;
  try {
    const raw = Intl.DateTimeFormat().resolvedOptions().timeZone ?? null;
    return raw ? normalizeTimeZoneId(raw) : null;
  } catch {
    return null;
  }
}

export function formatTimeZoneOptionLabel(id: string, locale = "en-US"): string {
  const zone = normalizeTimeZoneId(id);
  try {
    const parts = new Intl.DateTimeFormat(locale, {
      timeZone: zone,
      timeZoneName: "shortOffset",
    }).formatToParts(new Date());
    const off = parts.find((p) => p.type === "timeZoneName")?.value ?? "";
    return off ? `${zone} (${off})` : zone;
  } catch {
    return zone;
  }
}

export function buildTimeZoneOptions(locale = "en-US"): { value: string; label: string }[] {
  return getAllTimeZoneIds().map((value) => ({
    value,
    label: formatTimeZoneOptionLabel(value, locale),
  }));
}

/** True if `value` is a known IANA id from `getAllTimeZoneIds()` (after legacy normalization). */
export function isValidTimeZone(value: string): boolean {
  const t = normalizeTimeZoneId(value);
  if (!t || t.length > MAX_TZ_LEN) return false;
  return getKnownTimeZoneSet().has(t);
}
