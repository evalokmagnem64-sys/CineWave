"use client";
import Image from "next/image";
import {ChevronLeft,ChevronRight,Info,Play,Video} from "lucide-react";
import {useEffect,useState} from "react";
import {Link} from "@/i18n/routing";
import type {MediaItem} from "@/types/media";
export function HeroSlider({items}:{items:MediaItem[]}){
 const [index,setIndex]=useState(0); const current=items[index]??items[0];
 useEffect(()=>{if(items.length<2)return; const id=setInterval(()=>setIndex(i=>(i+1)%items.length),8000);return()=>clearInterval(id)},[items.length]);
 if(!current)return null;
 const detail=current.type==='movie'?`/movies/${current.slug}`:`/tv/${current.slug}`;
 const watch=current.type==='movie'?`/watch/movie/${current.slug}`:`/tv/${current.slug}`;
 return <section className="relative min-h-[540px] overflow-hidden sm:min-h-[620px]" aria-roledescription="carousel" aria-label="Featured titles">
  {current.backdropUrl&&<Image key={current.id} src={current.backdropUrl} alt="" fill priority sizes="100vw" className="object-cover"/>}
  <div className="hero-vignette absolute inset-0"/>
  <div className="container-shell relative z-10 flex min-h-[540px] items-end pb-14 pt-28 sm:min-h-[620px] sm:items-center sm:pb-8">
   <div className="max-w-2xl">
    <p className="mb-3 text-sm font-black uppercase tracking-[.22em] accent">Featured on CineWave</p>
    <h1 className="text-4xl font-black leading-tight sm:text-6xl lg:text-7xl">{current.title}</h1>
    <div className="mt-4 flex flex-wrap gap-2 text-sm"><span className="badge">{current.year}</span><span className="badge">{current.certification??'NR'}</span><span className="badge">★ {current.rating.toFixed(1)}</span>{current.genres.slice(0,3).map(g=><span className="badge" key={g}>{g}</span>)}</div>
    <p className="mt-5 line-clamp-3 max-w-xl text-base leading-7 text-[#d6dbe2] sm:text-lg">{current.overview}</p>
    <div className="mt-7 flex flex-wrap gap-3"><Link href={watch} className="button-primary"><Play size={19} fill="currentColor"/>Watch Now</Link><Link href={detail} className="button-secondary"><Info size={19}/>View Details</Link>{current.trailerUrl&&<Link href={`${detail}#trailer`} className="button-ghost"><Video size={19}/>Watch Trailer</Link>}</div>
   </div>
  </div>
  {items.length>1&&<div className="absolute bottom-6 right-4 z-20 flex gap-2 sm:right-8"><button className="grid size-11 place-items-center rounded-full bg-black/55 hover:bg-black/75" onClick={()=>setIndex(i=>(i-1+items.length)%items.length)} aria-label="Previous featured title"><ChevronLeft/></button><button className="grid size-11 place-items-center rounded-full bg-black/55 hover:bg-black/75" onClick={()=>setIndex(i=>(i+1)%items.length)} aria-label="Next featured title"><ChevronRight/></button></div>}
 </section>;
}
