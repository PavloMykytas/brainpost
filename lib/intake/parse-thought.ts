import OpenAI, { APIError } from "openai";
import type { StructuredTask } from "./types";

export type ParseThoughtResult =
  | { ok: true; task: StructuredTask }
  | { ok: false; error: string };

const MAX_INPUT_CHARS = 8000;

const SYSTEM = `You turn messy user notes into one structured task. Reply with JSON only (no markdown fences).
Object shape: {"title":string,"tags":string[],"when":string,"priority":"Low"|"Medium"|"High","dueAt":string|null,"estimatedMinutes":number|null,"notes":string|null}
- title: one concise actionable line, max 80 characters
- tags: 1 to 5 short category labels (e.g. Work, Family, Travel, Errand, Health, Finance, Inbox)
- when: a short human phrase for timing or deadline (e.g. "Tomorrow · 2:00 PM", "By June 1", "This week", "Not scheduled")
- priority: infer urgency from tone and dates
- dueAt: ISO 8601 datetime for the inferred deadline (include offset for the given IANA time zone, e.g. 2026-05-05T09:00:00+01:00). Use null only if no date can be inferred.
- estimatedMinutes: realistic minutes to complete (integer 5–480 typical), or null if unclear
- notes: short extra context not in the title (one or two sentences max), or null`;

function normalizePriority(v: unknown): StructuredTask["priority"] | null {
  if (v === "Low" || v === "Medium" || v === "High") return v;
  if (typeof v === "string") {
    const x = v.trim();
    if (/^low$/i.test(x)) return "Low";
    if (/^medium$/i.test(x)) return "Medium";
    if (/^high$/i.test(x)) return "High";
  }
  return null;
}

function normalizeTask(raw: Record<string, unknown>): StructuredTask | null {
  const titleIn = raw.title;
  if (typeof titleIn !== "string" || !titleIn.trim()) return null;
  const title = titleIn.trim().slice(0, 120);

  let tags: string[] = [];
  if (Array.isArray(raw.tags)) {
    tags = raw.tags
      .filter((t): t is string => typeof t === "string" && t.trim().length > 0)
      .map((t) => t.trim().slice(0, 40))
      .slice(0, 5);
  }
  if (tags.length === 0) tags = ["Inbox"];

  const whenIn = raw.when;
  const when =
    typeof whenIn === "string" && whenIn.trim()
      ? whenIn.trim().slice(0, 200)
      : "Not scheduled";

  const priority = normalizePriority(raw.priority) ?? "Medium";

  let dueAt: string | null = null;
  if (typeof raw.dueAt === "string" && raw.dueAt.trim()) {
    const d = new Date(raw.dueAt.trim());
    if (!Number.isNaN(d.getTime())) dueAt = d.toISOString();
  }

  let estimatedMinutes: number | null = null;
  if (typeof raw.estimatedMinutes === "number" && Number.isFinite(raw.estimatedMinutes)) {
    const n = Math.round(raw.estimatedMinutes);
    if (n > 0 && n <= 10_080) estimatedMinutes = n;
  }

  let notes: string | null = null;
  if (typeof raw.notes === "string" && raw.notes.trim()) {
    notes = raw.notes.trim().slice(0, 4000);
  }

  return { title, tags, when, priority, dueAt, estimatedMinutes, notes };
}

export type ParseThoughtOptions = {
  /** IANA zone for interpreting relative dates (e.g. Europe/London) */
  timeZone?: string;
  /** Clock used with timeZone; defaults to now */
  referenceNow?: Date;
};

export async function parseThoughtFromText(
  raw: string,
  options?: ParseThoughtOptions,
): Promise<ParseThoughtResult> {
  const text = raw.trim();
  if (!text) {
    return { ok: false, error: "Enter a thought first." };
  }
  if (text.length > MAX_INPUT_CHARS) {
    return {
      ok: false,
      error: `Keep it under ${MAX_INPUT_CHARS} characters.`,
    };
  }

  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    return {
      ok: false,
      error: "Missing OPENAI_API_KEY. Copy .env.example to .env and add your key.",
    };
  }

  const openai = new OpenAI({ apiKey: key, maxRetries: 1 });
  const timeZone = options?.timeZone?.trim() || "Europe/London";
  const referenceNow = options?.referenceNow ?? new Date();
  const contextBlock = `Reference instant (UTC): ${referenceNow.toISOString()}
IANA time zone for dueAt: ${timeZone}`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: `${contextBlock}\n\nUser note:\n${text}` },
      ],
      response_format: { type: "json_object" },
      temperature: 0.25,
      max_completion_tokens: 600,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return { ok: false, error: "No response from the model. Try again." };
    }

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(content) as Record<string, unknown>;
    } catch {
      return { ok: false, error: "Invalid JSON from the model. Try again." };
    }

    const task = normalizeTask(parsed);
    if (!task) {
      return { ok: false, error: "Could not read structured fields. Try again." };
    }

    return { ok: true, task };
  } catch (e) {
    console.error(e);
    if (e instanceof APIError) {
      if (e.status === 401) {
        return { ok: false, error: "Invalid API key. Check OPENAI_API_KEY." };
      }
      if (e.status === 429) {
        return { ok: false, error: "Rate limited. Wait a moment and try again." };
      }
    }
    return { ok: false, error: "Something went wrong. Try again." };
  }
}
