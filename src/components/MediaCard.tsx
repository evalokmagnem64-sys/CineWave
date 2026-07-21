import Image from "next/image";
import {Headphones, Play, Star, Subtitles} from "lucide-react";
import {Link} from "@/i18n/routing";
import type {MediaItem} from "@/types/media";
export function MediaCard({item}:{item:MediaItem}){
 const details=item.type==='movie'?`/movies/${item.slug}`:`/tv/${item.slug}`;
 const watch=item.type==='movie'?`/watch/movie/${item.slug}`:`/tv/${item.slug}`;
 return <article className="group w-[154px] shrink-0 sm:w-[180px] lg:w-[205px]">
  <div className="poster-ratio relative overflow-hidden rounded-xl bg-[#171c23] shadow-lg">
   {item.posterUrl?<Image src={item.posterUrl} alt={`${item.title} poster`} fill sizes="(max-width:640px) 154px, 205px" className="object-cover transition duration-300 group-hover:scale-[1.04]"/>:<div className="grid h-full place-items-center p-4 text-center muted">CineWave<br/>No poster</div>}
   <div className="absolute inset-x-0 top-0 flex items-start justify-between p-2"><span className="badge uppercase">{item.type}</span><span className="badge flex gap-1"><Star size={11} fill="currentColor" className="text-amber-400"/>{item.rating.toFixed(1)}</span></div>
   <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/90 to-transparent p-2 pt-12"><div className="flex gap-1"><span className="badge">{item.quality?.replace('_',' ')??'HD'}</span>{item.audioLanguages.length>0&&<span className="badge" title="Audio languages"><Headphones size={12}/></span>}{item.subtitleLanguages.length>0&&<span className="badge" title="Subtitles"><Subtitles size={12}/></span>}</div></div>
   <div className="absolute inset-0 grid place-items-center bg-black/55 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100"><Link href={watch} className="grid size-12 place-items-center rounded-full bg-[var(--accent)] text-black" aria-label={`Watch ${item.title}`}><Play fill="currentColor"/></Link></div>
  </div>
  <h3 className="mt-3 line-clamp-2 min-h-10 font-bold leading-5"><Link href={details} className="hover:text-[var(--accent)]">{item.title}</Link></h3>
  <p className="mt-1 text-sm muted">{item.year||'—'} · {item.genres[0]??'Entertainment'}</p>
 </article>;
}
