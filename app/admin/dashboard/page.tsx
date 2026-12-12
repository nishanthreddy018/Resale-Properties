import Link from "next/link"; import { redirect } from "next/navigation"; import { auth } from "@/auth"; import { prisma } from "@/lib/prisma";
import { setVisitStatus, toggleTicket } from "@/lib/actions"; import { inr } from "@/lib/format";
import PropertyFormModal from "@/components/PropertyFormModal"; import DeleteButton from "@/components/DeleteButton"; import LeadsExport from "@/components/LeadsExport"; import TrendChart from "@/components/TrendChart";
const STATUSES=["PENDING","CONFIRMED","COMPLETED","CANCELLED"] as const;
const TABS=[["leads","Site visit leads"],["properties","Properties"],["tickets","Help desk tickets"]] as const;
export default async function Admin({searchParams}:{searchParams:Promise<{tab?:string;status?:string}>}){
 const s=await auth(); if(s?.user.role!=="ADMIN") redirect("/login"); // second check beyond middleware
 const q=await searchParams, tab=TABS.find(t=>t[0]===q.tab)?.[0]??"leads", st=STATUSES.find(x=>x===q.status);
 const start=new Date(); start.setUTCHours(0,0,0,0); start.setUTCDate(start.getUTCDate()-6);
 const [total,logs,props,users,pending,leads,list,tickets]=await Promise.all([
  prisma.visitorLog.findMany({distinct:["sessionHash"],select:{id:true}}).then(r=>r.length),
  prisma.visitorLog.findMany({where:{visitedAt:{gte:start}},select:{sessionHash:true,visitedAt:true}}),
  prisma.property.count({where:{status:"AVAILABLE"}}),prisma.user.count(),prisma.siteVisit.count({where:{status:"PENDING"}}),
  prisma.siteVisit.findMany({where:st?{status:st}:{},include:{property:true},orderBy:{createdAt:"desc"},take:500}),
  prisma.property.findMany({orderBy:{createdAt:"desc"}}),prisma.supportTicket.findMany({orderBy:{createdAt:"desc"},take:200})]);
 const trend=Array.from({length:7},(_,i)=>{const d=new Date(start.getTime()+i*864e5),k=d.toISOString().slice(0,10);
  return {label:d.toLocaleDateString("en-IN",{weekday:"short",timeZone:"UTC"}),value:new Set(logs.filter(l=>l.visitedAt.toISOString().slice(0,10)===k).map(l=>l.sessionHash)).size}});
 const weekly=new Set(logs.map(l=>l.sessionHash)).size;
 const cards:[string,number][]=[["Unique visitors",total],["Visitors (7 days)",weekly],["Active properties",props],["Registered users",users],["Pending visits",pending]];
 const rows=leads.map(v=>({name:v.visitorName,mobile:v.mobileNumber,email:v.email,property:v.property.title,date:v.visitDate.toISOString().slice(0,16).replace("T"," "),status:v.status}));
 const chip=(on:boolean)=>`rounded-full px-4 py-1.5 text-sm ${on?"bg-brand text-white":"border border-line"}`;
 return <main className="mx-auto max-w-6xl space-y-8 p-6"><h1 className="text-3xl font-extrabold">Admin</h1>
  <div className="grid grid-cols-2 gap-3 md:grid-cols-5">{cards.map(([k,v])=><div key={k} className="rounded-xl border border-line bg-card p-4"><p className="text-3xl font-bold text-brand">{v}</p><p className="text-xs opacity-70">{k}</p></div>)}</div>
  <section><h2 className="mb-2 text-xl font-bold">Unique visitors, last 7 days</h2><TrendChart data={trend}/></section>
  <nav className="flex flex-wrap gap-2" aria-label="Admin sections">{TABS.map(([k,l])=><Link key={k} href={`/admin/dashboard?tab=${k}`} className={chip(tab===k)}>{l}{k==="tickets"?` (${tickets.filter(t=>t.status==="OPEN").length} open)`:""}</Link>)}</nav>
  {tab==="leads"&&<section><div className="mb-3 flex flex-wrap items-center justify-between gap-2"><div className="flex flex-wrap gap-2"><Link href="/admin/dashboard?tab=leads" className={chip(!st)}>All</Link>
    {STATUSES.map(x=><Link key={x} href={`/admin/dashboard?tab=leads&status=${x}`} className={chip(st===x)}>{x}</Link>)}</div><LeadsExport rows={rows}/></div>
   <div className="overflow-x-auto"><table className="w-full min-w-[800px] text-left text-sm"><thead><tr>{["Visitor","Mobile","Email","Property","Date","Status"].map(h=><th key={h} className="p-2">{h}</th>)}</tr></thead><tbody>
    {leads.map(v=><tr key={v.id} className="border-t border-line"><td className="p-2">{v.visitorName}</td>
     <td className="p-2"><a className="text-brand underline" href={`tel:${v.mobileNumber}`}>{v.mobileNumber}</a> · <a className="text-brand underline" href={`https://wa.me/${v.mobileNumber.replace(/\D/g,"")}`}>WhatsApp</a></td>
     <td className="p-2">{v.email}</td><td className="p-2">{v.property.title}</td><td className="p-2">{v.visitDate.toLocaleString("en-IN")}</td>
     <td className="p-2"><div className="flex flex-wrap gap-1">{STATUSES.map(x=><form key={x} action={setVisitStatus.bind(null,v.id,x)}><button className={`rounded px-2 py-0.5 text-xs ${v.status===x?"bg-brand text-white":"border border-line"}`}>{x}</button></form>)}</div></td></tr>)}</tbody></table>
    {!leads.length&&<p className="p-4">No leads match this filter.</p>}</div></section>}
  {tab==="properties"&&<section><div className="mb-3 flex items-center justify-between"><h2 className="text-xl font-bold">Properties ({list.length})</h2><PropertyFormModal/></div>
   {list.map(p=><div key={p.id} className="flex flex-wrap items-center justify-between gap-2 border-t border-line py-2"><span>{p.title} · {inr(p.price)} · {p.status}</span><span className="flex gap-4"><PropertyFormModal property={p}/><DeleteButton id={p.id} title={p.title}/></span></div>)}</section>}
  {tab==="tickets"&&<section className="space-y-2"><h2 className="text-xl font-bold">Help desk tickets</h2>
   {tickets.length?tickets.map(t=><div key={t.id} className="flex items-start justify-between gap-3 rounded-xl border border-line bg-card p-4"><div className="min-w-0"><p className="text-xs opacity-60">RP-{t.id.slice(-6).toUpperCase()} · {t.createdAt.toLocaleDateString("en-IN")} · {t.name} · <a href={`mailto:${t.email}`} className="underline">{t.email}</a></p>
    <p className="font-semibold">{t.subject}</p><p className="whitespace-pre-wrap text-sm opacity-80">{t.message}</p></div>
    <form action={toggleTicket.bind(null,t.id)}><button className={`shrink-0 rounded-full px-3 py-1 text-xs ${t.status==="OPEN"?"bg-gold text-black":"bg-brand text-white"}`}>{t.status==="OPEN"?"Open · mark resolved":"Resolved · reopen"}</button></form></div>):<p>No tickets yet.</p>}</section>}</main>}
