function PostVisual() {
  return (
    <div
      className="flex h-full flex-col justify-end p-4 font-mono text-[12px]"
      style={{ color: "var(--ink-3)" }}
    >
      <div className="opacity-60">remind me about the dentist</div>
      <div className="opacity-80">— wed at 4 i think</div>
      <div className="flex items-center">
        <span>also pick up dog food</span>
        <span className="caret" style={{ background: "var(--accent)" }} />
      </div>
    </div>
  );
}

function StructureVisual() {
  return (
    <div className="flex h-full flex-col justify-center gap-2 p-4">
      <div className="flex items-center gap-2 text-[13px] font-semibold">
        <span
          className="h-3.5 w-3.5 rounded-[4px] border"
          style={{ borderColor: "var(--ink-4)" }}
        />
        Dentist appointment
      </div>
      <div className="flex gap-1.5">
        <span
          className="rounded px-2 py-0.5 text-[11px]"
          style={{
            background: "rgba(224,99,28,.12)",
            color: "var(--accent-deep)",
          }}
        >
          Health
        </span>
        <span
          className="rounded px-2 py-0.5 text-[11px]"
          style={{ background: "rgba(0,0,0,.06)", color: "var(--ink-2)" }}
        >
          Wed 4:00 PM
        </span>
      </div>
      <div
        className="mt-2 flex items-center gap-2 text-[12.5px]"
        style={{ color: "var(--ink-3)" }}
      >
        <span
          className="h-3.5 w-3.5 rounded-[4px] border"
          style={{ borderColor: "var(--ink-4)" }}
        />
        Pick up dog food (subtask)
      </div>
    </div>
  );
}

function DoVisual() {
  const ints = ["Things", "Linear", "Notion", "Calendar", "Reminders", "Slack"];
  return (
    <div className="grid h-full grid-cols-3 content-center gap-2 p-4">
      {ints.map((i) => (
        <div
          key={i}
          className="rounded-md py-2 text-center text-[11.5px]"
          style={{
            background: "rgba(255,255,255,.7)",
            border: ".5px solid var(--line)",
            color: "var(--ink-2)",
          }}
        >
          {i}
        </div>
      ))}
    </div>
  );
}

const STEPS = [
  {
    n: "01",
    k: "Post",
    h: "Drop a thought, however messy.",
    p: "Type it, dictate it, or forward an email. Brainpost takes raw input — fragments, rambles, half-sentences. No formatting required.",
    visual: <PostVisual />,
  },
  {
    n: "02",
    k: "Structure",
    h: "AI turns it into a real task.",
    p: "A title that makes sense. The right tags. A when, a priority, subtasks if there are any. Editable in one keystroke if it's wrong.",
    visual: <StructureVisual />,
  },
  {
    n: "03",
    k: "Do",
    h: "It shows up exactly when you need it.",
    p: "Tasks land in your inbox, calendar, or whatever you already use — Things, Linear, Notion, Apple Reminders. We don't replace your workflow.",
    visual: <DoVisual />,
  },
] as const;

export function HowItWorks() {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-14 max-w-2xl">
          <span
            className="text-[12px] font-semibold uppercase tracking-[.18em]"
            style={{ color: "var(--accent-deep)" }}
          >
            How it works
          </span>
          <h2 className="h-display text-balance mt-3 text-[44px] md:text-[56px]">
            Three beats, no busywork.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => (
            <article
              key={s.n}
              className="card flex min-h-[380px] flex-col p-6"
            >
              <div className="mb-4 flex items-baseline gap-3">
                <span className="font-mono text-[12px]" style={{ color: "var(--ink-4)" }}>
                  {s.n}
                </span>
                <span
                  className="text-[12px] font-semibold uppercase tracking-[.14em]"
                  style={{ color: "var(--accent-deep)" }}
                >
                  {s.k}
                </span>
              </div>
              <div
                className="mb-5 h-[160px] overflow-hidden rounded-lg"
                style={{
                  background: "var(--cream)",
                  border: ".5px solid var(--line)",
                }}
              >
                {s.visual}
              </div>
              <h3 className="mb-2 text-balance text-[20px] font-semibold leading-snug tracking-tight">
                {s.h}
              </h3>
              <p
                className="text-pretty text-[14.5px] leading-relaxed"
                style={{ color: "var(--ink-3)" }}
              >
                {s.p}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
