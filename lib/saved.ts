import { auth } from "@/auth"; import { prisma } from "@/lib/prisma";
export async function savedIds(){ const s=await auth(); if(!s?.user) return {loggedIn:false,ids:new Set<string>()};
 const r=await prisma.savedProperty.findMany({where:{userId:s.user.id},select:{propertyId:true}}); return {loggedIn:true,ids:new Set(r.map(x=>x.propertyId))} }
