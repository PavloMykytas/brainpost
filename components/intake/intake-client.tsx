"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { saveStructuredTask } from "@/app/app/actions";
import { parseIntakeThought } from "@/app/intake/actions";
import { Brandmark } from "@/components/landing/brandmark";
import { Synapse } from "@/components/landing/synapse";
import type { StructuredTask } from "@/lib/intake/types";
import {
  formatDueDateTime,
  formatEstimatedMinutes,
  priorityDotColor,
} from "@/lib/app/task-display";
import { VoiceInputButton } from "@/components/voice-input-button";
import { IntakeTag } from "./tag";

const SUGGESTED = [
  "remind me to call mom about thanksgiving flights",
  "design review with marcus tomorrow at 2pm",
  "renew passport before iceland trip in june",
];

export function IntakeClient() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [draft, setDraft] = useState<StructuredTask | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const post = useCallback(async () => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setLoading(true);
    setDraft(null);
    setError(null);
    const result = await parseIntakeThought(trimmed);
    setLoading(false);
    if (result.ok) {
      setDraft(result.task);
    } else {
      setError(result.error);
    }
  }, [text, loading]);

  const reset = useCallback(() => {
    setText("");
    setDraft(null);
    setError(null);
  }, []);

  const saveAndOpenApp = useCallback(async () => {
    if (!draft || saving) return;
    setSaving(true);
    setError(null);
    const raw = text.trim() || null;
    const result = await saveStructuredTask(draft, raw);
    setSaving(false);
    if (result.ok) {
      router.push("/app");
      return;
    }
    if (result.needAuth) {
      router.push("/signup?next=%2Fapp");
      return;
    }
    setError(result.error);
  }, [draft, saving, text, router]);

  const addTag = useCallback(() => {
    setDraft((d) =>
      d && d.tags.length < 12 ? { ...d, tags: [...d.tags, "New"] } : d,
    );
  }, []);

  return (
    <div
      data-screen-label="Intake"
      className="grain relative min-h-screen"
    >
      <div className="absolute inset-0 opacity-50" aria-hidden>
        <Synapse density={32} brightCount={4} seed={5} />
      </div>

      <header className="relative flex items-center justify-between px-6 pt-6">
        <Link href="/" className="flex items-center gap-2 text-[var(--ink)]">
          <Brandmark size={20} />
          <span className="font-semibold tracking-tight">Brainpost</span>
        </Link>
        <Link
          href="/app"
          className="text-[13.5px] underline"
          style={{ color: "var(--ink-3)" }}
        >
          Skip to app →
        </Link>
      </header>

      <main className="relative px-6 pb-20 pt-12 md:pt-20">
        <div className="mx-auto mb-10 max-w-[760px] text-center">
          <span
            className="text-[12px] font-semibold uppercase tracking-[.18em]"
            style={{ color: "var(--accent-deep)" }}
          >
            Step 1 of 1 · Welcome
          </span>
          <h1 className="h-display mt-3 text-balance text-[52px] md:text-[64px]">
            Drop your first <span className="font-serif italic">thought</span>.
          </h1>
          <p
            className="mx-auto mt-5 max-w-[480px] text-pretty text-[16.5px]"
            style={{ color: "var(--ink-3)" }}
          >
            Anything on your mind. A reminder, a task, a half-formed idea.
            Brainpost will turn it into a real, structured task.
          </p>
        </div>

        <div className="card mx-auto max-w-[760px] p-6 md:p-8">
          <div className="mb-4 flex items-center gap-2">
            <span
              className="text-[10.5px] font-semibold uppercase tracking-[.14em]"
              style={{ color: "var(--ink-4)" }}
            >
              Your thought
            </span>
            <span className="h-px flex-1" style={{ background: "var(--line)" }} />
            <span
              className="font-mono text-[10.5px]"
              style={{ color: "var(--ink-4)" }}
            >
              Mic · any language · ⌘⏎ to post
            </span>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                e.preventDefault();
                void post();
              }
            }}
            rows={4}
            autoFocus
            placeholder="e.g. need to renew passport before the iceland trip — also tell sam i can't do dinner thursday"
            className="w-full resize-none bg-transparent font-mono text-[15.5px] leading-[1.65] outline-none"
            style={{ color: "var(--ink-2)" }}
          />

          {error && (
            <p
              className="mt-3 text-[13px] font-medium"
              style={{ color: "var(--accent-deep)" }}
              role="alert"
            >
              {error}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setText(s)}
                  className="rounded-md px-2.5 py-1 font-mono text-[12px]"
                  style={{
                    background: "rgba(0,0,0,.05)",
                    color: "var(--ink-3)",
                  }}
                >
                  + {s}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-end gap-2">
              <VoiceInputButton
                disabled={loading || saving}
                onTranscript={(t) =>
                  setText((prev) => {
                    const p = prev.trim();
                    return p ? `${p} ${t}` : t;
                  })
                }
              />
              <button
                type="button"
                className="btn-accent disabled:pointer-events-none disabled:opacity-50"
                onClick={() => void post()}
                disabled={!text.trim() || loading}
              >
                {loading ? "Structuring…" : "Post →"}
              </button>
            </div>
          </div>
        </div>

        {(loading || draft) && (
          <div
            className="card fade-in mx-auto mt-6 max-w-[760px] p-6 md:p-8"
            style={{ background: "var(--cream-2)" }}
          >
            <div className="mb-5 flex items-center gap-2">
              <span
                className="text-[10.5px] font-semibold uppercase tracking-[.14em]"
                style={{ color: "var(--ink-4)" }}
              >
                Structured task
              </span>
              <span className="h-px flex-1" style={{ background: "var(--line)" }} />
              <span
                className="font-mono text-[10.5px]"
                style={{ color: "var(--ink-4)" }}
              >
                editable
              </span>
            </div>

            {loading && (
              <div className="flex items-center gap-3 py-6">
                <span
                  className="inline-block h-5 w-5 rounded-full"
                  style={{
                    border: "1.5px solid var(--ink-3)",
                    borderTopColor: "transparent",
                    animation: "spin 1s linear infinite",
                  }}
                />
                <span
                  className="font-mono text-[13px]"
                  style={{ color: "var(--ink-3)" }}
                >
                  Brainpost is reading your post…
                </span>
              </div>
            )}

            {draft && !loading && (
              <div className="space-y-4">
                <input
                  className="input text-[20px] font-semibold"
                  value={draft.title}
                  onChange={(e) =>
                    setDraft((d) => (d ? { ...d, title: e.target.value } : d))
                  }
                />
                <div className="grid grid-cols-[88px_1fr] items-center gap-3">
                  <span className="text-[12px]" style={{ color: "var(--ink-4)" }}>
                    Tags
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {draft.tags.map((t, i) => (
                      <IntakeTag key={`${i}-${t}`}>{t}</IntakeTag>
                    ))}
                    <button
                      type="button"
                      onClick={addTag}
                      className="rounded-md px-2 py-1 text-[12px]"
                      style={{
                        border: ".5px dashed var(--line-2)",
                        color: "var(--ink-4)",
                      }}
                    >
                      + tag
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-[88px_1fr] items-center gap-3">
                  <span className="text-[12px]" style={{ color: "var(--ink-4)" }}>
                    When
                  </span>
                  <input
                    className="input h-auto min-h-[46px] py-2 text-[14px]"
                    value={draft.when}
                    onChange={(e) =>
                      setDraft((d) => (d ? { ...d, when: e.target.value } : d))
                    }
                  />
                </div>
                <div className="grid grid-cols-[88px_1fr] items-center gap-3">
                  <span className="text-[12px]" style={{ color: "var(--ink-4)" }}>
                    Due
                  </span>
                  <span className="text-[14px]" style={{ color: "var(--ink-2)" }}>
                    {formatDueDateTime(draft.dueAt) ?? "—"}
                  </span>
                </div>
                <div className="grid grid-cols-[88px_1fr] items-center gap-3">
                  <span className="text-[12px]" style={{ color: "var(--ink-4)" }}>
                    Est.
                  </span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      max={10080}
                      placeholder="min"
                      className="input h-10 max-w-[120px] py-0 text-[14px]"
                      value={draft.estimatedMinutes ?? ""}
                      onChange={(e) => {
                        const v = e.target.value;
                        setDraft((d) => {
                          if (!d) return d;
                          if (v === "") return { ...d, estimatedMinutes: null };
                          const n = Number(v);
                          if (!Number.isFinite(n)) return d;
                          return {
                            ...d,
                            estimatedMinutes: Math.min(10_080, Math.max(1, Math.round(n))),
                          };
                        });
                      }}
                    />
                    {formatEstimatedMinutes(draft.estimatedMinutes) ? (
                      <span className="text-[12px]" style={{ color: "var(--ink-4)" }}>
                        {formatEstimatedMinutes(draft.estimatedMinutes)}
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="grid grid-cols-[88px_1fr] items-start gap-3">
                  <span className="pt-2.5 text-[12px]" style={{ color: "var(--ink-4)" }}>
                    Notes
                  </span>
                  <textarea
                    className="input min-h-[88px] resize-y py-2 text-[14px]"
                    placeholder="Optional notes…"
                    value={draft.notes ?? ""}
                    onChange={(e) =>
                      setDraft((d) =>
                        d ? { ...d, notes: e.target.value || null } : d,
                      )
                    }
                  />
                </div>
                <div className="grid grid-cols-[88px_1fr] items-center gap-3">
                  <span className="text-[12px]" style={{ color: "var(--ink-4)" }}>
                    Priority
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: priorityDotColor(draft.priority) }}
                    />
                    <select
                      className="input h-10 max-w-[200px] cursor-pointer py-0 text-[14px]"
                      value={draft.priority}
                      onChange={(e) =>
                        setDraft((d) =>
                          d
                            ? {
                                ...d,
                                priority: e.target
                                  .value as StructuredTask["priority"],
                              }
                            : d,
                        )
                      }
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-3">
                  <button
                    type="button"
                    className="btn-accent disabled:pointer-events-none disabled:opacity-50"
                    onClick={() => void saveAndOpenApp()}
                    disabled={saving}
                  >
                    {saving ? "Saving…" : "Save & open app →"}
                  </button>
                  <button type="button" className="btn-ghost" onClick={reset}>
                    Post another
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
