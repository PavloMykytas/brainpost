/* intake.jsx — /intake route. First-thought composer post-onboarding. */
const { useState } = React;

const SUGGESTED = [
  "remind me to call mom about thanksgiving flights",
  "design review with marcus tomorrow at 2pm",
  "renew passport before iceland trip in june",
];

function Intake(){
  const [text, setText] = useState("");
  const [structured, setStructured] = useState(null);
  const [loading, setLoading] = useState(false);

  const post = () => {
    if (!text.trim()) return;
    setLoading(true); setStructured(null);
    setTimeout(() => {
      setLoading(false);
      const t = text.toLowerCase();
      const tags = [];
      if (/mom|dad|family|sister|brother/.test(t)) tags.push("Family");
      if (/flight|trip|travel|passport|iceland|thanksgiving/.test(t)) tags.push("Travel");
      if (/design|marcus|review|figma|product/.test(t)) tags.push("Work");
      if (/dentist|dog|appointment|book/.test(t)) tags.push("Errand");
      if (tags.length===0) tags.push("Inbox");
      const title = text.split(/[.,—\n]/)[0].trim().replace(/^remind me( to)? /i,'').replace(/^./, c => c.toUpperCase()).slice(0, 60);
      const when = /tomorrow/i.test(t) ? "Tomorrow · 2:00 PM"
                : /june/i.test(t) ? "By June 1"
                : /thanksgiving/i.test(t) ? "Nov 24"
                : "Today · 6:00 PM";
      const priority = /urgent|asap|today|tomorrow/i.test(t) ? "High" : "Medium";
      setStructured({ title, tags, when, priority });
    }, 1100);
  };

  return (
    <div data-screen-label="Intake" className="min-h-screen grain relative">
      <div className="absolute inset-0 opacity-50"><Synapse density={32} brightCount={4} seed={5}/></div>

      <header className="relative px-6 pt-6 flex items-center justify-between">
        <a href="Landing.html" className="flex items-center gap-2">
          <Brandmark size={20}/><span className="font-semibold tracking-tight">Brainpost</span>
        </a>
        <a href="App.html" className="text-[13.5px] underline" style={{color:'var(--ink-3)'}}>Skip to app →</a>
      </header>

      <main className="relative px-6 pt-12 md:pt-20 pb-20">
        <div className="mx-auto text-center mb-10" style={{maxWidth:760}}>
          <span className="text-[12px] font-semibold tracking-[.18em] uppercase" style={{color:'var(--accent-deep)'}}>Step 1 of 1 · Welcome</span>
          <h1 className="h-display text-[52px] md:text-[64px] mt-3 text-balance">
            Drop your first <span className="font-serif italic">thought</span>.
          </h1>
          <p className="mt-5 text-[16.5px] mx-auto text-pretty" style={{color:'var(--ink-3)', maxWidth:480}}>
            Anything on your mind. A reminder, a task, a half-formed idea. Brainpost will turn it into a real, structured task.
          </p>
        </div>

        <div className="mx-auto card p-6 md:p-8" style={{maxWidth:760}}>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[10.5px] font-semibold tracking-[.14em] uppercase" style={{color:'var(--ink-4)'}}>Your thought</span>
            <span className="flex-1 h-px" style={{background:'var(--line)'}}/>
            <span className="text-[10.5px] font-mono" style={{color:'var(--ink-4)'}}>⌘ + ⏎ to post</span>
          </div>
          <textarea
            value={text}
            onChange={(e)=>setText(e.target.value)}
            onKeyDown={(e)=>{ if((e.metaKey||e.ctrlKey) && e.key==='Enter') post(); }}
            rows={4} autoFocus
            placeholder="e.g. need to renew passport before the iceland trip — also tell sam i can't do dinner thursday"
            className="w-full font-mono text-[15.5px] leading-[1.65] outline-none resize-none bg-transparent"
            style={{color:'var(--ink-2)'}}/>

          <div className="flex items-center justify-between mt-5 gap-4 flex-wrap">
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED.map(s =>
                <button key={s} onClick={()=>setText(s)}
                        className="text-[12px] px-2.5 py-1 rounded-md font-mono"
                        style={{background:'rgba(0,0,0,.05)', color:'var(--ink-3)'}}>
                  + {s}
                </button>
              )}
            </div>
            <button className="btn-accent" onClick={post} disabled={!text.trim() || loading}>
              {loading ? "Structuring…" : "Post →"}
            </button>
          </div>
        </div>

        {(loading || structured) && (
          <div className="mx-auto mt-6 card p-6 md:p-8 fade-in" style={{maxWidth:760, background:'var(--cream-2)'}}>
            <div className="flex items-center gap-2 mb-5">
              <span className="text-[10.5px] font-semibold tracking-[.14em] uppercase" style={{color:'var(--ink-4)'}}>Structured task</span>
              <span className="flex-1 h-px" style={{background:'var(--line)'}}/>
              <span className="text-[10.5px] font-mono" style={{color:'var(--ink-4)'}}>editable</span>
            </div>

            {loading && (
              <div className="flex items-center gap-3 py-6">
                <span className="w-5 h-5 rounded-full inline-block" style={{border:'1.5px solid var(--ink-3)', borderTopColor:'transparent', animation:'spin 1s linear infinite'}}/>
                <span className="font-mono text-[13px]" style={{color:'var(--ink-3)'}}>Brainpost is reading your post…</span>
              </div>
            )}

            {structured && (
              <div className="space-y-4">
                <input className="input text-[20px] font-semibold" defaultValue={structured.title}/>
                <div className="grid grid-cols-[88px_1fr] gap-3 items-center">
                  <span className="text-[12px]" style={{color:'var(--ink-4)'}}>Tags</span>
                  <div className="flex gap-1.5 flex-wrap">
                    {structured.tags.map(t => <Tag key={t}>{t}</Tag>)}
                    <button className="text-[12px] px-2 py-1 rounded-md" style={{border:'.5px dashed var(--line-2)', color:'var(--ink-4)'}}>+ tag</button>
                  </div>
                </div>
                <div className="grid grid-cols-[88px_1fr] gap-3 items-center">
                  <span className="text-[12px]" style={{color:'var(--ink-4)'}}>When</span>
                  <span className="text-[14px]">{structured.when}</span>
                </div>
                <div className="grid grid-cols-[88px_1fr] gap-3 items-center">
                  <span className="text-[12px]" style={{color:'var(--ink-4)'}}>Priority</span>
                  <span className="text-[14px] inline-flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{background:'var(--accent)'}}/>{structured.priority}</span>
                </div>
                <div className="flex gap-2 pt-3">
                  <a href="App.html" className="btn-accent">Save & open app →</a>
                  <button onClick={()=>{setText(""); setStructured(null);}} className="btn-ghost">Post another</button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Intake/>);
