import { useEffect, useState } from 'react'
import { Bell, Check, Palette, ShieldCheck } from 'lucide-react'
import Public, { defaultTeam } from './Public'
import Dash from './Dash'
import { Assistance, FlowShell, Login, Register } from './Flows'
import { Badge, Empty, Field, Modal, Table } from './ui'
import { day, initialNotices, sampleCases, sampleMembers, sampleTx, type Case, type Member, type T, type Tx } from './data'
import { initialHelpFaqs, initialHelpGuides, initialSupportTickets, type SupportTicket } from './helpData'
import '../../styles/village.css'

const route=()=>window.location.hash.slice(1)||'home'
function upsert<X extends {id:string}>(items:X[],item:X) {
  return items.some(x=>x.id===item.id)?items.map(x=>x.id===item.id?item:x):[item,...items]
}

export default function Village() {
  const [lang,setLang]=useState('hi'),[page,setPage]=useState(route),[members,setMembers]=useState(sampleMembers),[transactions,setTransactions]=useState(sampleTx),[cases,setCases]=useState(sampleCases),[notices,setNotices]=useState(initialNotices),[content,setContent]=useState<Record<string,string>>({}),[committee,setCommittee]=useState(defaultTeam),[memberId,setMemberId]=useState(sampleMembers[0].id),[auto,setAuto]=useState(false)
  const [helpGuides,setHelpGuides]=useState(initialHelpGuides),[helpFaqs,setHelpFaqs]=useState(initialHelpFaqs),[supportTickets,setSupportTickets]=useState(initialSupportTickets)
  const t:T=(hi,en)=>lang==='hi'?hi:en
  const toggle=()=>setLang(x=>x==='hi'?'en':'hi')
  const member=members.find(x=>x.id===memberId)||members[0]||sampleMembers[0]
  const saveMember=(m:Member)=>setMembers(prev=>upsert(prev,m))
  const saveCase=(c:Case)=>setCases(prev=>upsert(prev,c))
  const saveTx=(x:Tx)=>setTransactions(prev=>upsert(prev,x))
  function addSupportTicket(ticket:Omit<SupportTicket,'id'|'date'|'status'>):SupportTicket {
    const created:SupportTicket={...ticket,id:`TKT-${Math.floor(103+Math.random()*890)}`,date:day(),status:'Open'}
    setSupportTickets(prev=>[created,...prev])
    return created
  }
  useEffect(()=>{const handler=()=>setPage(route());window.addEventListener('hashchange',handler);return()=>window.removeEventListener('hashchange',handler)},[])
  useEffect(()=>{document.documentElement.lang=lang;document.title='Fast Relief Charitable Trust | Community Portal'},[lang])
  useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});const frame=requestAnimationFrame(()=>document.getElementById('main-content')?.focus({preventScroll:true}));return()=>cancelAnimationFrame(frame)},[page])
  const go=(next:string)=>{if(next===page)return;window.location.hash=next;setPage(next)}
  const parts=page.split('/')
  const base=parts[0], section=parts[1]||'overview'
  const publicPage=['home','about','membership','schemes','committee','contact','help','privacy','terms'].includes(base)?base:'home'
  const helpSubRoute=base==='help'?parts.slice(1).join('/'):base==='member'&&section==='help'?parts.slice(2).join('/'):''
  const flow={go,t,lang,toggle}
  function finishRegistration(values:Record<string,string>,method:string,amount:number) {
    const key=Date.now().toString(36).toUpperCase(),id=`FRCT-${key}`
    saveMember({id,name:values.name,mobile:values.mobile.replace(/^(\d{2})\d{4}/,'$1••••'),village:values.village,district:values.district,block:values.block,plan:values.plan,date:day(),expiry:values.plan==='Lifetime'?'':day(365),status:auto?'Active':'Pending',info:{...values,mobile:''}})
    saveTx({id:`TX-${key}`,member:id,purpose:'Membership',amount,date:day(),status:'Successful',method})
    setMemberId(id)
  }
  return <div className="village" lang={lang}><a className="skip-link" href="#main-content" onClick={e=>{e.preventDefault();document.getElementById('main-content')?.focus()}}>{t('मुख्य सामग्री पर जाएँ','Skip to content')}</a>
    {base==='member'||base==='admin'?<Dash key={page} section={section} helpSubRoute={helpSubRoute} admin={base==='admin'} {...flow} member={member} members={members} tx={transactions} cases={cases} notices={notices} content={content} committee={committee} auto={auto} setAuto={setAuto} saveMember={saveMember} deleteMember={id=>{setMembers(prev=>prev.filter(x=>x.id!==id));if(memberId===id)setMemberId(members.find(x=>x.id!==id)?.id||'')}} saveCase={saveCase} saveTx={saveTx} setNotices={setNotices} setContent={setContent} setCommittee={setCommittee} helpGuides={helpGuides} setHelpGuides={setHelpGuides} helpFaqs={helpFaqs} setHelpFaqs={setHelpFaqs} supportTickets={supportTickets} setSupportTickets={setSupportTickets} onAddTicket={addSupportTicket}/>
      :base==='login'?<FlowShell {...flow} pageKey="login"><Login key={page} admin={section==='admin'} go={go} t={t}/></FlowShell>
      :base==='register'?<FlowShell {...flow} pageKey="register"><Register go={go} t={t} autoApprove={auto} finish={finishRegistration} onFailed={(method,amount)=>saveTx({id:`TX-${Date.now().toString(36).toUpperCase()}`,member:'Registration demo',purpose:'Membership',amount,date:day(),status:'Failed',method})}/></FlowShell>
      :base==='apply'?<FlowShell {...flow} pageKey="apply"><Assistance key={page} id={section} go={go} t={t} member={member} save={saveCase} cases={cases}/></FlowShell>
      :base==='components'?<FlowShell {...flow} pageKey="home"><Components t={t}/></FlowShell>
      :<Public key={page} {...flow} page={publicPage} helpSubRoute={helpSubRoute} notices={notices} content={content} committee={committee} helpGuides={helpGuides} helpFaqs={helpFaqs} supportTickets={supportTickets} onAddTicket={addSupportTicket}/>}
  </div>
}
function Components({t}:{t:T}) {
  const [open,setOpen]=useState(false),[search,setSearch]=useState('')
  return <div className="surface flow-card vform">
    <div className="eyebrow"><Palette size={19}/>{t('डेवलपर हैंडऑफ़','DEVELOPER HANDOFF')}</div><h1>{t('डिज़ाइन सिस्टम और घटक','Design system & components')}</h1><p>Inter + Noto Sans Devanagari · WCAG AA · 44px targets</p>
    <div className="public-grid three">{[['Navy','#173B63'],['Forest','#1B6747'],['Saffron','#E99A35']].map(([n,c])=><div key={n} className="review-block"><div className="color-swatch" style={{background:c}}/>{n} · {c}</div>)}</div>
    <div className="flex flex-wrap gap-2"><button className="vbtn primary" onClick={()=>setOpen(true)}>{t('डायलॉग खोलें','Open dialog')}</button><button className="vbtn green" onClick={()=>setSearch('')}>{t('खोज साफ़ करें','Clear search')}</button><button className="vbtn light" disabled>{t('बंद बटन','Disabled button')}</button></div>
    <div className="flex flex-wrap gap-2">{(['Active','Pending','Failed','Documents required','Expired'] as const).map(s=><Badge key={s} status={s} t={t}/>)}</div>
    <Field label={t('तालिका खोजें','Search table')}><input value={search} onChange={e=>setSearch(e.target.value)}/></Field>
    <Table t={t} search={!!search} headers={[t('नाम','Name'),t('स्थिति','Status')]} rows={sampleMembers.filter(m=>m.name.toLowerCase().includes(search.toLowerCase())).map(m=>({key:m.id,cells:[m.name,<Badge t={t} status={m.status}/>]}))}/>
    <div className="feedback flex gap-2"><Bell size={18}/>{t('नमूना सूचना','Sample notification')}</div><Empty t={t}/>
    {open&&<Modal title={t('बदलाव की पुष्टि','Confirm changes')} t={t} close={()=>setOpen(false)}><button className="vbtn green mt-4" onClick={()=>setOpen(false)}><Check size={18}/>{t('ठीक है','Confirm')}</button></Modal>}
  </div>
}
