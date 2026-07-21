import {getAllMedia} from "@/lib/catalog";
import {WatchlistPage} from "@/components/WatchlistPage";
export const dynamic="force-dynamic";
export default async function Page(){return <WatchlistPage items={await getAllMedia()}/>}
