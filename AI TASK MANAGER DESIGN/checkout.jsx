/* checkout.jsx — /checkout route
   Structure mirrors the reference: wallet row (Apple Pay + Google Pay) → PayPal full-width
   → "Pay with Credit Card" divider → card fields → primary CTA → fine print → trust badges.
*/
const { useState } = React;

function ApplePayLogo(){
  return (
    <span className="inline-flex items-center gap-1 text-white">
      <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
        <path d="M11.2 8.4c0-1.6 1.3-2.4 1.4-2.4-0.7-1.1-2-1.2-2.4-1.3-1-.1-2 .6-2.5.6S6.4 4.7 5.5 4.7c-1.1 0-2.1.7-2.7 1.7-1.2 2-.3 5 .8 6.6.6.8 1.3 1.7 2.2 1.7.9 0 1.2-.6 2.3-.6s1.4.6 2.3.6c.9 0 1.6-.8 2.2-1.6.7-.9 1-1.8 1-1.8s-1.9-.7-1.9-2.9zM9.7 3.6c.5-.6.8-1.4.7-2.2-.7 0-1.5.5-2 1.1-.4.5-.8 1.4-.7 2.1.8.1 1.5-.4 2-1z"/>
      </svg>
      <span className="font-semibold text-[16px]">Pay</span>
    </span>
  );
}
function GPayLogo(){
  return (
    <span className="inline-flex items-center gap-1.5 text-white">
      <span className="font-semibold text-[16px]" style={{fontFamily:'Inter Tight'}}>
        <span style={{color:'#4285F4'}}>G</span>
        <span style={{color:'#EA4335'}}>·</span>
      </span>
      <span className="font-semibold text-[16px]">Pay</span>
    </span>
  );
}
function PayPalLogo(){
  return (
    <span className="inline-flex items-center gap-1 font-semibold" style={{fontFamily:'Inter Tight', fontStyle:'italic', fontSize:18}}>
      <span style={{color:'#003087'}}>Pay</span><span style={{color:'#009CDE'}}>Pal</span>
    </span>
  );
}

function CardIcon(){
  return (
    <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
      <rect x=".5" y=".5" width="21" height="15" rx="2" stroke="var(--ink-4)" strokeWidth=".8"/>
      <rect x="0" y="3" width="22" height="3" fill="var(--ink-4)" opacity=".4"/>
      <rect x="3" y="9" width="6" height="2" rx=".5" fill="var(--ink-4)" opacity=".6"/>
    </svg>
  );
}

function Lock(){
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="2.5" y="6" width="9" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M4.5 6V4a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  );
}

