/* app.jsx — /app route. Sidebar (Inbox/Today/Upcoming/Projects) + main pane.
   Top bar has a global "Post" composer that expands. Click a task → detail drawer.
*/
const { useState, useMemo } = React;

const SAMPLE_TASKS = [
  { id:1, title:"Call mom re: Thanksgiving flights", tags:["Family","Travel"], when:"Today · 6:00 PM", priority:"Med", checked:false, today:true,
    sub:["Confirm dates with mom","Book Holly's dog sitter"], post:"remind me to call mom about the flights for thanksgiving — also book the dog sitter before they're full again" },
  { id:2, title:"Prep design review with Marcus", tags:["Work","Design"], when:"Tomorrow · 1:30 PM", priority:"High", checked:false, today:false,
    sub:["Tidy Figma file (frames 4–9)","Re-read competitor teardown","Pull 3 questions for Marcus"], post:"design review w/ marcus tomorrow at 2, prep the figma file and that competitor teardown PDF" },
  { id:3, title:"Email landlord about dishwasher", tags:["Home"], when:"Fri · By EOD", priority:"Low", checked:false, today:false,
    sub:["Record the noise on phone","Reference lease §6"], post:"the dishwasher is making that noise again. call landlord, no — email them, written record. by friday" },
  { id:4, title:"Renew passport", tags:["Travel"], when:"Before May 1", priority:"High", checked:false, today:false,
    sub:["Find old passport","Book photo appointment"], post:"need to renew passport before iceland in june" },
  { id:5, title:"Reply to Anya about offsite venue", tags:["Work"], when:"Today · 4:00 PM", priority:"Med", checked:false, today:true,
    sub:[], post:"anya is waiting on offsite venue reply — give her three options" },
  { id:6, title:"Pick up dog food (large bag)", tags:["Errand"], when:"Today", priority:"Low", checked:true, today:true,
    sub:[], post:"pick up large bag dog food at the place on 5th" },
  { id:7, title:"Q3 OKRs draft for review", tags:["Work"], when:"Mon · 10 AM", priority:"High", checked:false, today:false, sub:[], post:"draft q3 okrs before monday" },
];

function SidebarItem({ icon, label, count, active, onClick }){
  return (
    <button onClick={onClick}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-[14px] text-left"
            style={{
              background: active ? 'rgba(0,0,0,.06)' : 'transparent',
              color: active ? 'var(--ink)' : 'var(--ink-2)',
              fontWeight: active ? 600 : 500
            }}>
      <span className="w-4 h-4 inline-flex items-center justify-center" style={{color: active?'var(--accent)':'var(--ink-4)'}}>{icon}</span>
      <span className="flex-1">{label}</span>
      {count !== undefined && <span className="text-[11.5px] font-mono" style={{color:'var(--ink-4)'}}>{count}</span>}
    </button>
  );
}

function PriorityDot({ p }){
  const c = p==="High" ? 'var(--accent)' : p==="Med" ? 'var(--ink-3)' : 'var(--ink-4)';
  return <span className="w-1.5 h-1.5 rounded-full inline-block" style={{background:c}}/>;
}

function TaskRow({ task, onToggle, onOpen, selected }){
  return (
    <div onClick={onOpen}
         className="group flex items-start gap-3 px-4 py-3 rounded-md cursor-pointer"
         style={{
           background: selected ? 'rgba(224,99,28,.08)' : 'transparent',
           borderBottom:'.5px solid var(--line)'
         }}>
      <button onClick={(e)=>{e.stopPropagation(); onToggle();}}
              className="mt-[3px] w-4 h-4 rounded-[5px] grid place-items-center shrink-0"
              style={{
                border:'1.2px solid '+(task.checked?'var(--accent)':'var(--ink-4)'),
                background: task.checked?'var(--accent)':'transparent'
              }}>
        {task.checked && <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 5.2l2 2L8 3" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" fill="none"/></svg>}
      </button>
      <div className="flex-1 min-w-0">
        <div className="text-[14.5px] truncate" style={{color: task.checked?'var(--ink-4)':'var(--ink)', textDecoration: task.checked?'line-through':'none'}}>{task.title}</div>
        <div className="flex items-center gap-2 mt-1 text-[12px]" style={{color:'var(--ink-3)'}}>
          <PriorityDot p={task.priority}/>
          <span>{task.when}</span>
          {task.tags.map(t => <Tag key={t}>{t}</Tag>)}
          {task.sub.length>0 && <span className="font-mono" style={{color:'var(--ink-4)'}}>· {task.sub.length} subtask{task.sub.length>1?'s':''}</span>}
        </div>
      </div>
    </div>
  );
}

