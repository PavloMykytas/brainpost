"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "What does Brainpost actually do?",
    a: "You write a thought — anything from a one-line reminder to a paragraph of stream-of-consciousness — and Brainpost returns a structured task: title, tags, due date, priority, subtasks. You can keep them in our inbox or forward them to Things, Linear, Notion, or your calendar.",
  },
  {
    q: "How is this different from just using ChatGPT?",
    a: "Brainpost is built around a single repeated motion: thought → task. There is no chat. There is no prompt engineering. You post, you get a task, you act. It also remembers your projects, people and recurring contexts so the structure gets sharper over time.",
  },
  {
    q: "What about my data?",
    a: "Posts and tasks are encrypted at rest. We never train on your data. You can delete everything — your posts, your tasks, your account — in one click.",
  },
  {
    q: "Does it work offline?",
    a: "Posts queue locally and structure on next connection. The Mac and iOS apps both ship with on-device input + offline drafts.",
  },
  {
    q: "What integrations do you support?",
    a: "Today: Things, Linear, Notion, Google Calendar, Apple Reminders, Slack. Coming soon: Asana, Todoist, Microsoft To Do.",
  },
  {
    q: "How much does it cost?",
    a: "Free forever for 50 posts a month. Pro is $8/mo for unlimited posts, integrations, and recurring tasks. There's a 7-day Pro trial — no card required.",
  },
] as const;

function FAQItem({
  q,
  a,
  defaultOpen,
}: {
  q: string;
  a: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <details
      className="group py-5"
      open={open}
      onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}
    >
      <summary className="flex cursor-pointer items-center justify-between gap-6">
        <span className="text-balance pr-2 text-[17px] font-semibold tracking-tight md:text-[18px]">
          {q}
        </span>
        <span
          className="grid h-7 w-7 shrink-0 place-items-center rounded-full"
          style={{
            border: ".5px solid var(--line-2)",
            background: open ? "var(--ink)" : "transparent",
            color: open ? "var(--cream)" : "var(--ink-2)",
            transition: "all .15s",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
            {!open && (
              <line
                x1="6"
                y1="2"
                x2="6"
                y2="10"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            )}
            <line
              x1="2"
              y1="6"
              x2="10"
              y2="6"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </summary>
      <p
        className="text-pretty pt-3 pr-10 text-[15px] leading-relaxed"
        style={{ color: "var(--ink-3)" }}
      >
        {a}
      </p>
    </details>
  );
}

export function FAQ() {
  return (
    <section className="px-6 py-20 md:py-28" style={{ background: "var(--cream-2)" }}>
      <div className="mx-auto grid max-w-[1100px] gap-12 md:grid-cols-[1fr_1.4fr]">
        <div>
          <span
            className="text-[12px] font-semibold uppercase tracking-[.18em]"
            style={{ color: "var(--accent-deep)" }}
          >
            FAQ
          </span>
          <h2 className="h-display text-balance mt-3 text-[44px] md:text-[56px]">
            Questions, <span className="font-serif italic">honestly</span> answered.
          </h2>
          <p
            className="text-pretty mt-5 max-w-[380px] text-[15.5px]"
            style={{ color: "var(--ink-3)" }}
          >
            Still curious? Email us at{" "}
            <a
              href="mailto:hi@brainpost.app"
              className="underline decoration-dotted"
              style={{ color: "var(--ink)" }}
            >
              hi@brainpost.app
            </a>{" "}
            — a real human responds, usually within a day.
          </p>
        </div>
        <div className="divide-y" style={{ borderColor: "var(--line)" }}>
          {FAQ_ITEMS.map((item, i) => (
            <FAQItem key={item.q} {...item} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