function Checkout(){
  const [num, setNum] = useState("");
  const [exp, setExp] = useState("");
  const [cvc, setCvc] = useState("");
  const [name, setName] = useState("");

  const formatCard = (v) => v.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();
  const formatExp = (v) => {
    const d = v.replace(/\D/g,"").slice(0,4);
    return d.length<3 ? d : d.slice(0,2)+" / "+d.slice(2);
  };

  return (
    <div data-screen-label="Checkout">
      <MiniNav current=""/>
      <main className="px-6 py-10">
        <div className="mx-auto grid lg:grid-cols-[1fr_1.1fr] gap-10" style={{maxWidth:1080}}>
          {/* ORDER SUMMARY */}
          <aside>
            <h1 className="h-display text-[40px] mb-7 text-balance">Confirm your plan.</h1>

            <div className="card p-6 mb-5">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[12px] font-semibold tracking-[.14em] uppercase" style={{color:'var(--ink-4)'}}>Plan</span>
                <a href="Pricing.html" className="text-[12px] underline" style={{color:'var(--ink-3)'}}>Change</a>
              </div>
              <div className="flex items-baseline justify-between mt-2">
                <div>
                  <div className="text-[20px] font-semibold tracking-tight">Brainpost Pro</div>
                  <div className="text-[13px]" style={{color:'var(--ink-3)'}}>Monthly · Cancel anytime</div>
                </div>
                <div className="text-right">
                  <div className="h-display text-[28px]">$8.00</div>
                  <div className="text-[12px]" style={{color:'var(--ink-4)'}}>/month</div>
                </div>
              </div>

              <div className="hr-soft my-5"/>

              <ul className="space-y-2 text-[13.5px]" style={{color:'var(--ink-2)'}}>
                <li className="flex justify-between"><span>Subtotal</span><span>$8.00</span></li>
                <li className="flex justify-between"><span>Tax (estimated)</span><span>$0.00</span></li>
              </ul>
              <div className="hr-soft my-4"/>
              <div className="flex justify-between text-[16px] font-semibold">
                <span>Due today</span><span>$8.00</span>
              </div>
            </div>

            <div className="card p-5">
              <div className="flex items-center gap-2 text-[12px] font-semibold tracking-[.14em] uppercase mb-3" style={{color:'var(--ink-4)'}}>
                <Lock/> What you&apos;re getting
              </div>
              <ul className="space-y-2 text-[13.5px]" style={{color:'var(--ink-2)'}}>
                <li>· Unlimited posts &amp; AI structuring</li>
                <li>· Calendar, Things, Linear, Notion sync</li>
                <li>· iOS + Mac apps</li>
                <li>· Email-to-post inbox</li>
              </ul>
            </div>
          </aside>

          {/* PAYMENT FORM */}
          <section>
            <div className="card p-6 md:p-8">
              {/* WALLET ROW */}
              <div className="grid grid-cols-2 gap-3">
                <button className="h-12 rounded-[10px] flex items-center justify-center"
                        style={{background:'#1F1F22'}}>
                  <ApplePayLogo/>
                </button>
                <button className="h-12 rounded-[10px] flex items-center justify-center"
                        style={{background:'#1F1F22'}}>
                  <GPayLogo/>
                </button>
              </div>

              {/* PAYPAL */}
              <button className="w-full h-12 rounded-[10px] flex items-center justify-center mt-3"
                      style={{background:'#FFC439'}}>
                <PayPalLogo/>
              </button>

              {/* DIVIDER */}
              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px" style={{background:'var(--line-2)'}}/>
                <span className="text-[13px]" style={{color:'var(--ink-3)'}}>Pay with Credit Card</span>
                <div className="flex-1 h-px" style={{background:'var(--line-2)'}}/>
              </div>

              {/* CARD FIELDS */}
              <form className="space-y-5" onSubmit={(e)=>{e.preventDefault(); window.location.href='Success.html';}}>
                <div>
                  <label className="label">Payment Card Number</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2"><CardIcon/></span>
                    <input className="input pl-11 font-mono tracking-wider"
                           placeholder="XXXX XXXX XXXX XXXX"
                           value={num}
                           onChange={(e)=>setNum(formatCard(e.target.value))}/>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Expiry Date</label>
                    <input className="input font-mono" placeholder="MM / YY"
                           value={exp} onChange={(e)=>setExp(formatExp(e.target.value))}/>
                  </div>
                  <div>
                    <label className="label">CVV / CVC</label>
                    <div className="relative">
                      <input className="input font-mono pr-9" placeholder="•••"
                             value={cvc} onChange={(e)=>setCvc(e.target.value.replace(/\D/g,'').slice(0,4))}/>
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full grid place-items-center text-[10px]"
                            style={{border:'1px solid var(--ink-4)', color:'var(--ink-4)'}}>i</span>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="label">Name on Card</label>
                  <input className="input" placeholder="Full name as on card"
                         value={name} onChange={(e)=>setName(e.target.value)}/>
                </div>

                <button type="submit" className="btn-accent w-full mt-2" style={{height:52, fontSize:16}}>
                  Pay $8.00 — Start Pro
                </button>

                <p className="text-[12.5px] leading-relaxed" style={{color:'var(--ink-4)'}}>
                  By clicking &ldquo;Pay $8.00 — Start Pro&rdquo; you agree to be charged <span style={{color:'var(--ink-2)'}}>$8.00 today</span> and then $8.00 every month until you cancel. You can cancel any time from Settings → Billing. See our <a href="#" className="underline" style={{color:'var(--ink-2)'}}>Terms</a> and <a href="#" className="underline" style={{color:'var(--ink-2)'}}>Privacy Policy</a>.
                </p>
              </form>
            </div>

            {/* TRUST BADGES */}
            <div className="mt-6 grid grid-cols-4 gap-3">
              <Badge icon={<Lock/>} label="Secure Checkout" sub="256-bit TLS"/>
              <Badge label="Stripe" sub="PCI DSS Lvl 1"/>
              <Badge label="SOC 2" sub="Type II"/>
              <Badge label="GDPR" sub="Compliant"/>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function Badge({icon, label, sub}){
  return (
    <div className="card flex flex-col items-center justify-center p-3 text-center" style={{boxShadow:'none', background:'rgba(255,255,255,.5)'}}>
      <div className="flex items-center gap-1.5 text-[12.5px] font-semibold tracking-[.04em]" style={{color:'var(--ink-2)'}}>
        {icon}{label}
      </div>
      <div className="text-[10.5px] mt-0.5 font-mono" style={{color:'var(--ink-4)'}}>{sub}</div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Checkout/>);
