import {env} from "@/lib/env";

const API = "https://api.themoviedb.org/3";

export async function tmdbFetch<T>(path: string, params: Record<string, string | number | boolean | undefined> = {}): Promise<T | null> {
  if (!env.TMDB_API_TOKEN) return null;
  const url = new URL(`${API}${path}`);
  Object.entries(params).forEach(([key, value]) => value !== undefined && url.searchParams.set(key, String(value)));
  const response = await fetch(url, {
    headers: {Authorization: `Bearer ${env.TMDB_API_TOKEN}`, Accept: "application/json"},
    next: {revalidate: 3600}
  });
  if (!response.ok) return null;
  return response.json() as Promise<T>;
}

export function tmdbImage(path?: string | null, size: "w342" | "w500" | "w780" | "original" = "w500") {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}
