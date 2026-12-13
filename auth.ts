import NextAuth from "next-auth"; import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs"; import { z } from "zod";
import { prisma } from "@/lib/prisma"; import { limit } from "@/lib/rate-limit"; import authConfig from "./auth.config";
export const { handlers, auth, signIn, signOut } = NextAuth({ ...authConfig, providers:[Credentials({
 async authorize(c){
  const p=z.object({email:z.string().email(),password:z.string().min(8)}).safeParse(c); if(!p.success) return null;
  const email=p.data.email.toLowerCase(); if(!limit("login:"+email,5)) return null;
  const u=await prisma.user.findUnique({where:{email}});
  if(!u||!(await bcrypt.compare(p.data.password,u.passwordHash))) return null;
  return {id:u.id,name:u.name,email:u.email,role:u.role} as any }})]});
