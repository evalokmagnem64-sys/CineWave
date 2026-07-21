export type MediaType = "movie" | "tv";
export type VideoKind = "MP4" | "HLS" | "YOUTUBE_EMBED" | "EXTERNAL_PROVIDER";

export interface TrackInfo {
  id: string;
  languageCode: string;
  label: string;
  url?: string;
  isDefault?: boolean;
}

export interface VideoSourceInfo {
  id: string;
  type: VideoKind;
  url: string;
  label: string;
  quality: string;
  licensed: boolean;
  providerName?: string;
  introStart?: number | null;
  introEnd?: number | null;
  audioTracks?: TrackInfo[];
  subtitleTracks?: TrackInfo[];
}

export interface MediaItem {
  id: string;
  type: MediaType;
  slug: string;
  title: string;
  originalTitle?: string | null;
  tagline?: string | null;
  overview: string;
  year: number;
  releaseDate?: string | null;
  runtime?: number | null;
  certification?: string | null;
  rating: number;
  voteCount?: number;
  posterUrl?: string | null;
  backdropUrl?: string | null;
  trailerUrl?: string | null;
  quality?: string;
  genres: string[];
  countries: string[];
  originalLanguage: string;
  audioLanguages: string[];
  subtitleLanguages: string[];
  featured?: boolean;
  trending?: boolean;
  recentlyAdded?: boolean;
  videoSources?: VideoSourceInfo[];
  cast?: {name: string; character?: string; profileUrl?: string | null}[];
  directors?: string[];
  productionCompanies?: string[];
  status?: string;
  numberOfSeasons?: number;
  numberOfEpisodes?: number;
}

export interface EpisodeItem {
  id: string;
  showSlug: string;
  seasonNumber: number;
  episodeNumber: number;
  slug: string;
  title: string;
  overview: string;
  runtime?: number | null;
  airDate?: string | null;
  thumbnailUrl?: string | null;
  videoSources: VideoSourceInfo[];
}
