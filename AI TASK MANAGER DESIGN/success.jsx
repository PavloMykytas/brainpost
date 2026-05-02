/* success.jsx — /success route. Confirmation only. CTA → Intake.html. */
function CheckBig(){
  return (
    <svg width="64" height="64" viewBox="0 0 56 56" fill="none">
      <circle cx="28" cy="28" r="28" fill="var(--accent)" opacity=".15"/>
      <circle cx="28" cy="28" r="20" fill="var(--accent)"/>
      <path d="M19 28.5l6 6L37.5 22" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function Success(){
  return (
    <div data-screen-label="Success" className="min-h-screen relative grain">
      <div className="absolute inset-0 opacity-50"><Synapse density={28} brightCount={3} seed={6}/></div>
      <header className="relative px-6 pt-6">
        <a href="Landing.html" className="flex items-center gap-2">
          <Brandmark size={20}/><span className="font-semibold tracking-tight">Brainpost</span>
        </a>
      </header>
      <main className="relative grid place-items-center px-6" style={{minHeight:'calc(100vh - 80px)'}}>
        <div className="card p-10 md:p-12 text-center fade-in" style={{maxWidth:520, background:'var(--paper)'}}>
          <div className="flex justify-center mb-6"><CheckBig/></div>
          <span className="text-[12px] font-semibold tracking-[.18em] uppercase" style={{color:'var(--accent-deep)'}}>Payment received</span>
          <h1 className="h-display text-[44px] mt-3 mb-3 text-balance">You&apos;re in.</h1>
          <p className="text-[15.5px] mb-2" style={{color:'var(--ink-3)'}}>
            Welcome to Brainpost <span style={{color:'var(--ink)', fontWeight:600}}>Pro</span>.
          </p>
          <p className="text-[14px] mb-7" style={{color:'var(--ink-4)'}}>
            $8.00 charged to •••• 4242 · Receipt sent to ada@example.com
          </p>

          <div className="rounded-md p-4 mb-7 text-left" style={{background:'var(--cream-2)'}}>
            <div className="text-[11px] font-semibold tracking-[.14em] uppercase mb-2" style={{color:'var(--ink-4)'}}>Order</div>
            <div className="flex justify-between text-[14px]"><span>Brainpost Pro · monthly</span><span className="font-semibold">$8.00</span></div>
            <div className="flex justify-between text-[12.5px] mt-1" style={{color:'var(--ink-4)'}}>
              <span>Renews May 28, 2026</span><span className="font-mono">#BP-9K2X4</span>
            </div>
          </div>

          <a href="Intake.html" className="btn-accent w-full" style={{height:48}}>Post your first thought →</a>
          <a href="App.html" className="block text-[13px] mt-4 underline" style={{color:'var(--ink-3)'}}>Skip for now, take me to the app</a>
        </div>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Success/>);
