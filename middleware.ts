import NextAuth from "next-auth"; import authConfig from "./auth.config";
export default NextAuth(authConfig).auth((req)=>{
 const p=req.nextUrl.pathname, role=req.auth?.user?.role, go=(to:string)=>Response.redirect(new URL(to,req.nextUrl));
 if(p.startsWith("/admin")&&role!=="ADMIN") return go(role?"/dashboard":"/login");
 if(p.startsWith("/dashboard")){ if(!role) return go("/login"); if(role==="ADMIN") return go("/admin/dashboard") }
 if((p==="/login"||p==="/signup")&&role) return go(role==="ADMIN"?"/admin/dashboard":"/dashboard");
});
export const config = { matcher:["/admin/:path*","/dashboard/:path*","/login","/signup"] };
