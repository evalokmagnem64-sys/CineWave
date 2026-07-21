import {getTranslations} from "next-intl/server";
import {Link} from "@/i18n/routing";
import {Logo} from "./Logo";
export async function Footer(){
 const t=await getTranslations('footer'); const n=await getTranslations('nav');
 const links=[['/movies',n('movies')],['/tv',n('tv')],['/genres',n('genres')],['/languages','Languages'],['/about',t('about')],['/contact',t('contact')],['/copyright',t('copyright')],['/content-removal',t('removal')],['/privacy',t('privacy')],['/terms',t('terms')],['/accessibility',t('accessibility')]] as const;
 return <footer className="mt-20 border-t border-white/10 bg-[#0b0e12]">
  <div className="container-shell grid gap-10 py-12 lg:grid-cols-[1.2fr_2fr]">
   <div><Logo/><p className="muted mt-4 max-w-lg leading-7">{t('description')}</p></div>
   <nav className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3" aria-label="Footer">{links.map(([href,label])=><Link key={href} href={href} className="muted hover:text-white">{label}</Link>)}</nav>
  </div>
  <div className="border-t border-white/10"><p className="container-shell py-5 text-xs leading-6 text-[#8f99a8]">{t('notice')}</p></div>
 </footer>;
}
