import {PrismaClient, PublicationStatus, Quality, VideoType, CreditJob} from "@prisma/client";
import bcrypt from "bcryptjs";
import {allCountries, allGenres, allLanguages, demoEpisodes, demoMedia} from "../src/data/demo";
import type {MediaItem, VideoSourceInfo} from "../src/types/media";

const prisma = new PrismaClient();

const languageMeta: Record<string, {code:string; nativeName:string; rtl?:boolean}> = {
  English:{code:"en",nativeName:"English"}, Burmese:{code:"my",nativeName:"မြန်မာ"}, Malay:{code:"ms",nativeName:"Bahasa Melayu"}, Chinese:{code:"zh",nativeName:"中文"}, Thai:{code:"th",nativeName:"ไทย"}, Hindi:{code:"hi",nativeName:"हिन्दी"}, Arabic:{code:"ar",nativeName:"العربية",rtl:true}, Spanish:{code:"es",nativeName:"Español"}, French:{code:"fr",nativeName:"Français"}, Japanese:{code:"ja",nativeName:"日本語"}, Korean:{code:"ko",nativeName:"한국어"}, Vietnamese:{code:"vi",nativeName:"Tiếng Việt"}, Indonesian:{code:"id",nativeName:"Bahasa Indonesia"}, Filipino:{code:"fil",nativeName:"Filipino"}, Khmer:{code:"km",nativeName:"ខ្មែរ"}, Urdu:{code:"ur",nativeName:"اردو",rtl:true}, Bengali:{code:"bn",nativeName:"বাংলা"}, Turkish:{code:"tr",nativeName:"Türkçe"}, German:{code:"de",nativeName:"Deutsch"}, Italian:{code:"it",nativeName:"Italiano"}, Portuguese:{code:"pt",nativeName:"Português"}, Swedish:{code:"sv",nativeName:"Svenska"}, Norwegian:{code:"no",nativeName:"Norsk"}, "No dialogue":{code:"zxx",nativeName:"No dialogue"}, Tamil:{code:"ta",nativeName:"தமிழ்"}
};

const countryCodes: Record<string,string> = {
  Argentina:"AR", Australia:"AU", Bangladesh:"BD", Brazil:"BR", Cambodia:"KH", Canada:"CA", Chile:"CL", China:"CN", Egypt:"EG", France:"FR", Germany:"DE", India:"IN", Indonesia:"ID", Italy:"IT", Japan:"JP", Kenya:"KE", Malaysia:"MY", Mexico:"MX", Myanmar:"MM", Netherlands:"NL", Nigeria:"NG", Norway:"NO", Pakistan:"PK", Philippines:"PH", "Saudi Arabia":"SA", Singapore:"SG", "South Africa":"ZA", "South Korea":"KR", Spain:"ES", Sweden:"SE", Thailand:"TH", Turkey:"TR", "United Kingdom":"GB", "United States":"US", Vietnam:"VN"
};

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const toQuality = (value?: string | null) => value && value in Quality ? Quality[value as keyof typeof Quality] : Quality.HD;
const toVideoType = (value: string) => value in VideoType ? VideoType[value as keyof typeof VideoType] : VideoType.MP4;

async function ensureLanguage(name: string) {
  const meta = languageMeta[name] ?? {code: slugify(name).slice(0,8), nativeName: name};
  return prisma.language.upsert({where:{code: meta.code}, update:{name, nativeName: meta.nativeName, rtl: Boolean(meta.rtl)}, create:{code: meta.code, name, nativeName: meta.nativeName, rtl: Boolean(meta.rtl)}});
}

async function seedTaxonomy() {
  for (const genre of allGenres) await prisma.genre.upsert({where:{name: genre}, update:{slug: slugify(genre)}, create:{name: genre, slug: slugify(genre)}});
  for (const country of allCountries) await prisma.country.upsert({where:{name: country}, update:{code: countryCodes[country] ?? country.slice(0,2).toUpperCase(), slug: slugify(country)}, create:{name: country, code: countryCodes[country] ?? country.slice(0,2).toUpperCase(), slug: slugify(country)}});
  for (const language of allLanguages) await ensureLanguage(language);
  await ensureLanguage("No dialogue");
  await ensureLanguage("Tamil");
}

