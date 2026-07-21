import {allCountries,allGenres} from "@/data/demo";
export function FilterBar({defaults={}}:{defaults?:Record<string,string|undefined>}){
 const year=new Date().getFullYear();
 return <form className="surface mb-8 grid gap-3 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6" method="get">
  {defaults.q&&<input type="hidden" name="q" value={defaults.q}/>}<select name="type" defaultValue={defaults.type??''} className="input"><option value="">Movies & TV</option><option value="movie">Movies</option><option value="tv">TV shows</option></select>
  <select name="genre" defaultValue={defaults.genre??''} className="input"><option value="">All genres</option>{allGenres.map(x=><option key={x} value={x}>{x}</option>)}</select>
  <select name="country" defaultValue={defaults.country??''} className="input"><option value="">All countries</option>{allCountries.map(x=><option key={x} value={x}>{x}</option>)}</select>
  <select name="year" defaultValue={defaults.year??''} className="input"><option value="">Any year</option>{Array.from({length:40},(_,i)=>year-i).map(x=><option key={x}>{x}</option>)}</select>
  <select name="rating" defaultValue={defaults.rating??''} className="input"><option value="">Any rating</option><option value="8">8+</option><option value="7">7+</option><option value="6">6+</option></select>
  <select name="quality" defaultValue={defaults.quality??''} className="input"><option value="">Any quality</option><option>HD</option><option>FULL_HD</option><option>UHD_4K</option></select>
  <input name="language" defaultValue={defaults.language??''} className="input" placeholder="Original language"/>
  <input name="audio" defaultValue={defaults.audio??''} className="input" placeholder="Audio language"/>
  <input name="subtitle" defaultValue={defaults.subtitle??''} className="input" placeholder="Subtitle language"/>
  <select name="runtime" defaultValue={defaults.runtime??''} className="input"><option value="">Any runtime</option><option value="30">Under 30 min</option><option value="90">Under 90 min</option><option value="120">Under 120 min</option></select>
  <select name="sort" defaultValue={defaults.sort??'popularity'} className="input"><option value="popularity">Popularity</option><option value="rating">Rating</option><option value="date">Release date</option><option value="title">Title</option></select>
  <button className="button-primary">Apply filters</button>
 </form>;
}
