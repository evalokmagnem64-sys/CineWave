import {getAllMedia} from "@/lib/catalog";
import {BrowsePage} from "@/components/BrowsePage";
export const dynamic="force-dynamic";
const humanize = (slug: string) => slug.split("-").map(x=>x[0]?.toUpperCase()+x.slice(1)).join(" ");
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const name=humanize(slug);const items=(await getAllMedia()).filter(x=>x.audioLanguages.some(l=>l.toLowerCase()===name.toLowerCase())||x.subtitleLanguages.some(l=>l.toLowerCase()===name.toLowerCase())||x.originalLanguage.toLowerCase()===slug.toLowerCase());return <BrowsePage title={`${name} titles`} items={items}/>}
