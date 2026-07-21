import {CardSkeleton} from "@/components/CardSkeleton";
export default function Loading(){return <div className="container-shell py-12"><div className="skeleton h-12 w-64 rounded"/><div className="mt-8 flex gap-4 overflow-hidden">{Array.from({length:7},(_,i)=><CardSkeleton key={i}/>)}</div></div>}
