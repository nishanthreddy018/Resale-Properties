"use client"; import { useMemo, useState } from "react"; import { useForm } from "react-hook-form"; import { zodResolver } from "@hookform/resolvers/zod"; import { z } from "zod"; import { createTicket } from "@/lib/actions";
const FAQ:[string,string,string][]=[
 ["Documentation","Which documents should I check before buying a resale home?","Ask for the sale deed and the chain of earlier deeds, latest tax receipts, society NOC, no-dues and maintenance receipts, encumbrance certificate, and the approved plan. Have a property lawyer verify them before you pay any token."],
 ["Documentation","What does RERA verification mean here?","Where a project is RERA-registered we show its ID so you can confirm it on the state RERA site. Many older resale flats are not registered; we mark those clearly and never imply a registration that is not there."],
 ["Home loans","How early should I get loan pre-approval?","Before you negotiate. A pre-approval tells you your real budget, and lenders will still run their own legal and valuation checks on the specific property."],
 ["Home loans","Will banks lend on an older resale property?","Usually yes, but lenders look at the property's age, title and valuation. Use the EMI calculator on any listing to test different down payments and tenures."],
 ["Token advance","How much token advance is normal, and is it refundable?","It is typically a small percentage of the price, but it is a matter of agreement. Put it in writing with conditions (clear title, loan approval) and refund terms before you transfer anything."],
 ["Token advance","Should I pay the token through the platform?","Pay only against a written receipt and a signed token agreement, ideally by bank transfer to the seller or a registered escrow. Never pay cash."],
 ["Site visits","How do I schedule a site visit?","Open any property and use the Book a site visit form under the details. We call to confirm the slot. Track or cancel it from your dashboard."],
 ["Site visits","Can I reschedule or cancel?","Yes. Cancel from your dashboard, then book a new slot. Please give a few hours' notice, as owners rearrange their day around visits."]];
const CATS=["Documentation","Home loans","Token advance","Site visits","Account","Other"];
const schema=z.object({name:z.string().min(2,"Enter your name"),email:z.string().email("Enter a valid email"),category:z.string().min(1),message:z.string().min(10,"Please add a few more details")});
export default function HelpDesk(){
 const [q,setQ]=useState(""),[ref,setRef]=useState(""),[err,setErr]=useState("");
 const items=useMemo(()=>FAQ.filter(f=>f.join(" ").toLowerCase().includes(q.toLowerCase())),[q]);
 const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<z.infer<typeof schema>>({resolver:zodResolver(schema),defaultValues:{category:CATS[0]}});
 return <main className="mx-auto grid max-w-6xl gap-10 p-6 lg:grid-cols-2">
  <section><h1 className="text-3xl font-extrabold">Help desk</h1>
   <input type="search" aria-label="Search FAQs" placeholder="Search: loan, token, RERA…" value={q} onChange={e=>setQ(e.target.value)} className="field my-4"/>
   <div className="space-y-2">{items.length?items.map(([c,t,a])=><details key={t} className="rounded-xl border border-line bg-card p-4"><summary className="cursor-pointer font-semibold"><span className="mr-2 text-xs text-gold">{c}</span>{t}</summary><p className="mt-2 text-sm opacity-80">{a}</p></details>):<p>No FAQ matches “{q}”. Send us a ticket instead.</p>}</div></section>
  <section>{ref?<div role="status" className="rounded-2xl border border-brand bg-card p-6"><h2 className="text-xl font-bold text-brand">Ticket received</h2><p>Your reference is <b>{ref}</b>. We reply by email.</p></div>:
   <form onSubmit={handleSubmit(async v=>{setErr("");const r=await createTicket({name:v.name,email:v.email,subject:v.category,message:v.message});r.ok?setRef(r.ref):setErr(r.error)})} className="glass space-y-3 rounded-2xl p-6" noValidate>
    <h2 className="text-xl font-bold">Raise a support ticket</h2>
    <label className="block text-sm">Name<input {...register("name")} className="field mt-1"/><span className="text-red-500">{errors.name?.message}</span></label>
    <label className="block text-sm">Email<input type="email" {...register("email")} className="field mt-1"/><span className="text-red-500">{errors.email?.message}</span></label>
    <label className="block text-sm">Category<select {...register("category")} className="field mt-1">{CATS.map(c=><option key={c}>{c}</option>)}</select></label>
    <label className="block text-sm">Message<textarea rows={5} {...register("message")} className="field mt-1"/><span className="text-red-500">{errors.message?.message}</span></label>
    {err&&<p role="alert" className="text-red-500">{err}</p>}<button disabled={isSubmitting} className="btn w-full">{isSubmitting?"Sending…":"Submit ticket"}</button></form>}</section></main>}
