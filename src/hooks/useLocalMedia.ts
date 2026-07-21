"use client";
import {useEffect,useState} from "react";
import type {MediaItem} from "@/types/media";

export type ProgressEntry={key:string;type:"movie"|"episode";slug:string;showSlug?:string;season?:number;episode?:number;title:string;posterUrl?:string|null;position:number;duration:number;updatedAt:number};
function useStored<T>(key:string,initial:T){
  const [value,setValue]=useState<T>(() => {
    try {
      if (typeof window !== "undefined") {
        const raw = localStorage.getItem(key);
        if (raw) return JSON.parse(raw) as T;
      }
    } catch {}
    return initial;
  });
  const update=(next:T|((v:T)=>T))=>setValue(prev=>{
    const val=typeof next==="function"?(next as (v:T)=>T)(prev):next;
    try { localStorage.setItem(key,JSON.stringify(val)); } catch {}
    return val;
  });
  return [value,update] as const;
}
export function useWatchlist(){const [ids,setIds]=useStored<string[]>('cinewave:watchlist',[]);return {ids,toggle:(item:MediaItem)=>setIds(v=>v.includes(`${item.type}:${item.slug}`)?v.filter(x=>x!==`${item.type}:${item.slug}`):[...v,`${item.type}:${item.slug}`]),has:(item:MediaItem)=>ids.includes(`${item.type}:${item.slug}`)};}
export function useProgress(){const [entries,setEntries]=useStored<ProgressEntry[]>('cinewave:progress',[]);return {entries,save:(entry:ProgressEntry)=>setEntries(v=>[entry,...v.filter(x=>x.key!==entry.key)].slice(0,40)),remove:(key:string)=>setEntries(v=>v.filter(x=>x.key!==key)),get:(key:string)=>entries.find(x=>x.key===key)};}
