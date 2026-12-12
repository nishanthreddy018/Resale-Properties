import Link from "next/link"; import type { Property } from "@prisma/client"; import { inr } from "@/lib/format"; import SaveButton from "./SaveButton";
export default function PropertyCard({p,saved,loggedIn}:{p:Property;saved:boolean;loggedIn:boolean}){return(
 <div className="group relative overflow-hidden rounded-2xl border border-line bg-card transition hover:-translate-y-1 hover:shadow-xl">
  <Link href={`/properties/${p.slug}`} className="block">
   <div className="relative aspect-[4/3] overflow-hidden"><img src={p.images[0]} alt={p.title} className="size-full object-cover transition group-hover:scale-105"/>
    {p.badge&&<span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-black">{p.badge}</span>}</div>
   <div className="space-y-1 p-4"><p className="text-xl font-bold text-brand">{inr(p.price)}</p><h3 className="font-semibold">{p.title}</h3>
    <p className="text-sm opacity-70">{p.location}</p><p className="text-sm opacity-70">{p.bedrooms} BHK · {p.areaSqFt} sq.ft · {inr(p.pricePerSqFt)}/sq.ft</p></div></Link>
  <div className="absolute right-3 top-3"><SaveButton propertyId={p.id} saved={saved} loggedIn={loggedIn}/></div></div>)}