function Composer({ onPost }){
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const submit = () => {
    if (!text.trim()) return;
    onPost(text);
    setText(""); setOpen(false);
  };
  return (
    <div className="card p-3" style={{background:'var(--paper)'}}>
      {!open ? (
        <button onClick={()=>setOpen(true)} className="w-full flex items-center gap-3 px-3 py-2 text-left text-[14px]" style={{color:'var(--ink-4)'}}>
          <span className="w-5 h-5 rounded-md grid place-items-center" style={{background:'var(--accent)'}}>
            <svg width="10" height="10" viewBox="0 0 10 10"><path d="M5 1v8M1 5h8" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"/></svg>
          </span>
          Post a thought…
          <span className="ml-auto font-mono text-[11.5px]" style={{color:'var(--ink-4)'}}>⌘ N</span>
        </button>
      ) : (
        <div>
          <textarea autoFocus rows={2} value={text}
            onChange={(e)=>setText(e.target.value)}
            onKeyDown={(e)=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter') submit(); if(e.key==='Escape') setOpen(false);}}
            placeholder="What's on your mind?"
            className="w-full font-mono text-[14.5px] outline-none resize-none bg-transparent px-3 py-2"
            style={{color:'var(--ink-2)'}}/>
          <div className="flex items-center justify-end gap-2 mt-1">
            <button onClick={()=>setOpen(false)} className="text-[12.5px] px-2 py-1.5" style={{color:'var(--ink-3)'}}>Cancel</button>
            <button onClick={submit} className="btn-accent" style={{padding:'8px 14px', fontSize:13}}>Post →</button>
          </div>
        </div>
      )}
    </div>
  );
}

function TaskDetail({ task, onClose, onToggle }){
  if (!task) return null;
  return (
    <aside className="border-l flex flex-col" style={{borderColor:'var(--line-2)', background:'var(--paper)'}}>
      <div className="flex items-center justify-between px-5 py-3" style={{borderBottom:'.5px solid var(--line)'}}>
        <span className="text-[12px] font-semibold tracking-[.14em] uppercase" style={{color:'var(--ink-4)'}}>Task</span>
        <button onClick={onClose} className="text-[18px] w-7 h-7 grid place-items-center rounded-md hover:bg-black/5" style={{color:'var(--ink-3)'}}>×</button>
      </div>
      <div className="p-6 overflow-y-auto flex-1">
        <input className="w-full text-[22px] font-semibold tracking-tight bg-transparent outline-none mb-5" defaultValue={task.title}/>
        <div className="space-y-3.5 mb-7">
          <Field label="Tags">
            <div className="flex gap-1.5 flex-wrap">
              {task.tags.map(t => <Tag key={t}>{t}</Tag>)}
              <button className="text-[12px] px-2 py-1 rounded-md" style={{border:'.5px dashed var(--line-2)', color:'var(--ink-4)'}}>+</button>
            </div>
          </Field>
          <Field label="When"><span className="text-[14px]">{task.when}</span></Field>
          <Field label="Priority"><span className="inline-flex items-center gap-2 text-[14px]"><PriorityDot p={task.priority}/>{task.priority}</span></Field>
          <Field label="Project"><span className="text-[14px]" style={{color:'var(--ink-3)'}}>Inbox</span></Field>
        </div>

        {task.sub.length>0 && (
          <div className="mb-7">
            <div className="text-[12px] font-semibold tracking-[.14em] uppercase mb-2.5" style={{color:'var(--ink-4)'}}>Subtasks</div>
            <ul className="space-y-2">
              {task.sub.map((s,i) =>
                <li key={i} className="flex items-center gap-2.5 text-[14px]">
                  <span className="w-3.5 h-3.5 rounded-[4px]" style={{border:'1.2px solid var(--ink-4)'}}/>
                  {s}
                </li>
              )}
              <li>
                <button className="text-[13px] font-mono" style={{color:'var(--ink-4)'}}>+ add subtask</button>
              </li>
            </ul>
          </div>
        )}

        <div>
          <div className="text-[12px] font-semibold tracking-[.14em] uppercase mb-2.5" style={{color:'var(--ink-4)'}}>Original post</div>
          <div className="rounded-md p-3 font-mono text-[12.5px] leading-relaxed" style={{background:'var(--cream-2)', color:'var(--ink-3)'}}>
            {task.post}
          </div>
        </div>
      </div>
    </aside>
  );
}

function Field({label, children}){
  return (
    <div className="grid grid-cols-[80px_1fr] items-center gap-3">
      <span className="text-[12px]" style={{color:'var(--ink-4)'}}>{label}</span>
      <div>{children}</div>
    </div>
  );
}

function App(){
  const [tasks, setTasks] = useState(SAMPLE_TASKS);
  const [view, setView] = useState("inbox");
  const [selected, setSelected] = useState(2);

  const filtered = useMemo(() => {
    if (view === "today") return tasks.filter(t => t.today);
    if (view === "upcoming") return tasks.filter(t => !t.today && !t.checked);
    return tasks;
  }, [tasks, view]);

  const counts = {
    inbox: tasks.filter(t=>!t.checked).length,
    today: tasks.filter(t=>t.today && !t.checked).length,
    upcoming: tasks.filter(t=>!t.today && !t.checked).length,
  };

  const toggle = (id) => setTasks(ts => ts.map(t => t.id===id?{...t, checked:!t.checked}:t));

  const post = (text) => {
    const newTask = {
      id: Date.now(),
      title: text.split(/[.,—\n]/)[0].slice(0,60).replace(/^./, c => c.toUpperCase()),
      tags: ["Inbox"], when: "Today", priority: "Med", checked: false, today: true,
      sub: [], post: text
    };
    setTasks(ts => [newTask, ...ts]);
    setSelected(newTask.id);
  };

  const sel = tasks.find(t => t.id===selected);
  const VIEW_TITLES = { inbox:"Inbox", today:"Today", upcoming:"Upcoming" };

  return (
    <div data-screen-label="App" className="h-screen flex" style={{background:'var(--cream)'}}>
      {/* SIDEBAR */}
      <aside className="w-[240px] flex flex-col p-4" style={{borderRight:'.5px solid var(--line-2)'}}>
        <a href="Landing.html" className="flex items-center gap-2 mb-6 px-2 py-1">
          <Brandmark size={20}/><span className="font-semibold tracking-tight">Brainpost</span>
        </a>

        <div className="space-y-0.5 mb-5">
          <SidebarItem
            icon={<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 4l5 4 5-4" stroke="currentColor" strokeWidth="1.4"/><rect x="1.5" y="2.5" width="11" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2"/></svg>}
            label="Inbox" count={counts.inbox} active={view==='inbox'} onClick={()=>setView('inbox')}/>
          <SidebarItem
            icon={<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2"/><path d="M7 4v3l2 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>}
            label="Today" count={counts.today} active={view==='today'} onClick={()=>setView('today')}/>
          <SidebarItem
            icon={<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1.5" y="2.5" width="11" height="9" rx="1" stroke="currentColor" strokeWidth="1.2"/><path d="M1.5 5h11M5 1.5v2M9 1.5v2" stroke="currentColor" strokeWidth="1.2"/></svg>}
            label="Upcoming" count={counts.upcoming} active={view==='upcoming'} onClick={()=>setView('upcoming')}/>
          <SidebarItem
            icon={<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 11l4-4 2 2 4-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none"/></svg>}
            label="Done" active={false}/>
        </div>

        <div className="text-[10.5px] font-semibold tracking-[.14em] uppercase mb-2 px-3" style={{color:'var(--ink-4)'}}>Projects</div>
        <div className="space-y-0.5 mb-auto">
          {["Work","Family","Travel","Home"].map(p =>
            <SidebarItem key={p}
              icon={<span className="w-2 h-2 rounded-full" style={{background:'var(--accent)'}}/>}
              label={p}/>
          )}
          <button className="w-full text-left px-3 py-2 text-[13px] font-mono" style={{color:'var(--ink-4)'}}>+ new project</button>
        </div>

        <a href="Settings.html" className="flex items-center gap-2 px-3 py-2 rounded-md text-[13.5px]" style={{color:'var(--ink-2)'}}>
          <span className="w-7 h-7 rounded-full grid place-items-center text-[12px] font-semibold" style={{background:'var(--accent)', color:'#fff'}}>A</span>
          <span className="flex-1 truncate">Ada Lovelace</span>
          <span style={{color:'var(--ink-4)'}}>⚙</span>
        </a>
      </aside>

      {/* MAIN */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="px-8 pt-7 pb-5 flex items-end justify-between gap-6" style={{borderBottom:'.5px solid var(--line)'}}>
          <div>
            <span className="text-[12px] font-mono" style={{color:'var(--ink-4)'}}>Tuesday, May 5</span>
            <h1 className="h-display text-[36px] mt-1">{VIEW_TITLES[view]}</h1>
          </div>
          <div className="w-[420px]"><Composer onPost={post}/></div>
        </header>

        <div className="flex-1 overflow-y-auto px-8 py-4">
          {filtered.length === 0 && (
            <div className="text-center py-20 text-[14px]" style={{color:'var(--ink-4)'}}>
              All clear. Drop a thought to get started.
            </div>
          )}
          {filtered.map(t =>
            <TaskRow key={t.id} task={t} selected={selected===t.id}
                     onToggle={()=>toggle(t.id)} onOpen={()=>setSelected(t.id)}/>
          )}
        </div>
      </main>

      {/* DETAIL */}
      <div className="w-[400px] shrink-0">
        {sel && <TaskDetail task={sel} onClose={()=>setSelected(null)} onToggle={()=>toggle(sel.id)}/>}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
