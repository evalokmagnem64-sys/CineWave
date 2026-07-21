import {Clapperboard} from "lucide-react";
import {Link} from "@/i18n/routing";

export function Logo({compact=false}:{compact?:boolean}) {
  return <Link href="/" className="inline-flex items-center gap-2 font-black tracking-tight" aria-label="CineWave home">
    <span className="grid size-9 place-items-center rounded-xl bg-[var(--accent)] text-[#06110f]"><Clapperboard size={21}/></span>
    {!compact && <span className="text-xl">Cine<span className="accent">Wave</span></span>}
  </Link>;
}
