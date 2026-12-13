import { prisma } from "@/lib/prisma"; import PropertyCard from "@/components/PropertyCard"; import { savedIds } from "@/lib/saved";
export default async function Home({searchParams}:{searchParams:Promise<{city?:string;type?:string;bhk?:string;max?:string}>}){
 const q=await searchParams; const {loggedIn,ids}=await savedIds();
 const props=await prisma.property.findMany({where:{status:"AVAILABLE",...(q.city&&{city:{contains:q.city,mode:"insensitive"}}),...(q.type&&{propertyType:q.type}),...(q.bhk&&{bedrooms:+q.bhk}),...(q.max&&{price:{lte:+q.max}})},orderBy:{createdAt:"desc"}});
 return <main>
  <section className="relative grid min-h-[70vh] place-items-end bg-cover bg-center p-6 md:p-16" style={{backgroundImage:"linear-gradient(to top,rgba(0,0,0,.75),rgba(0,0,0,.15)),url(https://picsum.photos/seed/hero/2000/1200)"}}>
   <div className="w-full max-w-5xl space-y-6"><h1 className="max-w-2xl text-4xl font-extrabold text-white md:text-6xl">Homes with a past, papers in order.</h1>
    <form className="glass grid gap-3 rounded-2xl p-4 md:grid-cols-5"><input name="city" placeholder="City or locality" className="field"/>
     <select name="type" className="field"><option value="">Any type</option>{["Apartment","Villa","Penthouse","Bungalow"].map(t=><option key={t}>{t}</option>)}</select>
     <select name="bhk" className="field"><option value="">Any BHK</option>{[1,2,3,4,5].map(n=><option key={n} value={n}>{n} BHK</option>)}</select>
     <select name="max" className="field"><option value="">Any budget</option>{[1e7,2.5e7,5e7,1e8].map(n=><option key={n} value={n}>Up to ₹{n/1e7} Cr</option>)}</select>
     <button className="btn">Search</button></form></div></section>
  <section className="mx-auto max-w-6xl p-6"><h2 className="mb-5 text-2xl font-bold">Available resale properties</h2>
   {props.length?<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{props.map(p=><PropertyCard key={p.id} p={p} loggedIn={loggedIn} saved={ids.has(p.id)}/>)}</div>:<p>No matches. Widen your filters or clear the city.</p>}</section></main>}
