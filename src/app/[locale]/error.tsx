"use client";
import {useEffect} from "react";
export default function ErrorPage({error,reset}:{error:Error&{digest?:string};reset:()=>void}){useEffect(()=>console.error(error),[error]);return <div className="container-shell py-20 text-center"><h1 className="text-3xl font-black">The catalogue could not be loaded.</h1><p className="muted mt-3">Please retry. Your local watchlist and progress remain on this device.</p><button onClick={reset} className="button-primary mt-6">Try again</button></div>}
