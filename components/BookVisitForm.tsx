"use client"; import { useState } from "react"; import { useForm } from "react-hook-form"; import { zodResolver } from "@hookform/resolvers/zod"; import { z } from "zod"; import { createSiteVisit } from "@/lib/actions";
const schema=z.object({visitorName:z.string().min(2,"Enter your full name"),mobileNumber:z.string().regex(/^[+]?[0-9]{10,13}$/,"Enter a valid mobile number"),email:z.string().email("Enter a valid email"),visitDate:z.string().min(1,"Pick a date and time"),notes:z.string().max(500).optional()});
export default function BookVisitForm({propertyId}:{propertyId:string}){
 const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<z.infer<typeof schema>>({resolver:zodResolver(schema)});
 const [ref,setRef]=useState(""),[err,setErr]=useState("");
 if(ref) return <div role="status" className="rounded-2xl border border-brand bg-card p-6"><h3 className="text-xl font-bold text-brand">Visit requested</h3><p>Reference <b>{ref}</b>. We will call you to confirm the slot.</p></div>;
 return <form onSubmit={handleSubmit(async v=>{const r=await createSiteVisit({...v,propertyId});r.ok?setRef(r.ref):setErr(r.error)})} className="glass space-y-3 rounded-2xl p-6">
  <h3 className="text-xl font-bold">Book a site visit</h3>
  {([["visitorName","Full name","text"],["mobileNumber","Mobile number","tel"],["email","Email","email"],["visitDate","Preferred date & time","datetime-local"]] as const).map(([k,l,t])=>
   <label key={k} className="block text-sm">{l}<input type={t} {...register(k)} className="field mt-1"/><span className="text-red-500">{errors[k]?.message}</span></label>)}
  <label className="block text-sm">Notes (optional)<textarea {...register("notes")} className="field mt-1" rows={3}/></label>
  {err&&<p role="alert" className="text-red-500">{err}</p>}<button disabled={isSubmitting} className="btn w-full">{isSubmitting?"Sending…":"Request visit"}</button></form>}
