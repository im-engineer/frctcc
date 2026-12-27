import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowRight, FileSearch, HandHeart, Image, X } from 'lucide-react'
import { statuses, type Status, type T, type Go } from './data'

export function Brand({go,t}:{go:Go;t:T}) {
  return <a className="brand" href="#home" onClick={e=>{e.preventDefault();go('home')}}><span className="brand-mark"><HandHeart size={24}/></span><span><strong>{t('फास्ट रिलीफ चैरिटेबल ट्रस्ट','Fast Relief Charitable Trust')}</strong><small>{t('FAST RELIEF CHARITABLE TRUST','COMMUNITY MEMBERSHIP PORTAL')}</small></span></a>
}
export function LinkButton({go,to,children,kind='primary',arrow=false}:{go:Go;to:string;children:ReactNode;kind?:string;arrow?:boolean}) {
  return <a href={`#${to}`} className={`vbtn ${kind}`} onClick={e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();go(to)}}}>{children}{arrow&&<ArrowRight size={17}/>}</a>
}
export function Photo({src,alt,className=''}:{src:string;alt:string;className?:string}) {
  const [failed,setFailed]=useState(false)
  return failed?<div className={`photo-fallback ${className}`} role="img" aria-label={alt}><Image size={35}/></div>:<img src={src} alt={alt} className={className} onError={()=>setFailed(true)}/>
}
export function Heading({eyebrow,title,description}:{eyebrow?:string;title:string;description?:string}) {
  return <div className="section-head">{eyebrow&&<div className="eyebrow">{eyebrow}</div>}<h2>{title}</h2>{description&&<p>{description}</p>}</div>
}
export function Badge({status,t}:{status:Status;t:T}) {
  return <span className={`pill ${['Active','Approved','Successful','Payment released'].includes(status)?'good':['Rejected','Failed','Expired','Suspended'].includes(status)?'bad':'wait'}`}>{t(statuses[status],status)}</span>
}
export function Empty({t,search=false}:{t:T;search?:boolean}) {
  return <div className="empty"><FileSearch size={32}/><strong>{search?t('कोई नतीजा नहीं मिला','No results found'):t('अभी कोई रिकॉर्ड नहीं है','No records yet')}</strong><p>{search?t('दूसरे शब्द या फ़िल्टर आज़माएँ।','Try a different search or filter.'):t('नया रिकॉर्ड यहाँ दिखेगा।','New records will appear here.')}</p></div>
}
export function Modal({title,children,close,t}:{title:string;children:ReactNode;close:()=>void;t:T}) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{ref.current?.showModal()},[])
  return <dialog ref={ref} className="vmodal" aria-labelledby="modal-title" onCancel={e=>{e.preventDefault();close()}}><div className="flex items-start justify-between gap-4"><h2 id="modal-title">{title}</h2><button type="button" className="vbtn light square" aria-label={t('बंद करें','Close')} onClick={close}><X size={20}/></button></div>{children}</dialog>
}
export function download(name:string,body:string,type='text/plain') {
  const url=URL.createObjectURL(new Blob([body],{type}))
  const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
export function csv(name:string,rows:(string|number)[][]) {
  download(`${name}.csv`,'\uFEFF'+rows.map(row=>row.map(cell=>`"${String(cell).replace(/^[=+\-@\t\r]/,"'$&").replace(/"/g,'""')}"`).join(',')).join('\n'),'text/csv;charset=utf-8')
}
export function Field({label,children}:{label:string;children:ReactNode}) {
  return <label className="vfield"><span>{label}</span>{children}</label>
}
export function Table({headers,rows,t,search=false}:{headers:string[];rows:{key:string;cells:ReactNode[]}[];t:T;search?:boolean}) {
  const [page,setPage]=useState(0)
  const current=Math.min(page,Math.max(0,Math.ceil(rows.length/6)-1))
  return rows.length?<><div className="responsive-table"><table><thead><tr>{headers.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{rows.slice(current*6,current*6+6).map(row=><tr key={row.key}>{row.cells.map((c,i)=><td key={i} data-label={headers[i]}>{c}</td>)}</tr>)}</tbody></table></div>{rows.length>6&&<div className="flex flex-wrap items-center justify-end gap-3 pt-3"><button className="vbtn light" disabled={current===0} onClick={()=>setPage(current-1)}>{t('पिछला','Previous')}</button><span>{current+1} / {Math.ceil(rows.length/6)}</span><button className="vbtn light" disabled={(current+1)*6>=rows.length} onClick={()=>setPage(current+1)}>{t('अगला','Next')}</button></div>}</>:<Empty t={t} search={search}/>
}
