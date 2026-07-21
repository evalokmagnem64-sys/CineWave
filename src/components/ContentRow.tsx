import {ChevronRight} from "lucide-react";
import {Link} from "@/i18n/routing";
import type {MediaItem} from "@/types/media";
import {MediaCard} from "./MediaCard";
export function ContentRow({title,items,href}:{title:string;items:MediaItem[];href:string}){
 if(!items.length)return null;
 return <section className="container-shell py-6" aria-labelledby={`row-${title.replaceAll(' ','-')}`}>
  <div className="mb-4 flex items-center justify-between"><h2 id={`row-${title.replaceAll(' ','-')}`} className="text-xl font-black sm:text-2xl">{title}</h2><Link href={href} className="inline-flex items-center gap-1 text-sm font-bold accent">View All<ChevronRight size={17}/></Link></div>
  <div className="scroll-row flex gap-3 overflow-x-auto pb-4 sm:gap-4">{items.map(item=><MediaCard key={`${item.type}-${item.id}`} item={item}/>)}</div>
 </section>;
}
