"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import {
  buildTimeZoneOptions,
  detectBrowserTimeZone,
  getAllTimeZoneIds,
  getKnownTimeZoneSet,
  normalizeTimeZoneId,
} from "@/lib/timezones";

type TimeZoneFieldProps = {
  /** Persisted value from the database. */
  initialServerTimeZone: string;
  /** Form field name (default `timeZone`). */
  name?: string;
};

const emptySubscribe = () => () => {};

/** Server + first paint: no `window` browser hint; still a valid IANA id. */
function resolveStoredOrFallback(serverRaw: string): string {
  const set = getKnownTimeZoneSet();
  const server = normalizeTimeZoneId(serverRaw);
  if (set.has(server)) return server;
  if (set.has("UTC")) return "UTC";
  return getAllTimeZoneIds()[0] ?? "UTC";
}

/** Client: prefer browser when stored value is not a known id. */
function resolveAutoTimeZone(serverRaw: string): string {
  const set = getKnownTimeZoneSet();
  const server = normalizeTimeZoneId(serverRaw);
  if (set.has(server)) return server;
  const browser = detectBrowserTimeZone();
  if (browser && set.has(browser)) return browser;
  if (set.has("UTC")) return "UTC";
  return getAllTimeZoneIds()[0] ?? "UTC";
}

/**
 * Full IANA list + browser detection. React hydrates stored/UTC, then may
 * re-render once with the detected zone when the stored id was invalid.
 */
export function TimeZoneField({
  initialServerTimeZone,
  name = "timeZone",
}: TimeZoneFieldProps) {
  const autoTimeZone = useSyncExternalStore(
    emptySubscribe,
    () => resolveAutoTimeZone(initialServerTimeZone),
    () => resolveStoredOrFallback(initialServerTimeZone),
  );

  const browserTz = useSyncExternalStore(
    emptySubscribe,
    () => detectBrowserTimeZone(),
    () => null as string | null,
  );

  const [override, setOverride] = useState<string | null>(null);
  const value = override ?? autoTimeZone;

  const options = useMemo(() => buildTimeZoneOptions(), []);

  const useDetected =
    !!browserTz &&
    getKnownTimeZoneSet().has(browserTz) &&
    browserTz !== value;

  const onSelectChange = useCallback((next: string) => {
    setOverride(next);
  }, []);

  return (
    <div className="space-y-2">
      <label htmlFor="profile-tz" className="label">
        Time zone
      </label>
      <select
        id="profile-tz"
        className="input cursor-pointer bg-[var(--paper)] font-sans text-[15px] text-[var(--ink-2)]"
        value={value}
        onChange={(e) => onSelectChange(e.target.value)}
      >
        {options.map((z) => (
          <option key={z.value} value={z.value}>
            {z.label}
          </option>
        ))}
      </select>
      <input type="hidden" name={name} value={value} />
      {browserTz ? (
        <div className="flex flex-wrap items-center gap-2 text-[13px]" style={{ color: "var(--ink-3)" }}>
          <span>
            Detected: <span className="font-mono text-[12.5px]">{browserTz}</span>
          </span>
          {useDetected ? (
            <button
              type="button"
              className="rounded-md px-2 py-1 font-medium underline-offset-2 hover:underline"
              style={{ color: "var(--accent-deep)" }}
              onClick={() => setOverride(browserTz)}
            >
              Use current timezone
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
