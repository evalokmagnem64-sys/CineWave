"use client";
import {useMemo} from "react";
import type {MediaItem} from "@/types/media";
import {useWatchlist} from "@/hooks/useLocalMedia";
import {MediaGrid} from "./MediaGrid";
import {EmptyState} from "./EmptyState";

export function WatchlistPage({items}:{items:MediaItem[]}){
  const watchlist=useWatchlist();
  const saved=useMemo(()=>items.filter(item=>watchlist.ids.includes(`${item.type}:${item.slug}`)),[items,watchlist.ids]);
  return <div className="container-shell py-10">
    <h1 className="text-3xl font-black sm:text-5xl">My Watchlist</h1>
    <p className="muted mt-3 max-w-3xl leading-7">Saved titles are stored only on this device using localStorage, so visitors can keep a private watchlist without creating an account.</p>
    <div className="mt-8">{saved.length?<MediaGrid items={saved}/>:<EmptyState title="Your watchlist is empty" description="Add movies or TV shows from any details page. Your selections stay on this device." href="/movies" action="Browse movies"/>}</div>
  </div>
}
