"use client"; import { useState } from "react"; import Link from "next/link"; import { useForm } from "react-hook-form"; import { zodResolver } from "@hookform/resolvers/zod"; import { z } from "zod";
import { signIn } from "next-auth/react"; import { Eye, EyeOff } from "lucide-react"; import { signup } from "@/lib/actions";
const schema=z.object({name:z.string().min(2,"Enter your name"),email:z.string().email("Enter a valid email"),phone:z.string().regex(/^[+]?[0-9]{10,13}$/,"Enter a valid mobile number").or(z.literal("")),password:z.string().min(8,"Use at least 8 characters")});
type V=z.infer<typeof schema>;
export default function Signup(){
 const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<V>({resolver:zodResolver(schema)});
 const [show,setShow]=useState(false),[err,setErr]=useState(""),[done,setDone]=useState(false);
 async function onSubmit(v:V){ setErr("");
  const r=await signup({...v,phone:v.phone||undefined}); if(!r.ok){setErr(r.error??"Could not create account");return}
  setDone(true); const l=await signIn("credentials",{email:v.email,password:v.password,redirect:false});
  setTimeout(()=>{location.href=l?.error?"/login":"/dashboard"},1200) }
 return <main className="grid min-h-[85vh] md:grid-cols-2"><div className="hidden bg-cover md:block" style={{backgroundImage:"url(https://picsum.photos/seed/signup/1000/1200)"}}/>
  <form onSubmit={handleSubmit(onSubmit)} className="m-auto w-full max-w-sm space-y-4 p-6" noValidate>
   <h1 className="text-3xl font-extrabold">Create your account</h1>
   {done&&<p role="status" className="rounded-lg border border-brand bg-card p-3 text-sm text-brand">Account created. Signing you in…</p>}
   {([["name","Full name","text"],["email","Email","email"],["phone","Mobile (optional)","tel"]] as const).map(([k,l,t])=>
    <label key={k} className="block text-sm">{l}<input type={t} {...register(k)} className="field mt-1"/><span className="text-red-500">{errors[k]?.message}</span></label>)}
   <label className="relative block text-sm">Password<input type={show?"text":"password"} {...register("password")} className="field mt-1 pr-10"/>
    <button type="button" aria-label="Toggle password" onClick={()=>setShow(!show)} className="absolute right-3 top-9">{show?<EyeOff className="size-4"/>:<Eye className="size-4"/>}</button>
    <span className="text-red-500">{errors.password?.message}</span></label>
   {err&&<p role="alert" className="text-sm text-red-500">{err}</p>}
   <button disabled={isSubmitting||done} className="btn w-full">Sign up</button>
   <p className="text-sm">Already registered? <Link href="/login" className="text-brand underline">Log in</Link></p></form></main>}
