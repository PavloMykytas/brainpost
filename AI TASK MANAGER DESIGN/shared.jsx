/* shared.jsx — components used across all Brainpost pages
   In Cursor: split each into its own file under app/_components/.
*/

const { useState, useEffect, useRef, useMemo } = React;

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

function Synapse({ density = 28, brightCount = 4, seed = 1 }) {
  const nodes = useMemo(() => {
    let s = seed;
    const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    const pts = [];
    for (let i = 0; i < density; i++) {
      pts.push({ x: rand() * 1000, y: rand() * 600, r: 1.5 + rand() * 2.5 });
    }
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
    <svg className="synapse-bg" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
      {nodes.lines.map((l, i) => {
        const a = nodes.pts[l.a], b = nodes.pts[l.b];
        return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
      })}
      {nodes.pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.r}
                className={nodes.bright.has(i) ? "bright" : ""}/>
      ))}
    </svg>
  );
}

function MiniNav({ current = "" }) {
  const links = [
    {h:"Landing.html", l:"Product"},
    {h:"Pricing.html", l:"Pricing"},
    {h:"Signup.html", l:"Sign up"},
    {h:"App.html", l:"App"},
  ];
  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <nav className="nav-pill mx-auto flex items-center justify-between rounded-2xl px-3 py-2"
           style={{ maxWidth: 1100 }}>
        <a href="Landing.html" className="flex items-center gap-2 pl-2">
          <Brandmark size={20}/>
          <span className="font-semibold tracking-tight" style={{fontSize:16}}>Brainpost</span>
        </a>
        <ul className="hidden md:flex items-center gap-1 text-[14px]" style={{color:'var(--ink-2)'}}>
          {links.map(x =>
            <li key={x.h}><a href={x.h} className={"px-3 py-2 rounded-md hover:bg-black/5" + (current===x.h?" font-semibold":"")} style={{whiteSpace:'nowrap', color: current===x.h?'var(--ink)':'var(--ink-2)'}}>{x.l}</a></li>
          )}
        </ul>
        <div className="flex items-center gap-2">
          <a href="Signup.html" className="text-[14px] px-3 py-2 rounded-md hover:bg-black/5" style={{color:'var(--ink-2)', whiteSpace:'nowrap'}}>Log in</a>
          <a href="Signup.html" className="btn-primary">Get Brainpost</a>
        </div>
      </nav>
    </header>
  );
}

/* Tag chip used across pages */
function Tag({ children, tone = "accent" }){
  const toneStyle = tone === "accent"
    ? {background:'rgba(224,99,28,.12)', color:'var(--accent-deep)'}
    : {background:'rgba(0,0,0,.06)', color:'var(--ink-2)'};
  return <span className="text-[12px] px-2 py-1 rounded-md" style={toneStyle}>{children}</span>;
}

Object.assign(window, { Brandmark, Synapse, MiniNav, Tag });
