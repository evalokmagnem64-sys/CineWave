import {allCountries} from "@/data/demo";
import {Link} from "@/i18n/routing";
import {getAllMedia} from "@/lib/catalog";
export const dynamic="force-dynamic";
const slugify = (value: string) => value.toLowerCase().replaceAll(" ", "-");
export default async function Page(){const items=await getAllMedia();return <div className="container-shell py-10"><h1 className="text-4xl font-black">Countries</h1><p className="muted mt-3 max-w-3xl">Explore a larger international catalogue by country. Counts include movies and TV shows in the current published catalogue.</p><div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{allCountries.map(country=>{const count=items.filter(x=>x.countries.includes(country)).length;return <Link key={country} href={`/country/${slugify(country)}`} className="surface rounded-xl p-5 font-bold hover:border-[var(--accent)]"><span>{country}</span><span className="muted mt-2 block text-sm font-medium">{count} {count===1?'title':'titles'}</span></Link>})}</div></div>}
