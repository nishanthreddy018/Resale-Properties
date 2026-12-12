"use client"; import { useState, useTransition } from "react"; import Link from "next/link"; import { Heart } from "lucide-react"; import { toggleSaved } from "@/lib/actions";
export default function SaveButton({propertyId,saved,loggedIn}:{propertyId:string;saved:boolean;loggedIn:boolean}){
 const [on,setOn]=useState(saved),[pending,start]=useTransition(), cls="grid size-9 place-items-center rounded-full bg-card/90 shadow";
 if(!loggedIn) return <Link href="/login" aria-label="Log in to save this property" className={cls}><Heart className="size-4"/></Link>;
 return <button aria-label={on?"Remove from saved":"Save property"} aria-pressed={on} disabled={pending} className={cls} onClick={()=>start(async()=>{const r=await toggleSaved(propertyId);setOn(r.saved)})}><Heart className={`size-4 ${on?"fill-red-500 text-red-500":""}`}/></button>}
