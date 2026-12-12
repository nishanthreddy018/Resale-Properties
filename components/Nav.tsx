import Link from "next/link"; import { auth, signOut } from "@/auth"; import ThemeToggle from "./ThemeToggle";
export default async function Nav(){const s=await auth(); const dash=s?.user.role==="ADMIN"?"/admin/dashboard":"/dashboard";
 return <header className="glass sticky top-0 z-50 flex items-center justify-between px-5 py-3">
  <Link href="/" className="text-lg font-extrabold text-brand">Resale<span className="text-gold">Properties</span></Link>
  <nav className="flex items-center gap-4 text-sm"><Link href="/help-desk">Help</Link><Link href="/terms">Terms</Link>
   {s?<><Link href={dash}>Dashboard</Link><form action={async()=>{"use server";await signOut({redirectTo:"/"})}}><button>Sign out</button></form></>:<Link href="/login" className="btn !py-1.5">Log in</Link>}
   <ThemeToggle/></nav></header>}
