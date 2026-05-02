/* legal.jsx — shared layout for Terms / Privacy. Pages set window.LEGAL_DOC. */
function LegalPage(){
  const doc = window.LEGAL_DOC;
  return (
    <div data-screen-label={doc.title}>
      <MiniNav current=""/>
      <main className="px-6 pt-12 pb-24">
        <div className="mx-auto" style={{maxWidth:760}}>
          <span className="text-[12px] font-semibold tracking-[.18em] uppercase" style={{color:'var(--accent-deep)'}}>{doc.eyebrow}</span>
          <h1 className="h-display text-[48px] md:text-[56px] mt-3 mb-3 text-balance">{doc.title}</h1>
          <p className="text-[14px] font-mono" style={{color:'var(--ink-4)'}}>Last updated {doc.updated}</p>

          <div className="hr-soft my-8"/>

          <div className="text-[15.5px] leading-[1.7] space-y-7" style={{color:'var(--ink-2)'}}>
            <p className="text-[16px] text-pretty" style={{color:'var(--ink-3)'}}>{doc.intro}</p>
            {doc.sections.map((s, i) => (
              <section key={i}>
                <h2 className="text-[20px] font-semibold tracking-tight mb-2" style={{color:'var(--ink)'}}>
                  <span className="font-mono text-[14px] mr-2" style={{color:'var(--ink-4)'}}>{String(i+1).padStart(2,'0')}</span>
                  {s.h}
                </h2>
                {s.p.map((para, j) =>
                  <p key={j} className="mb-3 text-pretty">{para}</p>
                )}
                {s.list && (
                  <ul className="list-disc pl-6 space-y-1.5">
                    {s.list.map((it, j) => <li key={j}>{it}</li>)}
                  </ul>
                )}
              </section>
            ))}

            <div className="card p-5 mt-10" style={{background:'var(--cream-2)', boxShadow:'none'}}>
              <p className="text-[14px]" style={{color:'var(--ink-3)'}}>
                Questions? Email <a href="#" className="underline" style={{color:'var(--ink)'}}>legal@brainpost.app</a> — a real human responds.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<LegalPage/>);
