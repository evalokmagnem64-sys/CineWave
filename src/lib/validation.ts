import {z} from "zod";

const csv = z.string().optional().transform(v => (v ?? "").split(",").map(x=>x.trim()).filter(Boolean));
const nullableUrl = z.string().trim().optional().transform(v=>v||null).pipe(z.string().url().nullable());
export const contentSchema = z.object({
  type: z.enum(["movie","tv"]),
  title: z.string().trim().min(1).max(200),
  originalTitle: z.string().trim().max(200).optional().nullable(),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  tagline: z.string().trim().max(300).optional().nullable(),
  overview: z.string().trim().min(10).max(10000),
  releaseDate: z.string().optional().nullable(),
  lastAirDate: z.string().optional().nullable(),
  runtime: z.coerce.number().int().min(0).max(1000).optional().nullable(),
  certification: z.string().trim().max(30).optional().nullable(),
  posterUrl: nullableUrl,
  backdropUrl: nullableUrl,
  trailerUrl: nullableUrl,
  originalLanguage: z.string().trim().min(2).max(12).default("en"),
  rating: z.coerce.number().min(0).max(10).default(0),
  voteCount: z.coerce.number().int().min(0).default(0),
  quality: z.enum(["SD","HD","FULL_HD","UHD_4K"]).default("HD"),
  status: z.enum(["DRAFT","SCHEDULED","PUBLISHED","UNPUBLISHED"]).default("DRAFT"),
  featured: z.coerce.boolean().default(false),
  trending: z.coerce.boolean().default(false),
  recentlyAdded: z.coerce.boolean().default(true),
  scheduledAt: z.string().optional().nullable(),
  genres: z.union([csv,z.array(z.string())]).default([]),
  countries: z.union([csv,z.array(z.string())]).default([]),
  audioLanguages: z.union([csv,z.array(z.string())]).default([]),
  subtitleLanguages: z.union([csv,z.array(z.string())]).default([]),
  director: z.string().trim().optional().nullable(),
  cast: z.union([csv,z.array(z.string())]).default([]),
  productionCompanies: z.union([csv,z.array(z.string())]).default([]),
  videoUrl: nullableUrl,
  videoType: z.enum(["MP4","HLS","YOUTUBE_EMBED","EXTERNAL_PROVIDER"]).default("MP4"),
  videoLabel: z.string().trim().max(100).default("Primary source"),
  licensed: z.coerce.boolean().default(false),
  providerName: z.string().trim().max(200).optional().nullable(),
  introStart: z.coerce.number().int().min(0).optional().nullable(),
  introEnd: z.coerce.number().int().min(0).optional().nullable(),
  showStatus: z.string().trim().max(50).optional().nullable(),
  numberOfSeasons: z.coerce.number().int().min(0).default(0),
  numberOfEpisodes: z.coerce.number().int().min(0).default(0)
});
export const reportSchema=z.object({movieId:z.string().optional(),showId:z.string().optional(),episodeId:z.string().optional(),videoSourceId:z.string().optional(),reason:z.string().min(3).max(100),details:z.string().max(2000).optional()});
export const loginSchema=z.object({email:z.string().email(),password:z.string().min(8).max(200)});
export const episodeSchema=z.object({seasonNumber:z.coerce.number().int().min(1),episodeNumber:z.coerce.number().int().min(1),title:z.string().min(1).max(200),slug:z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),overview:z.string().min(10).max(10000),runtime:z.coerce.number().int().min(0).optional(),airDate:z.string().optional(),thumbnailUrl:z.string().url().optional().or(z.literal("")),videoUrl:z.string().url().optional().or(z.literal("")),videoType:z.enum(["MP4","HLS"]).default("MP4"),licensed:z.coerce.boolean().default(false)});
