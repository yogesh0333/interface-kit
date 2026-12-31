import { createRoot } from 'react-dom/client'
import { useState, useEffect } from 'react'
import './studio.css'
type Item={id:number;name:string;team:string;status:'Draft'|'In review'|'Approved';priority:'High'|'Medium'|'Low'}
const sample:Item[]=[
 {id:1,name:'Checkout flow',team:'Commerce',status:'In review',priority:'High'},
 {id:2,name:'Account settings',team:'Identity',status:'Approved',priority:'Medium'},
 {id:3,name:'Search filters',team:'Discovery',status:'Draft',priority:'Low'},
 {id:4,name:'Booking summary',team:'Travel',status:'In review',priority:'High'},
 {id:5,name:'Notification center',team:'Platform',status:'Approved',priority:'Medium'}
]
function App(){
 const [page,setPage]=useState<'Workspace'|'Components'|'Tokens'>('Workspace')
 const [items,setItems]=useState<Item[]>(()=>{try{return JSON.parse(localStorage.getItem('kit-items')||'null')||sample}catch{return sample}})
 const [search,setSearch]=useState('')
 const [filter,setFilter]=useState('All')
 const [modal,setModal]=useState(false)
 const [name,setName]=useState('')
 const [team,setTeam]=useState('Commerce')
 const [priority,setPriority]=useState<Item['priority']>('Medium')
 const [message,setMessage]=useState('')
 const [accent,setAccent]=useState('#6558d3')
 const [density,setDensity]=useState('Comfortable')
 const [variant,setVariant]=useState('Primary')
 const [email,setEmail]=useState('')
 const [error,setError]=useState('')
 useEffect(()=>{try{localStorage.setItem('kit-items',JSON.stringify(items))}catch{}},[items])
 useEffect(()=>{if(!modal)return;const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setModal(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[modal])
 function add(e:React.FormEvent){e.preventDefault();if(!name.trim())return;setItems(old=>[{id:Date.now(),name:name.trim(),team,status:'Draft',priority},...old]);setName('');setModal(false);setMessage('Review item created.')}
 function advance(id:number){setItems(old=>old.map(i=>i.id!==id?i:{...i,status:i.status==='Draft'?'In review':'Approved'}));setMessage('Review status updated.')}
 const visible=items.filter(i=>(filter==='All'||i.status===filter)&&(`${i.name} ${i.team}`.toLowerCase().includes(search.toLowerCase())))
 return <div className="layout" style={{'--accent':accent} as React.CSSProperties}>
 <aside><div className="brand"><b>◈</b><div>Interface Kit<small>Design operations</small></div></div>
 <nav aria-label="Playground navigation">{(['Workspace','Components','Tokens'] as const).map((p,i)=><button key={p} aria-current={page===p?'page':undefined} className={page===p?'active':''} onClick={()=>{setPage(p);setMessage('')}}>{['▦','◫','◉'][i]} &nbsp; {p}</button>)}</nav><small className="asidefoot">Interactive design system<br/>React · TypeScript</small></aside>
 <main><div className="top"><span>Design system / {page}</span><span className="tag">Demo workspace</span></div>
 <header><p className="eyebrow">INTERFACE KIT / PLAYGROUND</p><h1>{page==='Workspace'?'Design review workspace':page==='Components'?'Component explorer':'Design tokens'}</h1>
 <p>{page==='Workspace'?'Manage design reviews from draft to approval.':page==='Components'?'Explore control states and interactive form validation.':'Adjust shared theme values and preview their effect.'}</p></header>
 <p role="status" className="status">{message}</p>
 {page==='Workspace'&&<>
 <div className="stats">{(['Draft','In review','Approved'] as const).map(s=><article key={s}><small>{s}</small><strong>{items.filter(i=>i.status===s).length}</strong><span>Review items</span></article>)}</div>
 <section className="panel"><div className="row"><div><p className="eyebrow">REVIEW QUEUE</p><h2>Work items</h2></div><button className="primary" onClick={()=>setModal(true)}>+ New review</button></div>
 <div className="toolbar"><label>Search <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Name or team"/></label><label>Status <select value={filter} onChange={e=>setFilter(e.target.value)}>{['All','Draft','In review','Approved'].map(s=><option key={s}>{s}</option>)}</select></label></div>
 <div className="scroll"><table><thead><tr><th>Item</th><th>Team</th><th>Priority</th><th>Status</th><th>Action</th></tr></thead><tbody>{visible.map(i=><tr key={i.id}><td><b>{i.name}</b></td><td>{i.team}</td><td>{i.priority}</td><td><span className="badge">{i.status}</span></td><td>{i.status!=='Approved'?<button onClick={()=>advance(i.id)}>{i.status==='Draft'?'Submit':'Approve'}</button>:'Complete'}</td></tr>)}</tbody></table></div>
 {!visible.length&&<p>No matching work items.</p>}</section>
 <button onClick={()=>{setItems(sample);setMessage('Sample workspace restored.')}}>Reset sample data</button>
 </>}
 {page==='Components'&&<>
 <section className="panel"><p className="eyebrow">BUTTON</p><h2>Variants and states</h2><label>Variant <select value={variant} onChange={e=>setVariant(e.target.value)}>{['Primary','Secondary','Danger'].map(v=><option key={v}>{v}</option>)}</select></label>
 <div className="preview"><button className={variant.toLowerCase()} onClick={()=>setMessage(variant+' action triggered')}>Preview action</button> <button disabled>Disabled</button></div></section>
 <section className="panel"><p className="eyebrow">FORM FIELD</p><h2>Validation preview</h2><form onSubmit={e=>{e.preventDefault();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setError('Enter a valid email address.');return}setError('');setMessage('Email accepted.')}} noValidate>
 <label htmlFor="email">Email address</label><input id="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} aria-invalid={!!error} aria-describedby="email-help"/><small id="email-help">{error||'Use a work email address.'}</small><button className="primary">Validate field</button></form></section>
 </>}
 {page==='Tokens'&&<section className="panel"><p className="eyebrow">THEME EDITOR</p><h2>Token preview</h2><div className="toolbar"><label>Accent color <input type="color" value={accent} onChange={e=>setAccent(e.target.value)}/></label><label>Density <select value={density} onChange={e=>setDensity(e.target.value)}><option>Comfortable</option><option>Compact</option></select></label></div>
 <div className="preview" style={{padding:density==='Compact'?12:28}}><div className="swatches">{[accent,'#17263b','#f1f4fa','#ffffff'].map(c=><div key={c}><i style={{background:c}}/>{c}</div>)}</div><button className="primary" onClick={()=>setMessage('Theme preview applied.')}>Theme action</button></div>
 <button onClick={()=>{setAccent('#6558d3');setDensity('Comfortable')}}>Reset tokens</button></section>}
 <footer>Sample data · Local browser state · Keyboard accessible controls</footer>
 </main>
 {modal&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(false)}}><section className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><div className="row"><h2 id="dialog-title">New review</h2><button aria-label="Close dialog" onClick={()=>setModal(false)}>×</button></div>
 <form onSubmit={add}><label>Item name <input autoFocus required value={name} onChange={e=>setName(e.target.value)}/></label><label>Team <select value={team} onChange={e=>setTeam(e.target.value)}>{['Commerce','Identity','Discovery','Travel','Platform'].map(t=><option key={t}>{t}</option>)}</select></label><label>Priority <select value={priority} onChange={e=>setPriority(e.target.value as Item['priority'])}>{['High','Medium','Low'].map(p=><option key={p}>{p}</option>)}</select></label>
 <div className="row"><button type="button" onClick={()=>setModal(false)}>Cancel</button><button className="primary">Create review</button></div></form></section></div>}
 </div>
}
createRoot(document.getElementById('root')!).render(<App/>)
