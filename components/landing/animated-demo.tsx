"use client";

import { useEffect, useRef, useState } from "react";
import { priorityDotColor } from "@/lib/app/task-display";

const DEMOS = [
  {
    thought:
      "remind me to call mom about the flights for thanksgiving — also book the dog sitter before they're full again",
    title: "Call mom re: Thanksgiving flights",
    tags: ["Family", "Travel"],
    when: "Today · 6:00 PM",
    priority: "Medium",
    sub: [
      "Confirm dates with mom (Wed–Sun?)",
      "Book Holly's dog sitter",
      "Set price alert SFO→ORD",
    ],
  },
  {
    thought:
      "design review w/ marcus tomorrow at 2, prep the figma file and that competitor teardown PDF",
    title: "Prep design review with Marcus",
    tags: ["Work", "Design"],
    when: "Tomorrow · 1:30 PM",
    priority: "High",
    sub: [
      "Tidy Figma file (frames 4–9)",
      "Re-read competitor teardown",
      "Pull 3 questions for Marcus",
    ],
  },
  {
    thought:
      "the dishwasher is making that noise again. call landlord, no — email them, written record. by friday",
    title: "Email landlord about dishwasher",
    tags: ["Home", "Errand"],
    when: "Fri · By EOD",
    priority: "Low",
    sub: [
      "Record the noise on phone",
      "Reference lease §6 (repairs)",
      "CC building manager",
    ],
  },
] as const;

function TypewriterThought({
  text,
  onTypingComplete,
}: {
  text: string;
  onTypingComplete: () => void;
}) {
  const [out, setOut] = useState("");
  const onTypingCompleteRef = useRef(onTypingComplete);

  useEffect(() => {
    onTypingCompleteRef.current = onTypingComplete;
  }, [onTypingComplete]);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const schedule = (fn: () => void, ms: number) => {
      const id = setTimeout(fn, ms);
      timers.push(id);
      return id;
    };
    let i = 0;
    const speed = 28;
    const holdAfter = 1800;

    const tick = () => {
      i += 1;
      setOut(text.slice(0, i));
      if (i < text.length) {
        schedule(tick, speed + Math.random() * 40);
      } else {
        schedule(() => onTypingCompleteRef.current(), holdAfter);
      }
    };

    schedule(tick, 400);

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [text]);

  return <>{out}</>;
}

function Field({
  label,
  children,
  delay = 0,
}: {
  label: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <div
      className="fade-in grid grid-cols-[88px_1fr] items-start gap-3"
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="pt-0.5 text-[12px]" style={{ color: "var(--ink-4)" }}>
        {label}
      </span>
      <div>{children}</div>
    </div>
  );
}

