import type { NextAuthConfig } from "next-auth";
export default { pages:{signIn:"/login"}, session:{strategy:"jwt"}, providers:[],
 callbacks:{
  jwt({token,user}){ if(user){token.id=user.id;token.role=(user as any).role} return token },
  session({session,token}){ session.user.id=token.id as string; session.user.role=token.role as "ADMIN"|"USER"; return session }}} satisfies NextAuthConfig;
