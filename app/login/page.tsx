"use client"; import { useState } from "react"; import { signIn } from "next-auth/react"; import { Eye, EyeOff } from "lucide-react";
export default function Login(){const [show,setShow]=useState(false),[err,setErr]=useState(""),[busy,setBusy]=useState(false);
 return <main className="grid min-h-[85vh] md:grid-cols-2"><div className="hidden bg-cover md:block" style={{backgroundImage:"url(https://picsum.photos/seed/login/1000/1200)"}}/>
  <form className="m-auto w-full max-w-sm space-y-4 p-6" onSubmit={async e=>{e.preventDefault();setBusy(true);const f=new FormData(e.currentTarget);
   const r=await signIn("credentials",{email:f.get("email"),password:f.get("password"),redirect:false}); if(r?.error){setErr("Wrong email or password, or too many attempts. Wait a minute and retry.");setBusy(false)} else location.href="/dashboard"}}>
   <h1 className="text-3xl font-extrabold">Welcome back</h1><input name="email" type="email" required placeholder="Email" className="field"/>
   <div className="relative"><input name="password" type={show?"text":"password"} required minLength={8} placeholder="Password" className="field pr-10"/>
    <button type="button" aria-label="Toggle password" onClick={()=>setShow(!show)} className="absolute right-3 top-3">{show?<EyeOff className="size-4"/>:<Eye className="size-4"/>}</button></div>
   {err&&<p role="alert" className="text-sm text-red-500">{err}</p>}<button disabled={busy} className="btn w-full">Log in</button></form></main>}
