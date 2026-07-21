/* eslint-disable @typescript-eslint/no-explicit-any */
import {demoEpisodes, demoMedia} from "@/data/demo";
import {prisma} from "@/lib/prisma";
import type {EpisodeItem, MediaItem, VideoSourceInfo} from "@/types/media";

const hasDb = Boolean(process.env.DATABASE_URL);

function mapSource(source: any): VideoSourceInfo {
  return {id:source.id,type:source.type,url:source.url,label:source.label,quality:source.quality,licensed:source.licensed,providerName:source.providerName,introStart:source.introStart,introEnd:source.introEnd,
    audioTracks:(source.audioTracks??[]).map((t:any)=>({id:t.id,languageCode:t.language.code,label:t.label,url:t.url,isDefault:t.isDefault})),
    subtitleTracks:(source.subtitleTracks??[]).map((t:any)=>({id:t.id,languageCode:t.language.code,label:t.label,url:t.url,isDefault:t.isDefault}))};
}

const include = {
  genres:{include:{genre:true}}, countries:{include:{country:true}}, languages:{include:{language:true}},
  audioTracks:{include:{language:true}}, subtitleTracks:{include:{language:true}},
  credits:{include:{person:true}}, productionCompanies:{include:{company:true}},
  videoSources:{include:{audioTracks:{include:{language:true}},subtitleTracks:{include:{language:true}}}}
} as const;

function mapRecord(record: any, type: "movie"|"tv"): MediaItem {
  const date = type === "movie" ? record.releaseDate : record.firstAirDate;
  return {
    id:record.id,type,slug:record.slug,title:record.title,originalTitle:record.originalTitle,tagline:record.tagline,overview:record.overview,
    year:date ? new Date(date).getUTCFullYear() : 0,releaseDate:date?.toISOString?.() ?? null,runtime:record.runtime,certification:record.certification,
    rating:Number(record.tmdbRating ?? 0),voteCount:record.voteCount,posterUrl:record.posterUrl,backdropUrl:record.backdropUrl,trailerUrl:record.trailerUrl,quality:record.quality,
    genres:record.genres.map((x:any)=>x.genre.name),countries:record.countries.map((x:any)=>x.country.name),originalLanguage:record.originalLanguage ?? "en",
    audioLanguages:record.audioTracks.map((x:any)=>x.language.name),subtitleLanguages:record.subtitleTracks.map((x:any)=>x.language.name),
    featured:record.featured,trending:record.trending,recentlyAdded:record.recentlyAdded,videoSources:record.videoSources.map(mapSource),
    cast:record.credits.filter((x:any)=>x.job === "ACTOR").map((x:any)=>({name:x.person.name,character:x.character,profileUrl:x.person.profileUrl})),
    directors:record.credits.filter((x:any)=>x.job === "DIRECTOR").map((x:any)=>x.person.name),
    productionCompanies:record.productionCompanies.map((x:any)=>x.company.name),status:record.showStatus,
    numberOfSeasons:record.numberOfSeasons,numberOfEpisodes:record.numberOfEpisodes
  };
}

export async function getAllMedia(): Promise<MediaItem[]> {
  if (!hasDb) return demoMedia;
  try {
    const [movies, shows] = await Promise.all([
      prisma.movie.findMany({where:{status:"PUBLISHED"},include,orderBy:{publishedAt:"desc"}}),
      prisma.tVShow.findMany({where:{status:"PUBLISHED"},include,orderBy:{publishedAt:"desc"}})
    ]);
    const data=[...movies.map((x:any)=>mapRecord(x,"movie")),...shows.map((x:any)=>mapRecord(x,"tv"))];
    return data.length ? data : demoMedia;
  } catch { return demoMedia; }
}

export async function getMediaBySlug(type: "movie"|"tv", slug: string) {
  if (!hasDb) return demoMedia.find(x=>x.type===type && x.slug===slug) ?? null;
  try {
    const record = type === "movie" ? await prisma.movie.findUnique({where:{slug},include}) : await prisma.tVShow.findUnique({where:{slug},include});
    return record ? mapRecord(record,type) : demoMedia.find(x=>x.type===type && x.slug===slug) ?? null;
  } catch { return demoMedia.find(x=>x.type===type && x.slug===slug) ?? null; }
}

export async function getEpisodes(showSlug: string): Promise<EpisodeItem[]> {
  if (!hasDb) return demoEpisodes.filter(x=>x.showSlug===showSlug);
  try {
    const rows=await prisma.episode.findMany({where:{season:{show:{slug:showSlug}}},include:{season:{include:{show:true}},videoSources:{include:{audioTracks:{include:{language:true}},subtitleTracks:{include:{language:true}}}}},orderBy:[{season:{number:"asc"}},{episodeNumber:"asc"}]});
    if (!rows.length) return demoEpisodes.filter(x=>x.showSlug===showSlug);
    return rows.map((e:any)=>({id:e.id,showSlug:e.season.show.slug,seasonNumber:e.season.number,episodeNumber:e.episodeNumber,slug:e.slug,title:e.title,overview:e.overview,runtime:e.runtime,airDate:e.airDate?.toISOString?.()??null,thumbnailUrl:e.thumbnailUrl,videoSources:e.videoSources.map(mapSource)}));
  } catch { return demoEpisodes.filter(x=>x.showSlug===showSlug); }
}

export async function getEpisode(showSlug:string, seasonNumber:number, episodeNumber:number) {
  return (await getEpisodes(showSlug)).find(x=>x.seasonNumber===seasonNumber && x.episodeNumber===episodeNumber) ?? null;
}
