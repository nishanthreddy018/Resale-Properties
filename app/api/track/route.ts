import { createHash } from "crypto"; import { NextRequest } from "next/server"; import { prisma } from "@/lib/prisma"; import { limit } from "@/lib/rate-limit";
export async function POST(req:NextRequest){
 const ip=req.headers.get("x-forwarded-for")?.split(",")[0]??"0", ua=req.headers.get("user-agent")??"";
 if(!limit("track:"+ip,60)) return new Response(null,{status:429});
 const {path}=await req.json().catch(()=>({path:"/"}));
 const sessionHash=createHash("sha256").update(ip+ua+new Date().toISOString().slice(0,10)).digest("hex").slice(0,24);
 await prisma.visitorLog.create({data:{sessionHash,path:String(path).slice(0,200)}});
 return new Response(null,{status:204});
}