async function connectMovieBasics(movieId: string, item: MediaItem) {
  for (const name of item.genres) {
    const genre = await prisma.genre.upsert({where:{name}, update:{}, create:{name, slug: slugify(name)}});
    await prisma.movieGenre.upsert({where:{movieId_genreId:{movieId, genreId: genre.id}}, update:{}, create:{movieId, genreId: genre.id}});
  }
  for (const name of item.countries) {
    const country = await prisma.country.upsert({where:{name}, update:{}, create:{name, code: countryCodes[name] ?? name.slice(0,2).toUpperCase(), slug: slugify(name)}});
    await prisma.movieCountry.upsert({where:{movieId_countryId:{movieId, countryId: country.id}}, update:{}, create:{movieId, countryId: country.id}});
  }
  for (const name of item.audioLanguages) {
    const language = await ensureLanguage(name);
    await prisma.movieLanguage.upsert({where:{movieId_languageId:{movieId, languageId: language.id}}, update:{}, create:{movieId, languageId: language.id}});
  }
}

async function connectShowBasics(showId: string, item: MediaItem) {
  for (const name of item.genres) {
    const genre = await prisma.genre.upsert({where:{name}, update:{}, create:{name, slug: slugify(name)}});
    await prisma.tVGenre.upsert({where:{showId_genreId:{showId, genreId: genre.id}}, update:{}, create:{showId, genreId: genre.id}});
  }
  for (const name of item.countries) {
    const country = await prisma.country.upsert({where:{name}, update:{}, create:{name, code: countryCodes[name] ?? name.slice(0,2).toUpperCase(), slug: slugify(name)}});
    await prisma.tVCountry.upsert({where:{showId_countryId:{showId, countryId: country.id}}, update:{}, create:{showId, countryId: country.id}});
  }
  for (const name of item.audioLanguages) {
    const language = await ensureLanguage(name);
    await prisma.tVLanguage.upsert({where:{showId_languageId:{showId, languageId: language.id}}, update:{}, create:{showId, languageId: language.id}});
  }
}

async function ensurePerson(name: string, profileUrl?: string | null) {
  const existing = await prisma.person.findFirst({where:{name}});
  if (existing) return profileUrl ? prisma.person.update({where:{id: existing.id}, data:{profileUrl}}) : existing;
  return prisma.person.create({data:{name, profileUrl}});
}

async function connectCredits(kind: "movie" | "tv", contentId: string, item: MediaItem) {
  for (const [index, name] of (item.directors ?? []).entries()) {
    const person = await ensurePerson(name);
    if (kind === "movie") {
      const exists = await prisma.movieCredit.findFirst({where:{movieId: contentId, personId: person.id, job: CreditJob.DIRECTOR}});
      if (!exists) await prisma.movieCredit.create({data:{movieId: contentId, personId: person.id, job: CreditJob.DIRECTOR, order:index}});
    } else {
      const exists = await prisma.tVCredit.findFirst({where:{showId: contentId, personId: person.id, job: CreditJob.DIRECTOR}});
      if (!exists) await prisma.tVCredit.create({data:{showId: contentId, personId: person.id, job: CreditJob.DIRECTOR, order:index}});
    }
  }
  for (const [index, cast] of (item.cast ?? []).entries()) {
    const person = await ensurePerson(cast.name, cast.profileUrl);
    if (kind === "movie") {
      const exists = await prisma.movieCredit.findFirst({where:{movieId: contentId, personId: person.id, job: CreditJob.ACTOR, character: cast.character}});
      if (!exists) await prisma.movieCredit.create({data:{movieId: contentId, personId: person.id, job: CreditJob.ACTOR, character: cast.character, order:index}});
    } else {
      const exists = await prisma.tVCredit.findFirst({where:{showId: contentId, personId: person.id, job: CreditJob.ACTOR, character: cast.character}});
      if (!exists) await prisma.tVCredit.create({data:{showId: contentId, personId: person.id, job: CreditJob.ACTOR, character: cast.character, order:index}});
    }
  }
}

async function connectCompanies(kind: "movie" | "tv", contentId: string, item: MediaItem) {
  for (const name of item.productionCompanies ?? []) {
    const company = await prisma.productionCompany.upsert({where:{name}, update:{}, create:{name}});
    if (kind === "movie") await prisma.movieProductionCompany.upsert({where:{movieId_companyId:{movieId: contentId, companyId: company.id}}, update:{}, create:{movieId: contentId, companyId: company.id}});
    else await prisma.tVProductionCompany.upsert({where:{showId_companyId:{showId: contentId, companyId: company.id}}, update:{}, create:{showId: contentId, companyId: company.id}});
  }
}

