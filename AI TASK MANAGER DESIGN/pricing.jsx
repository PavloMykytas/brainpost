/* pricing.jsx — /pricing route */
const { useState } = React;

const FEATURES_PRO = [
  "Unlimited posts",
  "AI structuring with custom rules",
  "Recurring tasks",
  "Calendar, Things, Linear, Notion sync",
  "iOS + Mac app",
  "Email-to-post inbox",
];
const FEATURES_TEAM = [
  "Everything in Pro",
  "Shared projects & assignments",
  "Team-wide tags and templates",
  "SAML SSO",
  "Admin & billing roles",
  "Priority support",
];

function Check(){
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-[3px]">
      <circle cx="8" cy="8" r="8" fill="var(--accent)" opacity=".15"/>
      <path d="M5 8.2l2 2 4-4.4" stroke="var(--accent-deep)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function PriceCard({ name, price, suffix, blurb, features, highlighted, cta, ctaHref }){
  return (
    <div className="relative card p-7 flex flex-col" style={{
      ...(highlighted ? {background:'var(--ink)', color:'var(--cream)', border:'.5px solid var(--ink)'} : {}),
      minHeight: 540
    }}>
      {highlighted && (
        <span className="absolute -top-3 left-7 text-[11px] font-semibold tracking-[.12em] uppercase px-2.5 py-1 rounded-full"
              style={{background:'var(--accent)', color:'#fff'}}>
          Most popular
        </span>
      )}
      <h3 className="text-[20px] font-semibold tracking-tight">{name}</h3>
      <p className="text-[14px] mt-1 mb-6" style={{color: highlighted ? 'rgba(244,239,230,.6)' : 'var(--ink-3)'}}>{blurb}</p>
      <div className="flex items-baseline gap-1 mb-1">
        <span className="h-display text-[56px]">${price}</span>
        <span className="text-[14px]" style={{color: highlighted ? 'rgba(244,239,230,.6)' : 'var(--ink-3)'}}>{suffix}</span>
      </div>
      <div className="text-[12.5px] mb-6" style={{color: highlighted ? 'rgba(244,239,230,.5)' : 'var(--ink-4)'}}>
        Billed monthly · Cancel anytime
      </div>
      <a href={ctaHref} className={highlighted?"btn-accent w-full":"btn-primary w-full justify-center"}
         style={!highlighted?{background:'var(--ink)'}:{}}>
        {cta}
      </a>
      <ul className="mt-7 space-y-3">
        {features.map(f =>
          <li key={f} className="flex items-start gap-2.5 text-[14px]" style={{color: highlighted ? 'rgba(244,239,230,.85)' : 'var(--ink-2)'}}>
            <Check/>{f}
          </li>
        )}
      </ul>
    </div>
  );
}

function Pricing(){
  const [seats, setSeats] = useState(3);
  return (
    <div data-screen-label="Pricing">
      <MiniNav current="Pricing.html"/>
      <main className="px-6 pt-16 pb-20 grain relative">
        <div className="absolute inset-0 opacity-50"><Synapse density={28} brightCount={3} seed={9}/></div>
        <div className="relative mx-auto text-center" style={{maxWidth:760}}>
          <span className="text-[12px] font-semibold tracking-[.18em] uppercase" style={{color:'var(--accent-deep)'}}>Pricing</span>
          <h1 className="h-display text-[56px] md:text-[72px] mt-3 text-balance">
            Honest pricing.<br/><span className="font-serif italic">No</span> surprises.
          </h1>
          <p className="mt-6 text-[17px] text-pretty mx-auto" style={{color:'var(--ink-3)', maxWidth:520}}>
            Pick the plan that fits how you work. Switch or cancel any time, no questions, no retention emails.
          </p>
        </div>

        <div className="relative mx-auto mt-14 grid md:grid-cols-2 gap-6" style={{maxWidth:880}}>
          <PriceCard
            name="Pro" price="8" suffix="/ month"
            blurb="For one brain that wants to stay clear."
            features={FEATURES_PRO}
            highlighted
            cta="Start with Pro"
            ctaHref="Checkout.html"
          />
          <PriceCard
            name="Team" price={14} suffix="/ seat / month"
            blurb="When the whole team is dropping thoughts."
            features={FEATURES_TEAM}
            cta="Start with Team"
            ctaHref="Checkout.html"
          />
        </div>

        {/* seats stepper sample for Team */}
        <div className="relative mx-auto mt-10 card p-5 flex items-center justify-between" style={{maxWidth:880}}>
          <div>
            <div className="text-[14px] font-semibold">Team plan — how many seats?</div>
            <div className="text-[13px]" style={{color:'var(--ink-3)'}}>You can change this any time. We&apos;ll prorate.</div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={()=>setSeats(Math.max(2,seats-1))} className="w-8 h-8 rounded-md grid place-items-center" style={{border:'.5px solid var(--line-2)'}}>−</button>
            <span className="font-semibold tabular-nums w-7 text-center text-[18px]">{seats}</span>
            <button onClick={()=>setSeats(seats+1)} className="w-8 h-8 rounded-md grid place-items-center" style={{border:'.5px solid var(--line-2)'}}>+</button>
            <span className="ml-3 text-[14px]" style={{color:'var(--ink-3)'}}>= <span className="font-semibold" style={{color:'var(--ink)'}}>${seats*14}</span>/mo</span>
          </div>
        </div>

        <p className="relative text-center mt-10 text-[13px]" style={{color:'var(--ink-4)'}}>
          Need invoicing, SOC 2 reports, or 50+ seats? <a href="#" className="underline" style={{color:'var(--ink-2)'}}>Talk to sales</a>.
        </p>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Pricing/>);
