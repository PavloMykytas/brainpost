/* settings.jsx — /settings route. Sidebar nav (Profile/Email/Password/Billing/Notifications). */
const { useState } = React;

const SECTIONS = [
  { id:"profile", label:"Profile" },
  { id:"email", label:"Email" },
  { id:"password", label:"Password" },
  { id:"billing", label:"Billing" },
  { id:"notifications", label:"Notifications" },
  { id:"integrations", label:"Integrations" },
];

function Settings(){
  const [section, setSection] = useState("profile");

  return (
    <div data-screen-label="Settings" className="min-h-screen">
      <MiniNav current=""/>
      <main className="px-6 pt-10 pb-20">
        <div className="mx-auto" style={{maxWidth: 1080}}>
          <div className="mb-8">
            <span className="text-[12px] font-semibold tracking-[.18em] uppercase" style={{color:'var(--accent-deep)'}}>Account</span>
            <h1 className="h-display text-[44px] mt-2">Settings</h1>
          </div>

          <div className="grid grid-cols-[220px_1fr] gap-10">
            {/* sidebar */}
            <nav className="space-y-0.5">
              {SECTIONS.map(s =>
                <button key={s.id} onClick={()=>setSection(s.id)}
                        className="w-full flex items-center px-3 py-2 rounded-md text-[14px] text-left"
                        style={{
                          background: section===s.id ? 'rgba(0,0,0,.06)' : 'transparent',
                          color: section===s.id ? 'var(--ink)' : 'var(--ink-2)',
                          fontWeight: section===s.id ? 600 : 500,
                        }}>
                  {s.label}
                </button>
              )}
              <div className="hr-soft my-3"/>
              <button className="w-full px-3 py-2 rounded-md text-[14px] text-left" style={{color:'var(--ink-3)'}}>Sign out</button>
              <button className="w-full px-3 py-2 rounded-md text-[14px] text-left" style={{color:'#B33A3A'}}>Delete account</button>
            </nav>

            {/* panel */}
            <section>
              {section==="profile" && <ProfilePanel/>}
              {section==="email" && <EmailPanel/>}
              {section==="password" && <PasswordPanel/>}
              {section==="billing" && <BillingPanel/>}
              {section==="notifications" && <NotificationsPanel/>}
              {section==="integrations" && <IntegrationsPanel/>}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

function PanelHeader({ title, sub }){
  return (
    <header className="mb-6">
      <h2 className="text-[24px] font-semibold tracking-tight">{title}</h2>
      {sub && <p className="text-[14px] mt-1" style={{color:'var(--ink-3)'}}>{sub}</p>}
    </header>
  );
}

function ProfilePanel(){
  return (
    <>
      <PanelHeader title="Profile" sub="How you appear in Brainpost."/>
      <div className="card p-7 space-y-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-full grid place-items-center text-[28px] font-semibold" style={{background:'var(--accent)', color:'#fff'}}>A</div>
          <div className="space-y-2">
            <button className="btn-ghost">Upload photo</button>
            <p className="text-[12.5px]" style={{color:'var(--ink-4)'}}>JPG or PNG. Max 2MB.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Full name</label><input className="input" defaultValue="Ada Lovelace"/></div>
          <div><label className="label">Display name</label><input className="input" defaultValue="Ada"/></div>
        </div>
        <div><label className="label">Time zone</label>
          <select className="input"><option>Europe / London (GMT+0)</option><option>America / New York (GMT-5)</option></select>
        </div>
        <div className="flex justify-end gap-2">
          <button className="btn-ghost">Cancel</button>
          <button className="btn-accent">Save changes</button>
        </div>
      </div>
    </>
  );
}

function EmailPanel(){
  return (
    <>
      <PanelHeader title="Email" sub="Your sign-in email and email-to-post inbox."/>
      <div className="card p-7 space-y-5">
        <div><label className="label">Email address</label><input className="input" defaultValue="ada@example.com"/></div>
        <div className="rounded-md p-4" style={{background:'var(--cream-2)'}}>
          <div className="text-[13px] font-semibold mb-1">Your post-by-email address</div>
          <div className="font-mono text-[13.5px]" style={{color:'var(--ink-2)'}}>ada-9k2x@in.brainpost.app</div>
          <p className="text-[12.5px] mt-2" style={{color:'var(--ink-3)'}}>Forward any email here. Brainpost turns the body into a structured task.</p>
        </div>
        <div className="flex justify-end gap-2">
          <button className="btn-ghost">Cancel</button>
          <button className="btn-accent">Save</button>
        </div>
      </div>
    </>
  );
}

function PasswordPanel(){
  return (
    <>
      <PanelHeader title="Password" sub="Use a strong password unique to Brainpost."/>
      <div className="card p-7 space-y-5">
        <div><label className="label">Current password</label><input type="password" className="input" placeholder="••••••••"/></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">New password</label><input type="password" className="input" placeholder="At least 8 characters"/></div>
          <div><label className="label">Confirm new password</label><input type="password" className="input"/></div>
        </div>
        <div className="rounded-md p-3 text-[13px]" style={{background:'rgba(224,99,28,.08)', color:'var(--accent-deep)'}}>
          You&apos;ll be signed out of all other devices when you change your password.
        </div>
        <div className="flex justify-end gap-2">
          <button className="btn-ghost">Cancel</button>
          <button className="btn-accent">Update password</button>
        </div>
      </div>
    </>
  );
}

function BillingPanel(){
  return (
    <>
      <PanelHeader title="Billing" sub="Manage your plan, payment method, and invoices."/>
      <div className="card p-6 mb-5 flex items-center justify-between">
        <div>
          <div className="text-[12px] font-semibold tracking-[.14em] uppercase mb-1" style={{color:'var(--ink-4)'}}>Current plan</div>
          <div className="text-[20px] font-semibold tracking-tight">Brainpost Pro · $8/mo</div>
          <div className="text-[13px] mt-1" style={{color:'var(--ink-3)'}}>Renews May 28, 2026</div>
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost">Change plan</button>
          <button className="btn-ghost" style={{color:'#B33A3A'}}>Cancel</button>
        </div>
      </div>
      <div className="card p-6 mb-5">
        <div className="text-[12px] font-semibold tracking-[.14em] uppercase mb-3" style={{color:'var(--ink-4)'}}>Payment method</div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-7 rounded grid place-items-center text-[10px] font-semibold" style={{background:'var(--ink)', color:'var(--cream)'}}>VISA</span>
            <span className="font-mono text-[14px]">•••• 4242</span>
            <span className="text-[12.5px]" style={{color:'var(--ink-4)'}}>exp 11/27</span>
          </div>
          <button className="btn-ghost">Update</button>
        </div>
      </div>
      <div className="card p-6">
        <div className="text-[12px] font-semibold tracking-[.14em] uppercase mb-3" style={{color:'var(--ink-4)'}}>Recent invoices</div>
        <ul className="text-[14px] divide-y" style={{borderColor:'var(--line)'}}>
          {[["Apr 28, 2026","$8.00"],["Mar 28, 2026","$8.00"],["Feb 28, 2026","$8.00"]].map(([d,a]) =>
            <li key={d} className="flex items-center justify-between py-3">
              <span>{d}</span>
              <span className="flex items-center gap-4"><span style={{color:'var(--ink-3)'}}>{a}</span><a href="#" className="underline" style={{color:'var(--ink-2)'}}>PDF</a></span>
            </li>
          )}
        </ul>
      </div>
    </>
  );
}

function NotificationsPanel(){
  const items = [
    ["Daily digest","A summary of today&apos;s posts and tasks at 8am.",true],
    ["Weekly review","Sundays at 6pm — what you posted, what you finished.",true],
    ["When tasks are due","Push notification 15 minutes before.",true],
    ["Product updates","New features, occasionally. Never marketing.",false],
  ];
  return (
    <>
      <PanelHeader title="Notifications" sub="What we'll email and ping you about."/>
      <div className="card p-6">
        {items.map(([t,s,on],i) =>
          <Toggle key={t} title={t} sub={s} defaultOn={on} divider={i<items.length-1}/>
        )}
      </div>
    </>
  );
}

function Toggle({ title, sub, defaultOn, divider }){
  const [on, setOn] = useState(!!defaultOn);
  return (
    <div className="flex items-start justify-between py-4 gap-6" style={{borderBottom: divider?'.5px solid var(--line)':'none'}}>
      <div>
        <div className="text-[14.5px] font-medium">{title}</div>
        <div className="text-[13px]" style={{color:'var(--ink-3)'}} dangerouslySetInnerHTML={{__html: sub}}/>
      </div>
      <button onClick={()=>setOn(!on)} className="shrink-0 w-10 h-6 rounded-full relative transition-colors"
              style={{background: on?'var(--accent)':'var(--line-2)'}}>
        <span className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all" style={{left: on?18:2}}/>
      </button>
    </div>
  );
}

function IntegrationsPanel(){
  const items = [
    ["Google Calendar","Sync due dates as calendar events.",true],
    ["Things","Send tasks to Things 3.",true],
    ["Linear","Create issues from posts.",false],
    ["Notion","Push tasks into a Notion database.",false],
    ["Slack","Post via /brainpost.",false],
  ];
  return (
    <>
      <PanelHeader title="Integrations" sub="Where your tasks can show up."/>
      <div className="card p-6 grid grid-cols-2 gap-4">
        {items.map(([n,s,c]) =>
          <div key={n} className="rounded-md p-4 flex flex-col gap-2" style={{border:'.5px solid var(--line-2)'}}>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[14.5px]">{n}</span>
              <span className="text-[11px] px-2 py-0.5 rounded-md font-mono" style={{background: c?'rgba(224,99,28,.12)':'rgba(0,0,0,.05)', color: c?'var(--accent-deep)':'var(--ink-4)'}}>{c?"Connected":"Off"}</span>
            </div>
            <p className="text-[13px]" style={{color:'var(--ink-3)'}}>{s}</p>
            <button className="btn-ghost mt-1 self-start" style={{padding:'6px 12px', fontSize:13}}>{c?"Manage":"Connect"}</button>
          </div>
        )}
      </div>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Settings/>);
