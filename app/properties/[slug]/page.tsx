import { notFound } from "next/navigation"; import { prisma } from "@/lib/prisma"; import { inr } from "@/lib/format"; import { savedIds } from "@/lib/saved";
import BookVisitForm from "@/components/BookVisitForm"; import EmiCalculator from "@/components/EmiCalculator"; import Gallery from "@/components/Gallery"; import SaveButton from "@/components/SaveButton";
export default async function PropertyPage({params}:{params:Promise<{slug:string}>}){
 const p=await prisma.property.findUnique({where:{slug:(await params).slug}}); if(!p) notFound();
 const {loggedIn,ids}=await savedIds();
 const specs:[string,string|number][]=[["Price / sq.ft",inr(p.pricePerSqFt)],["Carpet area",`${p.carpetAreaSqFt} sq.ft`],["Built-up area",`${p.areaSqFt} sq.ft`],["Age",`${p.propertyAge} yrs`],["Floor",p.floor||"Ground"],["Facing",p.facing],["Parking",p.parking],["Furnishing",p.furnishing.replace("_"," ").toLowerCase()],["RERA",p.reraId?`${p.reraId} ✓`:"Not listed"]];
 return <main className="mx-auto max-w-6xl space-y-8 p-6">
  <Gallery images={p.images} floorPlan={p.floorPlan} title={p.title}/>
  <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
   <div className="space-y-8">
    <div className="flex items-start justify-between gap-4"><div><h1 className="text-3xl font-extrabold">{p.title}</h1><p className="opacity-70">{p.location}</p><p className="mt-2 text-3xl font-bold text-brand">{inr(p.price)}</p></div><SaveButton propertyId={p.id} saved={ids.has(p.id)} loggedIn={loggedIn}/></div>
    <dl className="grid grid-cols-2 gap-3 md:grid-cols-3">{specs.map(([k,v])=><div key={k} className="rounded-xl border border-line bg-card p-3"><dt className="text-xs opacity-60">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
    <p className="max-w-prose">{p.description}</p>
    <ul className="flex flex-wrap gap-2">{p.features.map(f=><li key={f} className="rounded-full border border-gold px-3 py-1 text-sm">{f}</li>)}</ul>
    <BookVisitForm propertyId={p.id}/></div>
   <aside className="lg:sticky lg:top-20 lg:self-start"><EmiCalculator price={p.price}/></aside></div></main>}
