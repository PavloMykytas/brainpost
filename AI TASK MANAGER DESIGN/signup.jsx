/* signup.jsx — /signup route */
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
      <div className="absolute inset-0 opacity-60"><Synapse density={32} brightCount={5} seed={7}/></div>
      <a href="Landing.html" className="relative flex items-center gap-2">
        <Brandmark size={22}/>
        <span className="font-semibold tracking-tight text-[17px]">Brainpost</span>
      </a>
      <div className="relative">
        <div className="card p-5 mb-4" style={{background:'rgba(251,248,241,0.06)', border:'.5px solid rgba(244,239,230,.15)', color:'var(--cream)', boxShadow:'none'}}>
          <div className="text-[10.5px] font-semibold tracking-[.14em] uppercase mb-3" style={{color:'rgba(244,239,230,.5)'}}>The thought</div>
          <div className="font-mono text-[14px] leading-relaxed" style={{color:'rgba(244,239,230,.85)'}}>
            need to renew passport before the iceland trip in june — also tell sam i can&apos;t do dinner thursday<span className="caret" style={{background:'var(--accent)'}}/>
          </div>
        </div>
        <div className="flex justify-center my-2">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 4v12m0 0l-4-4m4 4l4-4" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <div className="card p-5" style={{background:'rgba(251,248,241,0.06)', border:'.5px solid rgba(244,239,230,.15)', color:'var(--cream)', boxShadow:'none'}}>
          <div className="text-[10.5px] font-semibold tracking-[.14em] uppercase mb-3" style={{color:'rgba(244,239,230,.5)'}}>The task</div>
          <div className="text-[16px] font-semibold mb-3">Renew passport</div>
          <div className="flex gap-1.5 mb-3">
            <span className="text-[11px] px-2 py-0.5 rounded" style={{background:'rgba(224,99,28,.25)', color:'var(--accent-soft)'}}>Travel</span>
            <span className="text-[11px] px-2 py-0.5 rounded" style={{background:'rgba(244,239,230,.1)', color:'rgba(244,239,230,.7)'}}>Before May 1</span>
          </div>
          <div className="text-[12px]" style={{color:'rgba(244,239,230,.55)'}}>+ subtask · Text Sam re: Thursday dinner</div>
        </div>
      </div>
      <p className="relative font-serif italic text-[20px]" style={{color:'rgba(244,239,230,.7)', maxWidth:380}}>
        &ldquo;I used to keep three apps open just to write a single todo. Now I just post.&rdquo;
        <span className="block not-italic font-sans text-[12px] mt-3" style={{fontStyle:'normal'}}>— Halcyon design team</span>
      </p>
    </div>
  );
}

function Signup(){
  const [showPw, setShowPw] = useState(false);

  return (
    <div data-screen-label="Signup" className="min-h-screen grid md:grid-cols-[1fr_1fr]">
      {/* form side */}
      <div className="flex flex-col p-6 md:p-10">
        <a href="Landing.html" className="flex md:hidden items-center gap-2 mb-8">
          <Brandmark size={20}/><span className="font-semibold">Brainpost</span>
        </a>
        <div className="m-auto w-full" style={{maxWidth:380}}>
          <h1 className="h-display text-[40px] mb-2 text-balance">Create your account</h1>
          <p className="text-[15px] mb-7" style={{color:'var(--ink-3)'}}>
            Start posting thoughts in 60 seconds.
          </p>

          <button type="button" title="Google sign-in coming soon" aria-disabled="true"
                  className="w-full flex items-center justify-center gap-3 h-12 rounded-[10px] font-medium text-[15px]"
                  style={{background:'var(--paper)', border:'.5px solid rgba(0,0,0,.12)', color:'var(--ink)'}}>
            <GoogleIcon/> Continue with Google
          </button>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px" style={{background:'var(--line-2)'}}/>
            <span className="text-[12px] font-mono" style={{color:'var(--ink-4)'}}>or with email</span>
            <div className="flex-1 h-px" style={{background:'var(--line-2)'}}/>
          </div>

          <form className="space-y-4" onSubmit={(e)=>{e.preventDefault(); window.location.href='Pricing.html';}}>
            <div>
              <label className="label">Full name</label>
              <input className="input" placeholder="Ada Lovelace" defaultValue=""/>
            </div>
            <div>
              <label className="label">Email</label>
              <input className="input" type="email" placeholder="ada@example.com"/>
            </div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <input className="input pr-20" type={showPw?"text":"password"} placeholder="At least 8 characters"/>
                <button type="button" onClick={()=>setShowPw(s=>!s)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] font-medium px-2 py-1 rounded"
                        style={{color:'var(--ink-3)'}}>
                  {showPw?'Hide':'Show'}
                </button>
              </div>
            </div>
            <button className="btn-accent w-full mt-2" type="submit">Create account</button>
          </form>

          <p className="text-[12.5px] mt-5 text-center" style={{color:'var(--ink-4)'}}>
            By continuing, you agree to our <a href="#" className="underline">Terms</a> and <a href="#" className="underline">Privacy Policy</a>.
          </p>
          <p className="text-[14px] mt-7 text-center" style={{color:'var(--ink-3)'}}>
            Already have an account? <a href="#" className="underline" style={{color:'var(--ink)'}}>Log in</a>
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

ReactDOM.createRoot(document.getElementById('root')).render(<Signup/>);
