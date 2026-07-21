import {allGenres} from "@/data/demo";
import {Link} from "@/i18n/routing";
import {getAllMedia} from "@/lib/catalog";
export const dynamic="force-dynamic";
const slugify = (value: string) => value.toLowerCase().replaceAll(" ", "-");
export default async function Page(){const items=await getAllMedia();return <div className="container-shell py-10"><h1 className="text-4xl font-black">Genres</h1><p className="muted mt-3 max-w-3xl">Browse by genre with live counts from the current catalogue.</p><div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">{allGenres.map(genre=>{const count=items.filter(x=>x.genres.includes(genre)).length;return <Link key={genre} href={`/genre/${slugify(genre)}`} className="surface rounded-xl p-5 font-bold hover:border-[var(--accent)]"><span>{genre}</span><span className="muted mt-2 block text-sm font-medium">{count} {count===1?'title':'titles'}</span></Link>})}</div></div>}