async function createTracksForSource(source: VideoSourceInfo, videoSourceId: string, owner: {movieId?:string; showId?:string; episodeId?:string}) {
  for (const track of source.audioTracks ?? []) {
    const lang = await prisma.language.upsert({where:{code: track.languageCode}, update:{}, create:{code: track.languageCode, name: track.label, nativeName: track.label}});
    const exists = await prisma.audioTrack.findFirst({where:{videoSourceId, languageId: lang.id, label: track.label}});
    if (!exists) await prisma.audioTrack.create({data:{...owner, videoSourceId, languageId: lang.id, label: track.label, url: track.url, isDefault: Boolean(track.isDefault)}});
  }
  for (const track of source.subtitleTracks ?? []) {
    const lang = await prisma.language.upsert({where:{code: track.languageCode}, update:{}, create:{code: track.languageCode, name: track.label, nativeName: track.label}});
    const exists = await prisma.subtitleTrack.findFirst({where:{videoSourceId, languageId: lang.id, label: track.label}});
    if (!exists) await prisma.subtitleTrack.create({data:{...owner, videoSourceId, languageId: lang.id, label: track.label, url: track.url ?? "/subtitles/demo-en.vtt", isDefault: Boolean(track.isDefault)}});
  }
}

async function seedVideoSources(sources: VideoSourceInfo[] | undefined, owner: {movieId?:string; showId?:string; episodeId?:string}) {
  for (const [index, source] of (sources ?? []).entries()) {
    const exists = await prisma.videoSource.findFirst({where:{url: source.url, movieId: owner.movieId, showId: owner.showId, episodeId: owner.episodeId}});
    const row = exists ?? await prisma.videoSource.create({data:{...owner, type: toVideoType(source.type), url: source.url, label: source.label, quality: toQuality(source.quality), licensed: source.licensed, isPrimary: index===0, providerName: source.providerName, introStart: source.introStart ?? undefined, introEnd: source.introEnd ?? undefined}});
    await createTracksForSource(source, row.id, owner);
  }
}

async function seedMovie(item: MediaItem) {
  const movie = await prisma.movie.upsert({where:{slug:item.slug}, update:{title:item.title, originalTitle:item.originalTitle, tagline:item.tagline, overview:item.overview, releaseDate:item.releaseDate ? new Date(item.releaseDate) : undefined, runtime:item.runtime, certification:item.certification, posterUrl:item.posterUrl, backdropUrl:item.backdropUrl, trailerUrl:item.trailerUrl, originalLanguage:item.originalLanguage, tmdbRating:item.rating, voteCount:item.voteCount ?? 0, quality:toQuality(item.quality), status:PublicationStatus.PUBLISHED, publishedAt:new Date(), featured:Boolean(item.featured), trending:Boolean(item.trending), recentlyAdded:Boolean(item.recentlyAdded)}, create:{slug:item.slug, title:item.title, originalTitle:item.originalTitle, tagline:item.tagline, overview:item.overview, releaseDate:item.releaseDate ? new Date(item.releaseDate) : undefined, runtime:item.runtime, certification:item.certification, posterUrl:item.posterUrl, backdropUrl:item.backdropUrl, trailerUrl:item.trailerUrl, originalLanguage:item.originalLanguage, tmdbRating:item.rating, voteCount:item.voteCount ?? 0, quality:toQuality(item.quality), status:PublicationStatus.PUBLISHED, publishedAt:new Date(), featured:Boolean(item.featured), trending:Boolean(item.trending), recentlyAdded:Boolean(item.recentlyAdded)}});
  await connectMovieBasics(movie.id, item);
  await connectCredits("movie", movie.id, item);
  await connectCompanies("movie", movie.id, item);
  await seedVideoSources(item.videoSources, {movieId: movie.id});
}

async function seedShow(item: MediaItem) {
  const show = await prisma.tVShow.upsert({where:{slug:item.slug}, update:{title:item.title, originalTitle:item.originalTitle, tagline:item.tagline, overview:item.overview, firstAirDate:item.releaseDate ? new Date(item.releaseDate) : undefined, runtime:item.runtime, certification:item.certification, posterUrl:item.posterUrl, backdropUrl:item.backdropUrl, trailerUrl:item.trailerUrl, originalLanguage:item.originalLanguage, tmdbRating:item.rating, voteCount:item.voteCount ?? 0, quality:toQuality(item.quality), showStatus:item.status, numberOfSeasons:item.numberOfSeasons ?? 0, numberOfEpisodes:item.numberOfEpisodes ?? 0, status:PublicationStatus.PUBLISHED, publishedAt:new Date(), featured:Boolean(item.featured), trending:Boolean(item.trending), recentlyAdded:Boolean(item.recentlyAdded)}, create:{slug:item.slug, title:item.title, originalTitle:item.originalTitle, tagline:item.tagline, overview:item.overview, firstAirDate:item.releaseDate ? new Date(item.releaseDate) : undefined, runtime:item.runtime, certification:item.certification, posterUrl:item.posterUrl, backdropUrl:item.backdropUrl, trailerUrl:item.trailerUrl, originalLanguage:item.originalLanguage, tmdbRating:item.rating, voteCount:item.voteCount ?? 0, quality:toQuality(item.quality), showStatus:item.status, numberOfSeasons:item.numberOfSeasons ?? 0, numberOfEpisodes:item.numberOfEpisodes ?? 0, status:PublicationStatus.PUBLISHED, publishedAt:new Date(), featured:Boolean(item.featured), trending:Boolean(item.trending), recentlyAdded:Boolean(item.recentlyAdded)}});
  await connectShowBasics(show.id, item);
  await connectCredits("tv", show.id, item);
  await connectCompanies("tv", show.id, item);
  await seedVideoSources(item.videoSources, {showId: show.id});
}

