"use client";
import {Languages} from "lucide-react";
import {useLocale} from "next-intl";
import {usePathname, useRouter} from "@/i18n/routing";
import {locales} from "@/i18n/routing";

const labels:Record<string,string>={en:"English",my:"မြန်မာ",ms:"Bahasa Melayu",zh:"中文",th:"ไทย",hi:"हिन्दी",ar:"العربية",es:"Español",fr:"Français",ja:"日本語",ko:"한국어"};
export function LocaleSwitcher(){
 const locale=useLocale(); const router=useRouter(); const pathname=usePathname();
 return <label className="relative inline-flex items-center gap-2 text-sm">
  <Languages size={18} aria-hidden="true"/><span className="sr-only">Interface language</span>
  <select className="rounded-lg border border-white/15 bg-[#11151b] px-2 py-2" value={locale} onChange={e=>router.replace(pathname,{locale:e.target.value as (typeof locales)[number]})}>
   {locales.map(l=><option key={l} value={l}>{labels[l]}</option>)}
  </select>
 </label>;
}
