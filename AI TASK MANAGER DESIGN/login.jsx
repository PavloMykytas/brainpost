/* login.jsx — /login route. Mirrors the signup split-layout but for returning users.
   Form on the left, dark vignette on the right with a "your inbox is waiting" moment.
*/
const { useState } = React;

function GoogleIcon(){
  return (
    <svg width="18" height="18" viewBox="0 0 18 18">
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.79 2.71v2.26h2.9c1.7-1.56 2.69-3.87 2.69-6.61z"/>
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.81.54-1.83.86-3.06.86-2.35 0-4.34-1.59-5.05-3.71H.96v2.33A9 9 0 0 0 9 18z"/>
      <path fill="#FBBC05" d="M3.95 10.71A5.4 5.4 0 0 1 3.66 9c0-.59.1-1.17.29-1.71V4.96H.96A8.997 8.997 0 0 0 0 9c0 1.45.35 2.82.96 4.04l2.99-2.33z"/>
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.46 3.44 1.35l2.58-2.58A8.99 8.99 0 0 0 9 0 9 9 0 0 0 .96 4.96l2.99 2.33C4.66 5.17 6.65 3.58 9 3.58z"/>
    </svg>
  );
}

function VignetteSide(){
  return (
    <div className="relative h-full grain overflow-hidden flex flex-col justify-between p-10"
         style={{background:'var(--ink)', color:'var(--cream)'}}>
      <div className="absolute inset-0 opacity-60"><Synapse density={32} brightCount={5} seed={11}/></div>
      <a href="Landing.html" className="relative flex items-center gap-2">
        <Brandmark size={22}/>
        <span className="font-semibold tracking-tight text-[17px]">Brainpost</span>
      </a>

      <div className="relative">
        <div className="text-[10.5px] font-semibold tracking-[.14em] uppercase mb-4" style={{color:'rgba(244,239,230,.5)'}}>Your inbox · 4 unposted thoughts</div>
        <ul className="space-y-2.5">
          {[
            {t:"Reply to Anya about offsite venue", w:"Today · 4:00 PM"},
            {t:"Prep design review with Marcus",     w:"Tomorrow · 1:30 PM"},
            {t:"Renew passport",                      w:"Before May 1"},
            {t:"Email landlord about dishwasher",     w:"Fri · By EOD"},
          ].map((x, i) => (
            <li key={i} className="flex items-center gap-3 px-4 py-3 rounded-md"
                style={{background:'rgba(251,248,241,0.06)', border:'.5px solid rgba(244,239,230,.12)'}}>
              <span className="w-3.5 h-3.5 rounded-[4px]" style={{border:'1.2px solid rgba(244,239,230,.4)'}}/>
              <span className="flex-1 text-[14px]" style={{color:'rgba(244,239,230,.9)'}}>{x.t}</span>
              <span className="text-[11.5px] font-mono" style={{color:'rgba(244,239,230,.5)'}}>{x.w}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="relative font-serif italic text-[20px]" style={{color:'rgba(244,239,230,.7)', maxWidth:380}}>
        &ldquo;Welcome back. Your brain&apos;s been quiet — let&apos;s post.&rdquo;
      </p>
    </div>
  );
}

function Login(){
  const [showPw, setShowPw] = useState(false);

  return (
    <div data-screen-label="Login" className="min-h-screen grid md:grid-cols-[1fr_1fr]">
      {/* form side */}
      <div className="flex flex-col p-6 md:p-10">
        <a href="Landing.html" className="flex md:hidden items-center gap-2 mb-8">
          <Brandmark size={20}/><span className="font-semibold">Brainpost</span>
        </a>

        <div className="m-auto w-full" style={{maxWidth:380}}>
          <h1 className="h-display text-[40px] mb-2 text-balance">Welcome back.</h1>
          <p className="text-[15px] mb-7" style={{color:'var(--ink-3)'}}>
            Pick up where your brain left off.
          </p>

          <button className="w-full flex items-center justify-center gap-3 h-12 rounded-[10px] font-medium text-[15px]"
                  style={{background:'var(--paper)', border:'.5px solid rgba(0,0,0,.12)', color:'var(--ink)'}}>
            <GoogleIcon/> Continue with Google
          </button>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px" style={{background:'var(--line-2)'}}/>
            <span className="text-[12px] font-mono" style={{color:'var(--ink-4)'}}>or with email</span>
            <div className="flex-1 h-px" style={{background:'var(--line-2)'}}/>
          </div>

          <form className="space-y-4" onSubmit={(e)=>{e.preventDefault(); window.location.href='App.html';}}>
            <div>
              <label className="label">Email</label>
              <input className="input" type="email" placeholder="ada@example.com" autoFocus/>
            </div>
            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <label className="label" style={{margin:0}}>Password</label>
                <a href="#" className="text-[12.5px] underline" style={{color:'var(--ink-3)'}}>Forgot password?</a>
              </div>
              <div className="relative">
                <input className="input pr-20" type={showPw?"text":"password"} placeholder="Your password"/>
                <button type="button" onClick={()=>setShowPw(s=>!s)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] font-medium px-2 py-1 rounded"
                        style={{color:'var(--ink-3)'}}>
                  {showPw?'Hide':'Show'}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-[13.5px] pt-1" style={{color:'var(--ink-2)'}}>
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded" style={{accentColor:'var(--accent)'}}/>
              Keep me signed in for 30 days
            </label>

            <button className="btn-accent w-full mt-2" type="submit" style={{height:48}}>Log in</button>
          </form>

          <p className="text-[14px] mt-7 text-center" style={{color:'var(--ink-3)'}}>
            New to Brainpost? <a href="Signup.html" className="underline" style={{color:'var(--ink)'}}>Create an account</a>
          </p>
        </div>
      </div>

      {/* vignette */}
      <div className="hidden md:block">
        <VignetteSide/>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Login/>);
