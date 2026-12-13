"use client"; import { useEffect, useState } from "react"; import { ChevronLeft, ChevronRight, X } from "lucide-react";
export default function Gallery({images,floorPlan,title}:{images:string[];floorPlan?:string|null;title:string}){
 const [tab,setTab]=useState<"photos"|"plan">("photos"),[i,setI]=useState<number|null>(null);
 const items=tab==="photos"?images:floorPlan?[floorPlan]:[];
 useEffect(()=>{ if(i===null) return; const len=items.length;
  const k=(e:KeyboardEvent)=>{ if(e.key==="Escape")setI(null); if(e.key==="ArrowRight")setI(c=>c===null?c:(c+1)%len); if(e.key==="ArrowLeft")setI(c=>c===null?c:(c-1+len)%len) };
  window.addEventListener("keydown",k); document.body.style.overflow="hidden"; return()=>{window.removeEventListener("keydown",k);document.body.style.overflow=""} },[i,items.length]);
 const go=(d:number)=>setI(c=>c===null?c:(c+d+items.length)%items.length);
 return <div>
  <div role="tablist" className="mb-3 flex gap-2">{(["photos","plan"] as const).map(t=><button key={t} role="tab" aria-selected={tab===t} onClick={()=>setTab(t)} className={`rounded-full px-4 py-1.5 text-sm ${tab===t?"bg-brand text-white":"border border-line"}`}>{t==="photos"?`Photos (${images.length})`:"Floor plan"}</button>)}</div>
  {items.length?<div className="grid grid-cols-2 gap-2 md:grid-cols-3">{items.map((s,n)=><button key={s} onClick={()=>setI(n)} aria-label={`Open image ${n+1}`} className={`overflow-hidden rounded-xl ${n===0&&tab==="photos"?"col-span-2 row-span-2":""}`}><img src={s} alt={`${title} ${tab==="plan"?"floor plan":`photo ${n+1}`}`} className="size-full object-cover"/></button>)}</div>
   :<p className="rounded-xl border border-line p-6 text-sm opacity-70">No floor plan has been uploaded for this property yet.</p>}
  {i!==null&&<div role="dialog" aria-modal="true" aria-label="Image viewer" className="fixed inset-0 z-[100] flex flex-col bg-black/95 p-4 text-white">
   <div className="flex justify-between"><span className="text-sm">{i+1} / {items.length}</span><button aria-label="Close" onClick={()=>setI(null)}><X/></button></div>
   <div className="relative flex min-h-0 flex-1 items-center justify-center"><img src={items[i]} alt={title} className="max-h-full max-w-full object-contain"/>
    {items.length>1&&<><button aria-label="Previous" onClick={()=>go(-1)} className="absolute left-0 rounded-full bg-white/15 p-2"><ChevronLeft/></button><button aria-label="Next" onClick={()=>go(1)} className="absolute right-0 rounded-full bg-white/15 p-2"><ChevronRight/></button></>}</div>
   {items.length>1&&<div className="flex justify-center gap-2 overflow-x-auto pt-3">{items.map((s,n)=><button key={s} aria-label={`Image ${n+1}`} onClick={()=>setI(n)} className={`h-14 w-20 shrink-0 overflow-hidden rounded ${n===i?"ring-2 ring-[var(--gold)]":"opacity-60"}`}><img src={s} alt="" className="size-full object-cover"/></button>)}</div>}</div>}</div>}
