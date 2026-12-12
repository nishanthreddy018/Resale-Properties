"use client"; import { useTheme } from "next-themes"; import { Moon, Sun } from "lucide-react";
export default function ThemeToggle(){const {resolvedTheme,setTheme}=useTheme();
 return <button aria-label="Toggle theme" className="rounded-full border border-line p-2" onClick={()=>setTheme(resolvedTheme==="dark"?"light":"dark")}><Sun className="hidden size-4 dark:block"/><Moon className="size-4 dark:hidden"/></button>}
