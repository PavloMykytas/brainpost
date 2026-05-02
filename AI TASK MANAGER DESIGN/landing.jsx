/* eslint-disable */
// Brainpost — Landing
// Components are global (no modules) so each <script type="text/babel"> can find them.
// Cursor port notes:
//  - Each top-level component (Nav, Hero, AnimatedDemo, LogoWall, HowItWorks, FAQ, FooterCTA)
//    maps cleanly to one file under /components.
//  - Tokens live as CSS vars in <style> in Landing.html. Tailwind utility classes are used
//    sparingly; most layout is plain flex/grid + gap.
//  - No external assets are used here — the app screenshot is built from primitives.

const { useState, useEffect, useRef, useMemo } = React;

/* ─────────────────────────────────────────────────────────────────────────
   Synapse / brain-network background — abstract dots+lines, never a literal brain
   ───────────────────────────────────────────────────────────────────────── */
function Synapse({ density = 28, brightCount = 4, seed = 1 }) {
  const nodes = useMemo(() => {
    let s = seed;
    const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    const pts = [];
    for (let i = 0; i < density; i++) {
      pts.push({ x: rand() * 1000, y: rand() * 600, r: 1.5 + rand() * 2.5 });
    }
    // Connect each node to its 2 nearest neighbors
    const lines = [];
    pts.forEach((p, i) => {
      const dists = pts.map((q, j) => ({ j, d: (p.x-q.x)**2 + (p.y-q.y)**2 }))
                       .filter(o => o.j !== i).sort((a,b) => a.d - b.d).slice(0, 2);
      dists.forEach(d => lines.push({ a:i, b:d.j }));
    });
    const bright = new Set();
    while (bright.size < brightCount) bright.add(Math.floor(rand() * pts.length));
    return { pts, lines, bright };
  }, [density, brightCount, seed]);

  return (
    <svg className="synapse" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
      {nodes.lines.map((l, i) => {
        const a = nodes.pts[l.a], b = nodes.pts[l.b];
        return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
      })}
      {nodes.pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.r}
                className={nodes.bright.has(i) ? "bright" : ""}
                style={nodes.bright.has(i) ? { animationDelay: `${(i % 4) * 0.4}s` } : {}}/>
      ))}
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   Brand mark — three connected dots
   ───────────────────────────────────────────────────────────────────────── */
