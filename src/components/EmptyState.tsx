import {Film, RotateCcw} from "lucide-react";
import {Link} from "@/i18n/routing";
export function EmptyState({title,description,href='/',action='Return home'}:{title:string;description?:string;href?:string;action?:string}){
 return <div className="surface mx-auto my-16 max-w-xl rounded-2xl p-8 text-center"><Film className="mx-auto accent" size={44}/><h1 className="mt-4 text-2xl font-black">{title}</h1>{description&&<p className="muted mt-3 leading-7">{description}</p>}<Link href={href} className="button-primary mt-6"><RotateCcw size={18}/>{action}</Link></div>;
}
