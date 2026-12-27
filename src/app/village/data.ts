import { HeartHandshake, HeartPulse, GraduationCap, HandCoins, Flower2 } from 'lucide-react'

export type T = (hi: string, en: string) => string
export type Go = (page: string) => void
export const money = (n: number) => `₹${n.toLocaleString('en-IN')}`
export function day(offset = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
export const dateLabel = (date: string, lang: string) => date ? new Date(`${date}T00:00:00`).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {day:'numeric', month:'short', year:'numeric'}) : '—'
export const schemes: {id:string; hi:string; en:string; icon:typeof HeartHandshake; max:number; desc:[string,string]; docs:[string,string]}[] = [
  {id:'marriage', hi:'विवाह सहायता', en:'Marriage assistance', icon:HeartHandshake, max:25000, desc:['ज़रूरतमंद परिवारों को विवाह खर्च में मदद।','Help with wedding expenses for families in need.'], docs:['विवाह का प्रमाण, आय प्रमाण पत्र','Wedding proof, income certificate']},
  {id:'medical', hi:'चिकित्सा सहायता', en:'Medical assistance', icon:HeartPulse, max:30000, desc:['इलाज और अस्पताल के खर्च में सहयोग।','Support for treatment and hospital costs.'], docs:['मेडिकल रिपोर्ट, अस्पताल का अनुमान','Medical report, hospital estimate']},
  {id:'education', hi:'शिक्षा सहायता', en:'Education assistance', icon:GraduationCap, max:15000, desc:['पढ़ाई जारी रखने के लिए आर्थिक मदद।','Financial help to stay in education.'], docs:['स्कूल प्रमाण पत्र, फीस रसीद','School certificate, fee receipt']},
  {id:'death', hi:'मृत्यु सहायता', en:'Bereavement assistance', icon:Flower2, max:25000, desc:['परिवार में मृत्यु के बाद ज़रूरी सहयोग।','Support for families after a bereavement.'], docs:['मृत्यु प्रमाण पत्र, संबंध का प्रमाण','Death certificate, proof of relationship']},
  {id:'financial', hi:'आर्थिक सहायता', en:'Financial assistance', icon:HandCoins, max:20000, desc:['मुश्किल समय में ज़रूरी खर्चों के लिए मदद।','Help with essential costs during difficult times.'], docs:['आय प्रमाण पत्र, खर्च का विवरण','Income certificate, expense details']},
]
export const statuses = {Active:'सक्रिय', Pending:'मंज़ूरी बाकी', Expired:'समय समाप्त', Suspended:'निलंबित', Rejected:'अस्वीकृत', Submitted:'जमा हुआ', 'Under review':'जाँच जारी', 'Documents required':'दस्तावेज़ चाहिए', Approved:'मंज़ूर', 'Payment released':'भुगतान जारी', Successful:'सफल', Failed:'असफल', Refunded:'वापस किया', Draft:'मसौदा', 'Not sent':'नहीं भेजा'} as const
export type Status = keyof typeof statuses
export type Member = {id:string; name:string; village:string; district:string; block:string; mobile:string; plan:string; date:string; expiry:string; status:Status; info?:Record<string,string>}
export type Tx = {id:string; member:string; purpose:string; amount:number; date:string; status:Status; method:string}
export type Case = {id:string; member:string; scheme:string; amount:number; date:string; status:Status; description:string; docs:string; reviewer?:string; notes?:string; history: {status:Status; date:string}[]}
export const sampleMembers: Member[] = [
  {id:'FRCT-1042', name:'Anjali Verma', village:'रामपुर / Rampur', district:'Prayagraj', block:'Soraon', mobile:'98••••0142', plan:'Annual', date:day(-146), expiry:day(219), status:'Active'},
  {id:'FRCT-1043', name:'Ravi Kumar', village:'हरिहरपुर / Hariharpur', district:'Pratapgarh', block:'Kunda', mobile:'97••••0143', plan:'Annual', date:day(-14), expiry:day(351), status:'Pending'},
  {id:'FRCT-1044', name:'Sunita Devi', village:'बसंतपुर / Basantpur', district:'Prayagraj', block:'Soraon', mobile:'96••••0144', plan:'Lifetime', date:day(-55), expiry:'', status:'Active'},
  {id:'FRCT-1045', name:'Imran Ali', village:'सुल्तानपुर / Sultanpur', district:'Pratapgarh', block:'Kunda', mobile:'95••••0145', plan:'Annual', date:day(-390), expiry:day(-25), status:'Expired'},
  {id:'FRCT-1046', name:'Meera Singh', village:'रामपुर / Rampur', district:'Prayagraj', block:'Soraon', mobile:'94••••0146', plan:'Annual', date:day(-4), expiry:day(361), status:'Pending'},
]
export const sampleTx: Tx[] = [
  {id:'TX-26081', member:'FRCT-1042', purpose:'Membership', amount:350, date:day(-146), status:'Successful', method:'UPI'},
  {id:'TX-26082', member:'FRCT-1042', purpose:'Donation', amount:1200, date:day(-9), status:'Successful', method:'UPI'},
  {id:'TX-26083', member:'FRCT-1044', purpose:'Membership', amount:3100, date:day(-55), status:'Successful', method:'Debit card'},
  {id:'TX-26084', member:'FRCT-1043', purpose:'Membership', amount:350, date:day(-14), status:'Pending', method:'UPI'},
]
export const sampleCases: Case[] = [
  {id:'SA-081', member:'FRCT-1042', scheme:'education', amount:8000, date:day(-12), status:'Under review', description:'School fees for the next term.', docs:'school-fee-demo.pdf', history:[{status:'Submitted',date:day(-12)},{status:'Under review',date:day(-7)}]},
  {id:'SA-082', member:'FRCT-1044', scheme:'medical', amount:12000, date:day(-33), status:'Payment released', description:'Support with hospital expenses.', docs:'medical-demo.pdf', history:[{status:'Submitted',date:day(-33)},{status:'Approved',date:day(-26)},{status:'Payment released',date:day(-20)}]},
]
export const initialNotices = [
  {title:'ग्राम सदस्यता शिविर / Village membership camp', text:'सदस्यता के बारे में जानें और आवेदन में मदद पाएं। / Learn about membership and get help applying.', date:day(12)},
  {title:'शिक्षा सहायता आवेदन / Education assistance', text:'शिक्षा सहायता के आवेदन अब खुले हैं। / Education assistance applications are now open.', date:day(-4)},
  {title:'वार्षिक ग्राम बैठक / Annual village meeting', text:'समिति के साथ अपने सुझाव साझा करें। / Share your suggestions with the committee.', date:day(26)},
]
export const publicNav = [
  ['home','होम','Home'], ['about','हमारे बारे में','About us'], ['membership','सदस्यता','Membership'], ['schemes','सहायता योजनाएँ','Assistance schemes'], ['committee','समिति','Committee'], ['contact','संपर्क','Contact'], ['help','सहायता केंद्र','Help Center'],
] as const
export const memberNav = [
  ['overview','डैशबोर्ड','Overview'],['profile','मेरी प्रोफ़ाइल','My profile'],['membership','मेरी सदस्यता','My membership'],['payments','भुगतान का रिकॉर्ड','Payment history'],['donations','दान','Donations'],['applications','सहायता आवेदन','Assistance applications'],['renewal','सदस्यता नवीनीकरण','Membership renewal'],['notifications','सूचनाएँ','Notifications'],['support','मदद और सहयोग','Help & support'],['help','सहायता केंद्र एवं गाइड','Help Center & Guide'],
] as const
export const adminNav = [
  ['overview','डैशबोर्ड','Dashboard'],['members','सदस्य','Members'],['approvals','सदस्यता मंज़ूरी','Membership approvals'],['plans','सदस्यता योजनाएँ','Membership plans'],['payments','भुगतान','Payments'],['donations','दान','Donations'],['applications','सहायता आवेदन','Assistance applications'],['committee','समिति प्रबंधन','Committee management'],['villages','गाँव प्रबंधन','Village management'],['districts','ज़िला प्रबंधन','District management'],['notices','सूचना और घोषणाएँ','Notices & announcements'],['notifications','नोटिफ़िकेशन','Notifications'],['reports','रिपोर्ट','Reports & analytics'],['content','वेबसाइट सामग्री','Website content'],['roles','एडमिन और भूमिकाएँ','Admin users & roles'],['settings','सेटिंग्स','Settings'],['help','एडमिन सहायता गाइड','Admin Help & Docs'],['help-manage','सहायता केंद्र प्रबंधन','Help Center CMS'],
] as const
export const planLabel = (plan:string,t:T) => plan === 'Lifetime' ? t('आजीवन','Lifetime') : t('वार्षिक','Annual')
export const txLabel = (purpose:string,t:T) => ({Membership:t('सदस्यता','Membership'),Donation:t('दान','Donation'),Renewal:t('नवीनीकरण','Renewal')}[purpose] ?? purpose)
