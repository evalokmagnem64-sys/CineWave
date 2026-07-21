import {getTranslations} from "next-intl/server";
import {getAllMedia} from "@/lib/catalog";
import {HeroSlider} from "@/components/HeroSlider";
import {ContentRow} from "@/components/ContentRow";
import {ContinueWatching} from "@/components/ContinueWatching";
export const dynamic="force-dynamic";
export default async function HomePage(){
 const [items,t]=await Promise.all([getAllMedia(),getTranslations('sections')]);
 const movies=items.filter(x=>x.type==='movie'),tv=items.filter(x=>x.type==='tv');
 const genre=(name:string)=>items.filter(x=>x.genres.includes(name));
 const country=(name:string)=>items.filter(x=>x.countries.includes(name));
 const currentYear=new Date().getFullYear();
 const asian=items.filter(x=>x.countries.some(c=>["Myanmar","Malaysia","Thailand","India","China","Japan","South Korea","Singapore","Indonesia","Vietnam","Philippines","Cambodia"].includes(c)));
 const international=items.filter(x=>!x.countries.includes("United States") && !x.countries.includes("United Kingdom"));
 return <>
  <HeroSlider items={items.filter(x=>x.featured).slice(0,7)}/>
  <div className="relative z-10 -mt-6">
   <ContinueWatching title={t('continue')}/>
   <ContentRow title={t('trending')} items={items.filter(x=>x.trending)} href="/search?sort=popularity"/>
   <ContentRow title={t('popularMovies')} items={movies} href="/movies"/>
   <ContentRow title={t('popularTv')} items={tv} href="/tv"/>
   <ContentRow title={t('recent')} items={items.filter(x=>x.recentlyAdded)} href="/recently-added"/>
   <ContentRow title={t('topRated')} items={[...items].sort((a,b)=>b.rating-a.rating)} href="/top-rated"/>
   <ContentRow title={t('nowPlaying')} items={items.filter(x=>x.videoSources?.length)} href="/search?quality=FULL_HD"/>
   <ContentRow title={t('upcoming')} items={movies.filter(x=>x.year>=currentYear)} href="/search?sort=date&type=movie"/>
   {['Action','Comedy','Drama','Horror','Science Fiction','Animation','Family','Documentary','Mystery','Romance','Music','Thriller'].map(g=><ContentRow key={g} title={g} items={genre(g)} href={`/genre/${g.toLowerCase().replaceAll(' ','-')}`}/>) }
   <ContentRow title="Asian Cinema" items={asian} href="/country/malaysia"/>
   <ContentRow title="International Movies" items={international.filter(x=>x.type==='movie')} href="/countries"/>
   <ContentRow title="Myanmar & Malaysia" items={[...country('Myanmar'),...country('Malaysia')]} href="/country/myanmar"/>
   <ContentRow title="Korean & Japanese Picks" items={[...country('South Korea'),...country('Japan')]} href="/country/south-korea"/>
   <ContentRow title="Family Friendly" items={genre('Family')} href="/genre/family"/>
  </div>
 </>
}
