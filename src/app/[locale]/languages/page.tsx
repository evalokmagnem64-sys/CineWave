import {allLanguages} from "@/data/demo";
import {Link} from "@/i18n/routing";
const slugify = (value: string) => value.toLowerCase().replaceAll(" ", "-");
export default function Page(){return <div className="container-shell py-10"><h1 className="text-4xl font-black">Languages</h1><p className="muted mt-3">Browse by original, audio or subtitle language. Interface language is selected separately in the navigation.</p><div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{allLanguages.map(g=><Link key={g} href={`/language/${slugify(g)}`} className="surface rounded-xl p-5 font-bold hover:border-[var(--accent)]">{g}</Link>)}</div></div>}
