import {FilterBar} from "./FilterBar";
import {MediaGrid} from "./MediaGrid";
import {EmptyState} from "./EmptyState";
import type {MediaItem} from "@/types/media";
export function BrowsePage({title,description,items,defaults}:{title:string;description?:string;items:MediaItem[];defaults?:Record<string,string|undefined>}){return <div className="container-shell py-10"><h1 className="text-3xl font-black sm:text-5xl">{title}</h1>{description&&<p className="muted mt-3 max-w-3xl leading-7">{description}</p>}<div className="mt-8"><FilterBar defaults={defaults}/>{items.length?<MediaGrid items={items}/>:<EmptyState title="No titles found" description="Try clearing one or more filters." href="/search" action="Search again"/>}</div></div>}
