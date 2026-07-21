/* eslint-disable @typescript-eslint/no-unused-expressions */
"use client";
import Hls from "hls.js";
import {Maximize,Minimize,Pause,PictureInPicture,Play,RotateCcw,Settings,SkipForward,Volume2,VolumeX} from "lucide-react";
import {useEffect,useMemo,useRef,useState} from "react";
import type {VideoSourceInfo} from "@/types/media";
import {useProgress} from "@/hooks/useLocalMedia";

type Props={source:VideoSourceInfo;title:string;progressKey:string;slug:string;posterUrl?:string|null;type:"movie"|"episode";showSlug?:string;season?:number;episode?:number;nextHref?:string;previousHref?:string};
export function VideoPlayer(props:Props){
 const video=useRef<HTMLVideoElement>(null);const container=useRef<HTMLDivElement>(null);const hlsRef=useRef<Hls|null>(null);const {save,get}=useProgress();
 const [playing,setPlaying]=useState(false),[muted,setMuted]=useState(false),[time,setTime]=useState(0),[duration,setDuration]=useState(0),[fullscreen,setFullscreen]=useState(false),[levels,setLevels]=useState<{index:number;label:string}[]>([]),[quality,setQuality]=useState(-1),[showSettings,setShowSettings]=useState(false),[captionSize,setCaptionSize]=useState(100);
 const tracks=props.source.subtitleTracks??[]; const resume=useMemo(()=>get(props.progressKey),[get,props.progressKey]);
 useEffect(()=>{const el=video.current;if(!el)return; if(props.source.type==='HLS'&&Hls.isSupported()){const hls=new Hls({enableWorker:true});hls.loadSource(props.source.url);hls.attachMedia(el);hls.on(Hls.Events.MANIFEST_PARSED,()=>setLevels([{index:-1,label:'Auto'},...hls.levels.map((l,i)=>({index:i,label:l.height?`${l.height}p`:`Level ${i+1}`}))]));hlsRef.current=hls;return()=>hls.destroy();}else{el.src=props.source.url;}},[props.source]);
 useEffect(()=>{const el=video.current;if(!el)return;const loaded=()=>{setDuration(el.duration||0);if(resume?.position&&resume.position<el.duration-20)el.currentTime=resume.position};const tick=()=>{setTime(el.currentTime);if(Math.floor(el.currentTime)%5===0&&el.duration)save({key:props.progressKey,type:props.type,slug:props.slug,showSlug:props.showSlug,season:props.season,episode:props.episode,title:props.title,posterUrl:props.posterUrl,position:el.currentTime,duration:el.duration,updatedAt:Date.now()})};const play=()=>setPlaying(true),pause=()=>setPlaying(false);el.addEventListener('loadedmetadata',loaded);el.addEventListener('timeupdate',tick);el.addEventListener('play',play);el.addEventListener('pause',pause);return()=>{el.removeEventListener('loadedmetadata',loaded);el.removeEventListener('timeupdate',tick);el.removeEventListener('play',play);el.removeEventListener('pause',pause)}},[props,resume,save]);
 useEffect(()=>{function key(e:KeyboardEvent){if(['INPUT','SELECT','TEXTAREA'].includes((e.target as HTMLElement)?.tagName))return;const el=video.current;if(!el)return;if(e.code==='Space'){e.preventDefault();el.paused?el.play():el.pause()}if(e.key==='ArrowRight')el.currentTime+=10;if(e.key==='ArrowLeft')el.currentTime-=10;if(e.key.toLowerCase()==='m'){el.muted=!el.muted;setMuted(el.muted)}if(e.key.toLowerCase()==='f')toggleFullscreen()}window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[]);
 async function toggleFullscreen(){if(!document.fullscreenElement)await container.current?.requestFullscreen();else await document.exitFullscreen();setFullscreen(!document.fullscreenElement)}
 async function pip(){const el=video.current;if(!el||!document.pictureInPictureEnabled)return; if(document.pictureInPictureElement)await document.exitPictureInPicture();else await el.requestPictureInPicture()}
 function setLevel(index:number){setQuality(index);if(hlsRef.current)hlsRef.current.currentLevel=index}
 const intro=props.source.introEnd&&time>=(props.source.introStart??0)&&time<props.source.introEnd;
 return <div ref={container} className="relative overflow-hidden rounded-2xl bg-black shadow-2xl" data-cast-ready={process.env.NEXT_PUBLIC_ENABLE_CAST==='true'} style={{'--caption-size':`${captionSize}%`} as React.CSSProperties}>
  <video ref={video} className="video-captions aspect-video w-full bg-black" playsInline preload="metadata" crossOrigin="anonymous" onClick={()=>video.current?.paused?video.current.play():video.current?.pause()}>
   {tracks.map(t=><track key={t.id} kind="subtitles" src={t.url} srcLang={t.languageCode} label={t.label} default={t.isDefault}/>) }
  </video>
  {!playing&&<button onClick={()=>video.current?.play()} className="absolute inset-0 m-auto grid size-20 place-items-center rounded-full bg-[var(--accent)] text-black" aria-label="Play"><Play size={35} fill="currentColor"/></button>}
  {intro&&<button className="button-secondary absolute bottom-20 right-4" onClick={()=>{if(video.current)video.current.currentTime=props.source.introEnd??video.current.currentTime}}>Skip intro <SkipForward size={18}/></button>}
  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 to-transparent p-3 pt-12 opacity-100 transition md:opacity-0 md:hover:opacity-100 md:focus-within:opacity-100">
   <input aria-label="Playback position" type="range" min={0} max={duration||0} step="0.1" value={time} onChange={e=>{if(video.current)video.current.currentTime=Number(e.target.value)}} className="w-full accent-[var(--accent)]"/>
   <div className="mt-2 flex items-center gap-1">
    <button className="grid size-10 place-items-center rounded-lg hover:bg-white/10" onClick={()=>video.current?.paused?video.current.play():video.current?.pause()} aria-label={playing?'Pause':'Play'}>{playing?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}</button>
    <button className="grid size-10 place-items-center rounded-lg hover:bg-white/10" onClick={()=>{if(video.current){video.current.currentTime-=10}}} aria-label="Back 10 seconds"><RotateCcw size={19}/></button>
    <button className="grid size-10 place-items-center rounded-lg hover:bg-white/10" onClick={()=>{if(video.current){video.current.muted=!video.current.muted;setMuted(video.current.muted)}}} aria-label={muted?'Unmute':'Mute'}>{muted?<VolumeX/>:<Volume2/>}</button>
    <span className="ml-1 text-xs tabular-nums">{fmt(time)} / {fmt(duration)}</span><span className="flex-1"/>
    <div className="relative"><button className="grid size-10 place-items-center rounded-lg hover:bg-white/10" onClick={()=>setShowSettings(v=>!v)} aria-label="Player settings"><Settings/></button>{showSettings&&<div className="surface absolute bottom-12 right-0 w-56 rounded-xl p-3 text-sm shadow-xl"><label className="label">Speed</label><select className="input mb-3" defaultValue="1" onChange={e=>{if(video.current)video.current.playbackRate=Number(e.target.value)}}>{[.5,.75,1,1.25,1.5,2].map(x=><option key={x} value={x}>{x}×</option>)}</select>{levels.length>0&&<><label className="label">Quality</label><select className="input mb-3" value={quality} onChange={e=>setLevel(Number(e.target.value))}>{levels.map(l=><option key={l.index} value={l.index}>{l.label}</option>)}</select></>}<label className="label">Caption size</label><input type="range" min="75" max="160" value={captionSize} onChange={e=>setCaptionSize(Number(e.target.value))} className="w-full"/></div>}</div>
    <button className="grid size-10 place-items-center rounded-lg hover:bg-white/10" onClick={pip} aria-label="Picture in picture"><PictureInPicture/></button>
    <button className="grid size-10 place-items-center rounded-lg hover:bg-white/10" onClick={toggleFullscreen} aria-label="Full screen">{fullscreen?<Minimize/>:<Maximize/>}</button>
   </div>
  </div>
 </div>;
}
function fmt(v:number){if(!Number.isFinite(v))return '0:00';const h=Math.floor(v/3600),m=Math.floor(v%3600/60),s=Math.floor(v%60).toString().padStart(2,'0');return h?`${h}:${m.toString().padStart(2,'0')}:${s}`:`${m}:${s}`}