export function AnimatedDemo() {
  const [idx, setIdx] = useState(0);
  const demo = DEMOS[idx];
  const [phase, setPhase] = useState<"typing" | "structuring" | "showing">(
    "typing",
  );

  useEffect(() => {
    if (phase === "structuring") {
      const t = setTimeout(() => setPhase("showing"), 900);
      return () => clearTimeout(t);
    }
    if (phase === "showing") {
      const t = setTimeout(() => {
        setPhase("typing");
        setIdx((i) => (i + 1) % DEMOS.length);
      }, 4200);
      return () => clearTimeout(t);
    }
  }, [phase]);

  const showStructured = phase === "showing";

  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-28 px-6 pb-16 md:pb-24"
    >
      <div className="card mx-auto max-w-[1100px] overflow-hidden">
        <div
          className="flex items-center gap-2 px-4 py-3"
          style={{ borderBottom: ".5px solid var(--line)" }}
        >
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: priorityDotColor("High") }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: priorityDotColor("Medium") }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: priorityDotColor("Low") }} />
          <div
            className="font-mono flex-1 text-center text-[12px]"
            style={{ color: "var(--ink-4)" }}
          >
            brainpost.app/inbox
          </div>
          <div className="w-12" />
        </div>

        <div className="grid md:grid-cols-2">
          <div
            className="p-6 md:p-8"
            style={{ borderRight: ".5px solid var(--line)" }}
          >
            <div className="mb-4 flex items-center gap-2">
              <span
                className="text-[10.5px] font-semibold uppercase tracking-[.14em]"
                style={{ color: "var(--ink-4)" }}
              >
                The thought
              </span>
              <span className="h-px flex-1" style={{ background: "var(--line)" }} />
              <span className="font-mono text-[10.5px]" style={{ color: "var(--ink-4)" }}>
                ⌘ + ⏎ to post
              </span>
            </div>
            <div
              className="font-mono min-h-[140px] text-[15.5px] leading-[1.65]"
              style={{ color: "var(--ink-2)" }}
            >
              <TypewriterThought
                key={idx}
                text={demo.thought}
                onTypingComplete={() => setPhase("structuring")}
              />
              <span className="caret" style={{ background: "var(--accent)" }} />
            </div>

            <div className="mt-6 flex items-center gap-2">
              <button
                type="button"
                className="btn-primary text-[13px]"
                style={{ padding: "8px 14px" }}
              >
                Post →
              </button>
              <span className="font-mono text-[12px]" style={{ color: "var(--ink-4)" }}>
                {phase === "typing" && "thinking…"}
                {phase === "structuring" && "structuring with AI…"}
                {phase === "showing" && "✓ structured"}
              </span>
            </div>
          </div>

          <div className="relative p-6 md:p-8" style={{ background: "var(--cream)" }}>
            <div className="mb-4 flex items-center gap-2">
              <span
                className="text-[10.5px] font-semibold uppercase tracking-[.14em]"
                style={{ color: "var(--ink-4)" }}
              >
                The task
              </span>
              <span className="h-px flex-1" style={{ background: "var(--line)" }} />
              <span className="font-mono text-[10.5px]" style={{ color: "var(--ink-4)" }}>
                editable
              </span>
            </div>

            {!showStructured && (
              <div className="flex items-center gap-3 py-12 opacity-70">
                <div className="relative h-5 w-5">
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{
                      border: "1.5px solid var(--ink-4)",
                      borderTopColor: "transparent",
                      animation: "spin 1s linear infinite",
                    }}
                  />
                </div>
                <span className="font-mono text-[13px]" style={{ color: "var(--ink-3)" }}>
                  Brainpost is reading your post…
                </span>
              </div>
            )}

            {showStructured && (
              <div className="fade-in space-y-4">
                <h3 className="text-[22px] font-semibold leading-tight tracking-tight">
                  {demo.title}
                </h3>
                <Field label="Tags" delay={0}>
                  <div className="flex flex-wrap gap-1.5">
                    {demo.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md px-2 py-1 text-[12px]"
                        style={{
                          background: "rgba(224,99,28,.12)",
                          color: "var(--accent-deep)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </Field>
                <Field label="When" delay={120}>
                  <span className="text-[14px]">{demo.when}</span>
                </Field>
                <Field label="Priority" delay={240}>
                  <span className="inline-flex items-center gap-2 text-[14px]">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: priorityDotColor(demo.priority) }}
                    />
                    {demo.priority}
                  </span>
                </Field>
                <Field label="Subtasks" delay={360}>
                  <ul className="space-y-1.5">
                    {demo.sub.map((s, i) => (
                      <li key={i} className="flex items-center gap-2 text-[14px]">
                        <span
                          className="inline-block h-3.5 w-3.5 rounded-[4px]"
                          style={{ border: "1.2px solid var(--ink-4)" }}
                        />
                        {s}
                      </li>
                    ))}
                  </ul>
                </Field>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-1.5">
        {DEMOS.map((_, i) => (
          <span
            key={i}
            className="h-1 rounded-full transition-all"
            style={{
              width: i === idx ? 22 : 6,
              background: i === idx ? "var(--ink)" : "var(--ink-4)",
              opacity: i === idx ? 0.9 : 0.3,
            }}
          />
        ))}
      </div>
    </section>
  );
}
