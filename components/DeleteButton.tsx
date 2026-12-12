"use client"; import { deleteProperty } from "@/lib/actions";
export default function DeleteButton({id,title}:{id:string;title:string}){
 return <form action={deleteProperty.bind(null,id)} onSubmit={e=>{if(!confirm(`Permanently delete "${title}"? This also removes its site visits.`))e.preventDefault()}}><button className="text-sm text-red-500">Delete</button></form>}
