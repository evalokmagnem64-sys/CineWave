"use client";
import {Share2} from "lucide-react";
import {useState} from "react";
export function ShareButton({title}:{title:string}){const [done,setDone]=useState(false);async function share(){const data={title,url:location.href};if(navigator.share)await navigator.share(data);else await navigator.clipboard.writeText(location.href);setDone(true);setTimeout(()=>setDone(false),1800)}return <button className="button-ghost" onClick={share}><Share2 size={18}/>{done?'Copied':'Share'}</button>}