function Brandmark({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <line x1="5" y1="6" x2="19" y2="14" stroke="currentColor" strokeWidth="1.2" opacity=".6"/>
      <line x1="19" y1="14" x2="9" y2="19" stroke="currentColor" strokeWidth="1.2" opacity=".6"/>
      <line x1="5" y1="6" x2="9" y2="19" stroke="currentColor" strokeWidth="1.2" opacity=".6"/>
      <circle cx="5"  cy="6"  r="2.4" fill="currentColor"/>
      <circle cx="19" cy="14" r="2.4" fill="var(--accent)"/>
      <circle cx="9"  cy="19" r="2.4" fill="currentColor"/>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   Top nav — sticky pill (à la Akiflow), Brainpost wordmark + actions
   ───────────────────────────────────────────────────────────────────────── */
function Nav() {
  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <nav className="nav-pill mx-auto flex items-center justify-between rounded-2xl px-3 py-2"
           style={{ maxWidth: 1100 }}>
        <a href="#" className="flex items-center gap-2 pl-2">
          <Brandmark size={20}/>
          <span className="font-semibold tracking-tight" style={{fontSize:16}}>Brainpost</span>
        </a>
        <ul className="hidden md:flex items-center gap-1 text-[14px]" style={{color:'var(--ink-2)'}}>
          {['Product','Pricing','How it works'].map(x =>
            <li key={x}><a href="#" className="nav-link px-3 py-2 rounded-md hover:bg-black/5">{x}</a></li>
          )}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#" className="nav-link text-[14px] px-3 py-2 rounded-md hover:bg-black/5" style={{color:'var(--ink-2)'}}>Log in</a>
          <a href="#" className="btn-primary">Get Brainpost</a>
        </div>
      </nav>
    </header>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   Hero
   ───────────────────────────────────────────────────────────────────────── */
function Hero({ headline }) {
  return (
    <section className="relative grain pt-16 pb-10 md:pt-24 md:pb-14">
      <Synapse density={36} brightCount={5} seed={3}/>
      <div className="relative mx-auto px-6 text-center" style={{maxWidth:980}}>
        {/* eyebrow */}
        <div className="pill-eyebrow inline-flex items-center gap-2 rounded-full px-3 py-1.5 mb-8"
             style={{background:'rgba(255,255,255,.7)', border:'.5px solid rgba(0,0,0,.08)'}}>
          <span className="inline-block w-1.5 h-1.5 rounded-full" style={{background:'var(--accent)'}}/>
          <span className="text-[12.5px]" style={{color:'var(--ink-2)'}}>Now in private beta — invites going out weekly</span>
        </div>

        <h1 className="h-display text-[64px] md:text-[88px] text-balance">
          Your brain <span className="font-serif italic" style={{color:'var(--accent)'}}>finally</span><br/>
          has an inbox.
        </h1>

        <p className="mt-7 mx-auto text-[18px] md:text-[19px] text-pretty"
           style={{color:'var(--ink-3)', maxWidth: 560, lineHeight: 1.5}}>
          {headline}
        </p>

        <div className="mt-9 flex items-center justify-center gap-3">
          <a href="#" className="btn-accent">
            Try it now
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12m0 0L8 2m5 5l-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   AnimatedDemo — typing brain-dump on the left, structured task on the right
   This is the centerpiece. Loop forever.
   ───────────────────────────────────────────────────────────────────────── */
const DEMOS = [
  {
    thought: "remind me to call mom about the flights for thanksgiving — also book the dog sitter before they're full again",
    title: "Call mom re: Thanksgiving flights",
    tags: ["Family", "Travel"],
    when: "Today · 6:00 PM",
    priority: "Medium",
    sub: ["Confirm dates with mom (Wed–Sun?)", "Book Holly's dog sitter", "Set price alert SFO→ORD"],
  },
  {
    thought: "design review w/ marcus tomorrow at 2, prep the figma file and that competitor teardown PDF",
    title: "Prep design review with Marcus",
    tags: ["Work", "Design"],
    when: "Tomorrow · 1:30 PM",
    priority: "High",
    sub: ["Tidy Figma file (frames 4–9)", "Re-read competitor teardown", "Pull 3 questions for Marcus"],
  },
  {
    thought: "the dishwasher is making that noise again. call landlord, no — email them, written record. by friday",
    title: "Email landlord about dishwasher",
    tags: ["Home", "Errand"],
    when: "Fri · By EOD",
    priority: "Low",
    sub: ["Record the noise on phone", "Reference lease §6 (repairs)", "CC building manager"],
  },
];

function useTypewriter(text, { speed = 28, holdAfter = 1800, onDone } = {}) {
  const [out, setOut] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    setOut(""); setDone(false);
    let i = 0; let t;
    const tick = () => {
      i++;
      setOut(text.slice(0, i));
      if (i < text.length) { t = setTimeout(tick, speed + Math.random()*40); }
      else { setDone(true); t = setTimeout(() => onDone && onDone(), holdAfter); }
    };
    t = setTimeout(tick, 400);
    return () => clearTimeout(t);
  }, [text]);
  return { out, done };
}

function AnimatedDemo() {
  const [idx, setIdx] = useState(0);
  const demo = DEMOS[idx];
  const [phase, setPhase] = useState("typing"); // typing → structuring → showing
  const { out, done } = useTypewriter(demo.thought, {
    onDone: () => setPhase("structuring"),
  });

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
    <section className="relative px-6 pb-16 md:pb-24">
      <div className="mx-auto card overflow-hidden" style={{maxWidth: 1100}}>
        {/* window chrome */}
        <div className="flex items-center gap-2 px-4 py-3" style={{borderBottom:'.5px solid var(--line)'}}>
          <span className="w-2.5 h-2.5 rounded-full" style={{background:'#E76A5C'}}/>
          <span className="w-2.5 h-2.5 rounded-full" style={{background:'#E2B53D'}}/>
          <span className="w-2.5 h-2.5 rounded-full" style={{background:'#5BBE6E'}}/>
          <div className="flex-1 text-center text-[12px] font-mono" style={{color:'var(--ink-4)'}}>
            brainpost.app/inbox
          </div>
          <div className="w-12"/>
        </div>

        <div className="grid md:grid-cols-2">
          {/* LEFT — brain dump */}
          <div className="p-6 md:p-8" style={{borderRight:'.5px solid var(--line)'}}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10.5px] font-semibold tracking-[.14em] uppercase"
                    style={{color:'var(--ink-4)'}}>The thought</span>
              <span className="flex-1 h-px" style={{background:'var(--line)'}}/>
              <span className="text-[10.5px] font-mono" style={{color:'var(--ink-4)'}}>
                ⌘ + ⏎ to post
              </span>
            </div>
            <div className="font-mono text-[15.5px] leading-[1.65] min-h-[140px]"
                 style={{color:'var(--ink-2)'}}>
              {out}<span className="caret" style={{background:'var(--accent)'}}/>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <button className="btn-primary text-[13px]" style={{padding:'8px 14px'}}>
                Post →
              </button>
              <span className="text-[12px] font-mono" style={{color:'var(--ink-4)'}}>
                {phase === "typing" && "thinking…"}
                {phase === "structuring" && "structuring with AI…"}
                {phase === "showing" && "✓ structured"}
              </span>
            </div>
          </div>

          {/* RIGHT — structured task */}
          <div className="p-6 md:p-8 relative" style={{background:'var(--cream)'}}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10.5px] font-semibold tracking-[.14em] uppercase"
                    style={{color:'var(--ink-4)'}}>The task</span>
              <span className="flex-1 h-px" style={{background:'var(--line)'}}/>
              <span className="text-[10.5px] font-mono" style={{color:'var(--ink-4)'}}>
                editable
              </span>
            </div>

            {!showStructured && (
              <div className="flex items-center gap-3 py-12 opacity-70">
                <div className="relative w-5 h-5">
                  <span className="absolute inset-0 rounded-full"
                        style={{border:'1.5px solid var(--ink-4)', borderTopColor:'transparent', animation:'spin 1s linear infinite'}}/>
                </div>
                <span className="font-mono text-[13px]" style={{color:'var(--ink-3)'}}>
                  Brainpost is reading your post…
                </span>
              </div>
            )}

            {showStructured && (
              <div className="space-y-4 fade-in">
                <h3 className="text-[22px] font-semibold leading-tight tracking-tight">
                  {demo.title}
                </h3>
                <Field label="Tags" delay={0}>
                  <div className="flex gap-1.5 flex-wrap">
                    {demo.tags.map(t =>
                      <span key={t} className="text-[12px] px-2 py-1 rounded-md"
                            style={{background:'rgba(224,99,28,.12)', color:'var(--accent-deep)'}}>
                        {t}
                      </span>
                    )}
                  </div>
                </Field>
                <Field label="When" delay={120}>
                  <span className="text-[14px]">{demo.when}</span>
                </Field>
                <Field label="Priority" delay={240}>
                  <span className="text-[14px] inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{background:'var(--accent)'}}/>
                    {demo.priority}
                  </span>
                </Field>
                <Field label="Subtasks" delay={360}>
                  <ul className="space-y-1.5">
                    {demo.sub.map((s, i) =>
                      <li key={i} className="flex items-center gap-2 text-[14px]">
                        <span className="w-3.5 h-3.5 rounded-[4px] inline-block"
                              style={{border:'1.2px solid var(--ink-4)'}}/>
                        {s}
                      </li>
                    )}
                  </ul>
                </Field>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* tiny dot indicator for which demo is playing */}
      <div className="mt-6 flex justify-center gap-1.5">
        {DEMOS.map((_, i) =>
          <span key={i} className="h-1 rounded-full transition-all"
                style={{
                  width: i === idx ? 22 : 6,
                  background: i === idx ? 'var(--ink)' : 'var(--ink-4)',
                  opacity: i === idx ? .9 : .3
                }}/>
        )}
      </div>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </section>
  );
}

function Field({ label, children, delay = 0 }) {
  return (
    <div className="grid grid-cols-[88px_1fr] items-start gap-3 fade-in" style={{animationDelay:`${delay}ms`}}>
      <span className="text-[12px] pt-0.5" style={{color:'var(--ink-4)'}}>{label}</span>
      <div>{children}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   Logo wall — fictional companies (we will not recreate real brand marks)
   ───────────────────────────────────────────────────────────────────────── */
function LogoWall() {
  const logos = ["NORTHWIND","Halcyon","FIELDNOTES","Verge & Co.","KILN","Lumen Labs","Paperboat","ATLAS/9","Rote","mercato"];
  const row = [...logos, ...logos];
  return (
    <section className="py-14" style={{borderTop:'.5px solid var(--line)', borderBottom:'.5px solid var(--line)'}}>
      <p className="text-center text-[12px] font-semibold tracking-[.18em] uppercase mb-8"
         style={{color:'var(--ink-4)'}}>
        Used by thinkers at
      </p>
      <div className="overflow-hidden" style={{
        maskImage:'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
        WebkitMaskImage:'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)'
      }}>
        <div className="marq-track flex gap-14 whitespace-nowrap" style={{width:'200%'}}>
          {row.map((name, i) =>
            <span key={i} className="text-[20px] font-semibold tracking-tight" style={{color:'var(--ink-3)'}}>
              {name}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   How it works — 3 beats, asymmetric layout
   ───────────────────────────────────────────────────────────────────────── */
function HowItWorks() {
  const steps = [
    {
      n:"01", k:"Post",
      h:"Drop a thought, however messy.",
      p:"Type it, dictate it, or forward an email. Brainpost takes raw input — fragments, rambles, half-sentences. No formatting required.",
      visual:<PostVisual/>
    },
    {
      n:"02", k:"Structure",
      h:"AI turns it into a real task.",
      p:"A title that makes sense. The right tags. A when, a priority, subtasks if there are any. Editable in one keystroke if it's wrong.",
      visual:<StructureVisual/>
    },
    {
      n:"03", k:"Do",
      h:"It shows up exactly when you need it.",
      p:"Tasks land in your inbox, calendar, or whatever you already use — Things, Linear, Notion, Apple Reminders. We don't replace your workflow.",
      visual:<DoVisual/>
    },
  ];
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto" style={{maxWidth:1100}}>
        <div className="mb-14 max-w-2xl">
          <span className="text-[12px] font-semibold tracking-[.18em] uppercase"
                style={{color:'var(--accent-deep)'}}>How it works</span>
          <h2 className="h-display text-[44px] md:text-[56px] mt-3 text-balance">
            Three beats, no busywork.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s,i) => (
            <article key={s.n} className="card p-6 flex flex-col" style={{minHeight:380}}>
              <div className="flex items-baseline gap-3 mb-4">
                <span className="font-mono text-[12px]" style={{color:'var(--ink-4)'}}>{s.n}</span>
                <span className="text-[12px] font-semibold tracking-[.14em] uppercase"
                      style={{color:'var(--accent-deep)'}}>{s.k}</span>
              </div>
              <div className="rounded-lg overflow-hidden mb-5" style={{background:'var(--cream)', border:'.5px solid var(--line)', height:160}}>
                {s.visual}
              </div>
              <h3 className="text-[20px] font-semibold tracking-tight leading-snug mb-2 text-balance">{s.h}</h3>
              <p className="text-[14.5px] leading-relaxed text-pretty" style={{color:'var(--ink-3)'}}>{s.p}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PostVisual(){
  return (
    <div className="p-4 h-full flex flex-col justify-end font-mono text-[12px]" style={{color:'var(--ink-3)'}}>
      <div className="opacity-60">remind me about the dentist</div>
      <div className="opacity-80">— wed at 4 i think</div>
      <div className="flex items-center">
        <span>also pick up dog food</span><span className="caret" style={{background:'var(--accent)'}}/>
      </div>
    </div>
  );
}
function StructureVisual(){
  return (
    <div className="p-4 h-full flex flex-col justify-center gap-2">
      <div className="flex items-center gap-2 text-[13px] font-semibold">
        <span className="w-3.5 h-3.5 rounded-[4px] border" style={{borderColor:'var(--ink-4)'}}/>
        Dentist appointment
      </div>
      <div className="flex gap-1.5">
        <span className="text-[11px] px-2 py-0.5 rounded" style={{background:'rgba(224,99,28,.12)', color:'var(--accent-deep)'}}>Health</span>
        <span className="text-[11px] px-2 py-0.5 rounded" style={{background:'rgba(0,0,0,.06)', color:'var(--ink-2)'}}>Wed 4:00 PM</span>
      </div>
      <div className="flex items-center gap-2 text-[12.5px] mt-2" style={{color:'var(--ink-3)'}}>
        <span className="w-3.5 h-3.5 rounded-[4px] border" style={{borderColor:'var(--ink-4)'}}/>
        Pick up dog food (subtask)
      </div>
    </div>
  );
}
function DoVisual(){
  const ints = ["Things","Linear","Notion","Calendar","Reminders","Slack"];
  return (
    <div className="p-4 h-full grid grid-cols-3 gap-2 content-center">
      {ints.map(i =>
        <div key={i} className="text-[11.5px] text-center py-2 rounded-md"
             style={{background:'rgba(255,255,255,.7)', border:'.5px solid var(--line)', color:'var(--ink-2)'}}>
          {i}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   FAQ — accordion
   ───────────────────────────────────────────────────────────────────────── */
const FAQ_ITEMS = [
  { q:"What does Brainpost actually do?", a:"You write a thought — anything from a one-line reminder to a paragraph of stream-of-consciousness — and Brainpost returns a structured task: title, tags, due date, priority, subtasks. You can keep them in our inbox or forward them to Things, Linear, Notion, or your calendar." },
  { q:"How is this different from just using ChatGPT?", a:"Brainpost is built around a single repeated motion: thought → task. There is no chat. There is no prompt engineering. You post, you get a task, you act. It also remembers your projects, people and recurring contexts so the structure gets sharper over time." },
  { q:"What about my data?", a:"Posts and tasks are encrypted at rest. We never train on your data. You can delete everything — your posts, your tasks, your account — in one click." },
  { q:"Does it work offline?", a:"Posts queue locally and structure on next connection. The Mac and iOS apps both ship with on-device input + offline drafts." },
  { q:"What integrations do you support?", a:"Today: Things, Linear, Notion, Google Calendar, Apple Reminders, Slack. Coming soon: Asana, Todoist, Microsoft To Do." },
  { q:"How much does it cost?", a:"Free forever for 50 posts a month. Pro is $8/mo for unlimited posts, integrations, and recurring tasks. There's a 7-day Pro trial — no card required." },
];
function FAQ(){
  return (
    <section className="px-6 py-20 md:py-28" style={{background:'var(--cream-2)'}}>
      <div className="mx-auto grid md:grid-cols-[1fr_1.4fr] gap-12" style={{maxWidth:1100}}>
        <div>
          <span className="text-[12px] font-semibold tracking-[.18em] uppercase"
                style={{color:'var(--accent-deep)'}}>FAQ</span>
          <h2 className="h-display text-[44px] md:text-[56px] mt-3 text-balance">
            Questions, <span className="font-serif italic">honestly</span> answered.
          </h2>
          <p className="mt-5 text-[15.5px] text-pretty" style={{color:'var(--ink-3)', maxWidth:380}}>
            Still curious? Email us at <a href="#" className="underline decoration-dotted" style={{color:'var(--ink)'}}>hi@brainpost.app</a> — a real human responds, usually within a day.
          </p>
        </div>
        <div className="divide-y" style={{borderColor:'var(--line)'}}>
          {FAQ_ITEMS.map((item, i) => <FAQItem key={i} {...item} defaultOpen={i===0}/>)}
        </div>
      </div>
    </section>
  );
}
function FAQItem({ q, a, defaultOpen }){
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <details className="group py-5" open={open} onToggle={(e)=>setOpen(e.target.open)}>
      <summary className="flex items-center justify-between cursor-pointer gap-6">
        <span className="text-[17px] md:text-[18px] font-semibold tracking-tight pr-2 text-balance">{q}</span>
        <span className="shrink-0 w-7 h-7 rounded-full grid place-items-center"
              style={{border:'.5px solid var(--line-2)', background: open ? 'var(--ink)' : 'transparent', color: open ? 'var(--cream)' : 'var(--ink-2)', transition:'all .15s'}}>
          <svg width="12" height="12" viewBox="0 0 12 12">
            {!open && <line x1="6" y1="2" x2="6" y2="10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>}
            <line x1="2" y1="6" x2="10" y2="6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
        </span>
      </summary>
      <p className="pt-3 pr-10 text-[15px] leading-relaxed text-pretty" style={{color:'var(--ink-3)'}}>
        {a}
      </p>
    </details>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   Footer CTA + footer
   ───────────────────────────────────────────────────────────────────────── */
function FooterCTA(){
  return (
    <section className="relative px-6 py-24 md:py-32 grain overflow-hidden"
             style={{background:'var(--ink)', color:'var(--cream)'}}>
      <div className="synapse" style={{opacity:.5}}>
        <Synapse density={26} brightCount={3} seed={11}/>
      </div>
      <div className="relative mx-auto text-center" style={{maxWidth: 820}}>
        <h2 className="h-display text-[56px] md:text-[80px] text-balance">
          Stop writing todos.<br/>
          Start <span className="font-serif italic" style={{color:'var(--accent-soft)'}}>posting</span>.
        </h2>
        <p className="mt-6 text-[17px]" style={{color:'rgba(244,239,230,.7)'}}>
          One thought at a time. Brainpost handles the rest.
        </p>
        <div className="mt-10 flex justify-center">
          <a href="#" className="btn-accent">
            Try it now
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12m0 0L8 2m5 5l-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer(){
  return (
    <footer className="px-6 py-14" style={{background:'var(--cream-2)', borderTop:'.5px solid var(--line)'}}>
      <div className="mx-auto" style={{maxWidth:1100}}>
        <a href="#" className="flex items-center gap-2 mb-4">
          <Brandmark size={22}/>
          <span className="font-semibold tracking-tight text-[17px]">Brainpost</span>
        </a>
        <p className="text-[13.5px] text-pretty" style={{color:'var(--ink-3)', maxWidth:280}}>
          Made by two friends in Lisbon and Brooklyn. © 2026.
        </p>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   App + Tweaks
   ───────────────────────────────────────────────────────────────────────── */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "headline": "Drop any thought, however messy. Get back a clean, structured task — title, tags, when, priority, subtasks. In under a second.",
  "accent": "#E0631C",
  "dark": false
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', t.accent);
    document.body.classList.toggle('dark', !!t.dark);
  }, [t.accent, t.dark]);

  return (
    <div data-screen-label="Landing">
      <Nav/>
      <Hero headline={t.headline}/>
      <AnimatedDemo/>
      <LogoWall/>
      <HowItWorks/>
      <FAQ/>
      <FooterCTA/>
      <Footer/>

      <TweaksPanel>
        <TweakSection label="Copy"/>
        <TweakText label="Subhead" value={t.headline} onChange={v => setTweak('headline', v)} multiline rows={3}/>
        <TweakSection label="Brand"/>
        <TweakColor label="Accent" value={t.accent} onChange={v => setTweak('accent', v)}/>
        <TweakToggle label="Dark mode" value={t.dark} onChange={v => setTweak('dark', v)}/>
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
