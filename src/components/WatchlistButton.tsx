"use client";
import {Check,Plus} from "lucide-react";
import type {MediaItem} from "@/types/media";
import {useWatchlist} from "@/hooks/useLocalMedia";
export function WatchlistButton({item}:{item:MediaItem}){const w=useWatchlist();const active=w.has(item);return <button onClick={()=>w.toggle(item)} className="button-secondary" aria-pressed={active}>{active?<Check size={18}/>:<Plus size={18}/>} {active?'In Watchlist':'Add to Watchlist'}</button>}
