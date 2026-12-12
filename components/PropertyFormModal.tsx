"use client"; import { useRef, useState, useTransition } from "react"; import type { Property } from "@prisma/client"; import { createProperty, updateProperty } from "@/lib/actions";
type F={n:keyof Property;l:string;t?:string;o?:string[]};
const FIELDS:F[]=[{n:"title",l:"Title"},{n:"location",l:"Locality / landmark"},{n:"city",l:"City"},{n:"propertyType",l:"Type",o:["Apartment","Villa","Penthouse","Bungalow","Plot"]},
 {n:"price",l:"Price (₹)",t:"number"},{n:"areaSqFt",l:"Built-up area (sq.ft)",t:"number"},{n:"carpetAreaSqFt",l:"Carpet area (sq.ft)",t:"number"},{n:"bedrooms",l:"Bedrooms",t:"number"},
 {n:"bathrooms",l:"Bathrooms",t:"number"},{n:"floor",l:"Floor",t:"number"},{n:"parking",l:"Parking slots",t:"number"},{n:"propertyAge",l:"Age (years)",t:"number"},
 {n:"facing",l:"Facing",o:["North","South","East","West","North-East","North-West","South-East","South-West"]},{n:"furnishing",l:"Furnishing",o:["UNFURNISHED","SEMI_FURNISHED","FULLY_FURNISHED"]},
 {n:"status",l:"Status",o:["AVAILABLE","UNDER_OFFER","SOLD"]},{n:"badge",l:"Badge",o:["","Verified Resale","Price Drop","New Listing"]},{n:"reraId",l:"RERA ID"},{n:"floorPlan",l:"Floor plan image URL"}];
const OPTIONAL=["badge","reraId","floorPlan"];
export default function PropertyFormModal({property}:{property?:Property}){
 const ref=useRef<HTMLDialogElement>(null),[err,setErr]=useState(""),[pending,start]=useTransition(),[ppsf,setPpsf]=useState(property?.pricePerSqFt??0);
 return <>
  <button type="button" className={property?"text-sm text-brand underline":"btn"} onClick={()=>ref.current?.showModal()}>{property?"Edit":"+ Add property"}</button>
  <dialog ref={ref} aria-label={property?"Edit property":"Add property"} className="m-auto max-h-[90vh] w-[min(44rem,95vw)] overflow-y-auto rounded-2xl bg-card p-6 text-fg backdrop:bg-black/60">
   <form onChange={e=>{const f=new FormData(e.currentTarget);setPpsf(Math.round(+(f.get("price") as string)/+(f.get("areaSqFt") as string))||0)}}
    onSubmit={e=>{e.preventDefault();const form=e.currentTarget,d:Record<string,unknown>=Object.fromEntries(new FormData(form));
     d.images=String(d.images).split("\n").map(s=>s.trim()).filter(Boolean); d.features=String(d.features).split(",").map(s=>s.trim()).filter(Boolean);
     for(const k of OPTIONAL) if(!d[k]) delete d[k];
     start(async()=>{setErr("");const r=property?await updateProperty(property.id,d):await createProperty(d); if(r.ok){ref.current?.close();if(!property)form.reset()} else setErr(r.error)})}}>
    <h2 className="mb-4 text-xl font-bold">{property?"Edit property":"Add property"}</h2>
    <div className="grid gap-3 sm:grid-cols-2">{FIELDS.map(f=><label key={f.n} className="block text-sm">{f.l}
     {f.o?<select name={f.n} defaultValue={String(property?.[f.n]??f.o[0])} className="field mt-1">{f.o.map(o=><option key={o} value={o}>{o||"None"}</option>)}</select>
      :<input name={f.n} type={f.t??"text"} min={f.t?0:undefined} required={!OPTIONAL.includes(f.n)} defaultValue={String(property?.[f.n]??"")} className="field mt-1"/>}</label>)}
     <p className="text-sm sm:col-span-2">Price per sq.ft (auto): <b>{ppsf?`₹${ppsf.toLocaleString("en-IN")}`:"–"}</b></p></div>
    <label className="mt-3 block text-sm">Description<textarea name="description" required minLength={20} rows={3} defaultValue={property?.description} className="field mt-1"/></label>
    <label className="mt-3 block text-sm">Image URLs (one per line)<textarea name="images" required rows={3} defaultValue={property?.images.join("\n")} className="field mt-1"/></label>
    <label className="mt-3 block text-sm">Features (comma separated)<input name="features" defaultValue={property?.features.join(", ")} className="field mt-1"/></label>
    {err&&<p role="alert" className="mt-3 text-sm text-red-500">{err}</p>}
    <div className="mt-5 flex justify-end gap-3"><button type="button" onClick={()=>ref.current?.close()} className="rounded-lg border border-line px-4 py-2">Cancel</button><button disabled={pending} className="btn">{pending?"Saving…":"Save"}</button></div></form></dialog></>}
