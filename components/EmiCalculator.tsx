"use client"; import { useState } from "react"; import { inr } from "@/lib/format";
export default function EmiCalculator({price}:{price:number}){
 const [dp,setDp]=useState(20),[rate,setRate]=useState(8.5),[yrs,setYrs]=useState(20);
 const loan=price*(1-dp/100), r=rate/1200, n=yrs*12, g=(1+r)**n;
 const emi=r===0?loan/n:loan*r*g/(g-1), total=emi*n, interest=total-loan, pct=Math.round(loan/total*100);
 const Sl=(l:string,v:number,set:(x:number)=>void,min:number,max:number,step:number,u:string)=>
  <label className="block text-sm"><span className="flex justify-between"><span>{l}</span><b>{v}{u}</b></span>
   <input type="range" min={min} max={max} step={step} value={v} onChange={e=>set(+e.target.value)} className="w-full accent-[var(--brand)]"/></label>;
 return <section aria-label="EMI calculator" className="glass space-y-4 rounded-2xl p-5">
  <h3 className="text-lg font-bold">Home loan calculator</h3>
  {Sl("Down payment",dp,setDp,5,80,1,"%")}{Sl("Interest rate",rate,setRate,6,15,0.1,"%")}{Sl("Tenure",yrs,setYrs,1,30,1," yrs")}
  <div><p className="text-xs opacity-60">Monthly EMI</p><p className="text-3xl font-extrabold text-brand">{inr(Math.round(emi))}</p></div>
  <div className="flex h-3 overflow-hidden rounded-full" role="img" aria-label={`Principal ${pct}%, interest ${100-pct}%`}><div style={{width:`${pct}%`,background:"var(--brand)"}}/><div className="flex-1" style={{background:"var(--gold)"}}/></div>
  <dl className="grid grid-cols-2 gap-2 text-sm"><dt>Down payment</dt><dd className="text-right">{inr(Math.round(price*dp/100))}</dd><dt>Loan amount</dt><dd className="text-right">{inr(Math.round(loan))}</dd>
   <dt>Total interest</dt><dd className="text-right">{inr(Math.round(interest))}</dd><dt>Total payable</dt><dd className="text-right">{inr(Math.round(total))}</dd></dl>
  <p className="text-xs opacity-60">Indicative only. Your lender's rate and fees will differ.</p></section>}
