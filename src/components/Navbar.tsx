"use client";
import {Menu, Search, X} from "lucide-react";
import {useTranslations} from "next-intl";
import {useState} from "react";
import {Link} from "@/i18n/routing";
import {Logo} from "./Logo";
import {LocaleSwitcher} from "./LocaleSwitcher";

export function Navbar(){
 const t=useTranslations("nav"); const [open,setOpen]=useState(false);
 const links=[['/',t('home')],['/movies',t('movies')],['/tv',t('tv')],['/genres',t('genres')],['/countries',t('countries')],['/top-rated',t('topRated')],['/recently-added',t('recent')],['/watchlist',t('watchlist')]] as const;
 return <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080a0d]/95 backdrop-blur-xl">
  <div className="container-shell flex h-16 items-center justify-between gap-4">
   <Logo/>
   <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary navigation">{links.map(([href,label])=><Link key={href} href={href} className="text-sm font-semibold text-[#c9d0da] hover:text-white">{label}</Link>)}</nav>
   <div className="flex items-center gap-2">
    <Link href="/search" className="grid size-10 place-items-center rounded-lg hover:bg-white/10" aria-label={t('search')}><Search size={20}/></Link>
    <div className="hidden sm:block"><LocaleSwitcher/></div>
    <button className="grid size-10 place-items-center rounded-lg hover:bg-white/10 lg:hidden" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={t('menu')}>{open?<X/>:<Menu/>}</button>
   </div>
  </div>
  {open&&<nav id="mobile-nav" className="container-shell border-t border-white/10 py-4 lg:hidden" aria-label="Mobile navigation">
    <div className="grid gap-1">{links.map(([href,label])=><Link key={href} href={href} onClick={()=>setOpen(false)} className="rounded-lg px-3 py-3 font-semibold hover:bg-white/10">{label}</Link>)}</div>
    <div className="mt-3 border-t border-white/10 pt-3 sm:hidden"><LocaleSwitcher/></div>
  </nav>}
 </header>;
}
