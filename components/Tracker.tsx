"use client"; import { useEffect } from "react"; import { usePathname } from "next/navigation";
export default function Tracker(){const p=usePathname();
 useEffect(()=>{ if(!p.startsWith("/admin")) fetch("/api/track",{method:"POST",body:JSON.stringify({path:p}),keepalive:true}).catch(()=>{}) },[p]); return null}
