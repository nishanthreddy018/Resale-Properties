import Link from "next/link"; import { auth } from "@/auth"; import { prisma } from "@/lib/prisma"; import { cancelMyVisit } from "@/lib/actions"; import PropertyCard from "@/components/PropertyCard";
export default async function Dash({searchParams}:{searchParams:Promise<{tab?:string}>}){
 const s=(await auth())!, tab=(await searchParams).tab==="saved"?"saved":"visits";
 const [visits,saved]=await Promise.all([
  prisma.siteVisit.findMany({where:{userId:s.user.id},include:{property:true},orderBy:{visitDate:"desc"}}),
  prisma.savedProperty.findMany({where:{userId:s.user.id},include:{property:true}})]);
 return <main className="mx-auto max-w-5xl space-y-5 p-6"><h1 className="text-2xl font-bold">My dashboard</h1>
  <div className="flex gap-2">{([["visits",`Site visits (${visits.length})`],["saved",`Saved properties (${saved.length})`]] as const).map(([k,l])=><Link key={k} href={`/dashboard?tab=${k}`} className={`rounded-full px-4 py-1.5 text-sm ${tab===k?"bg-brand text-white":"border border-line"}`}>{l}</Link>)}</div>
  {tab==="visits"?(visits.length?visits.map(v=><div key={v.id} className="flex items-center justify-between rounded-xl border border-line bg-card p-4"><div><b>{v.property.title}</b><p className="text-sm opacity-70">{v.visitDate.toLocaleString("en-IN")} · {v.status}</p></div>
   {v.status!=="CANCELLED"&&v.status!=="COMPLETED"&&<form action={cancelMyVisit.bind(null,v.id)}><button className="text-sm text-red-500">Cancel</button></form>}</div>):<p>No visits yet. Open a property and request one.</p>)
  :(saved.length?<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{saved.map(x=><PropertyCard key={x.propertyId} p={x.property} saved loggedIn/>)}</div>:<p>Nothing saved yet. Tap the heart on any property.</p>)}</main>}