async function seedEpisodes() {
  for (const episode of demoEpisodes) {
    const show = await prisma.tVShow.findUnique({where:{slug: episode.showSlug}});
    if (!show) continue;
    const season = await prisma.season.upsert({where:{showId_number:{showId:show.id, number:episode.seasonNumber}}, update:{title:`Season ${episode.seasonNumber}`}, create:{showId:show.id, number:episode.seasonNumber, title:`Season ${episode.seasonNumber}`, airDate: episode.airDate ? new Date(episode.airDate) : undefined}});
    const row = await prisma.episode.upsert({where:{seasonId_episodeNumber:{seasonId:season.id, episodeNumber:episode.episodeNumber}}, update:{slug:episode.slug, title:episode.title, overview:episode.overview, runtime:episode.runtime, airDate:episode.airDate ? new Date(episode.airDate) : undefined, thumbnailUrl:episode.thumbnailUrl, status:PublicationStatus.PUBLISHED}, create:{seasonId:season.id, episodeNumber:episode.episodeNumber, slug:episode.slug, title:episode.title, overview:episode.overview, runtime:episode.runtime, airDate:episode.airDate ? new Date(episode.airDate) : undefined, thumbnailUrl:episode.thumbnailUrl, status:PublicationStatus.PUBLISHED}});
    await seedVideoSources(episode.videoSources, {episodeId: row.id});
  }
}

async function seedHomepageSections() {
  const sections = ["Trending Today","Popular Movies","Popular TV Shows","Recently Added","Top Rated","Asian Cinema","International Movies","Family Friendly"];
  for (const [sortOrder, title] of sections.entries()) {
    await prisma.homepageSection.upsert({where:{slug:slugify(title)}, update:{title, sortOrder, active:true}, create:{title, slug:slugify(title), kind:"manual", sortOrder, active:true}});
  }
}

async function main() {
  await seedTaxonomy();
  for (const item of demoMedia.filter(x=>x.type === "movie")) await seedMovie(item);
  for (const item of demoMedia.filter(x=>x.type === "tv")) await seedShow(item);
  await seedEpisodes();
  await seedHomepageSections();
  const email=process.env.SEED_ADMIN_EMAIL ?? process.env.ADMIN_EMAIL ?? "admin@cinewave.local";
  const password=process.env.SEED_ADMIN_PASSWORD ?? process.env.ADMIN_PASSWORD ?? "ChangeMe-Immediately-2026!";
  await prisma.adminUser.upsert({where:{email},update:{active:true},create:{email,name:"CineWave Administrator",passwordHash:await bcrypt.hash(password,12),role:"SUPER_ADMIN"}});
  await prisma.siteSetting.upsert({where:{key:"copyrightNotice"},update:{value:"Licensed, public-domain, administrator-owned and officially permitted content only."},create:{key:"copyrightNotice",value:"Licensed, public-domain, administrator-owned and officially permitted content only."}});
  await prisma.siteSetting.upsert({where:{key:"catalogueSize"},update:{value:{movies: demoMedia.filter(x=>x.type==='movie').length, tvShows: demoMedia.filter(x=>x.type==='tv').length, countries: allCountries.length}},create:{key:"catalogueSize",value:{movies: demoMedia.filter(x=>x.type==='movie').length, tvShows: demoMedia.filter(x=>x.type==='tv').length, countries: allCountries.length}}});
  console.log(`Seed complete: ${demoMedia.length} titles, ${demoEpisodes.length} episodes, ${allCountries.length} countries. Admin: ${email}`);
}

main().catch(error=>{console.error(error);process.exit(1)}).finally(()=>prisma.$disconnect());
