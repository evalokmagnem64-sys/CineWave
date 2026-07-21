# CineWave

CineWave is an original, responsive movie and TV discovery interface for **licensed, public-domain, administrator-owned and officially permitted media only**. It uses Next.js, TypeScript, Tailwind CSS, Prisma/PostgreSQL, next-intl and HLS.js.

## Folder structure

```text
cinewave/
├─ messages/                         # 11 interface languages
├─ prisma/
│  ├─ schema.prisma                  # complete relational catalogue schema
│  └─ seed.ts                        # open-film sample data + administrator
├─ public/subtitles/                 # demonstration WebVTT captions
├─ src/
│  ├─ app/
│  │  ├─ [locale]/                   # public localized routes
│  │  ├─ admin/                      # protected dashboard
│  │  └─ api/                        # public/admin APIs
│  ├─ components/                    # cards, hero, player, filters, forms
│  ├─ data/demo.ts                   # legal/open demonstration catalogue
│  ├─ i18n/                          # locale routing and messages loader
│  ├─ lib/                           # catalogue, auth, TMDB, validation
│  ├─ types/
│  └─ proxy.ts                       # locale negotiation
├─ ARCHITECTURE.md
├─ DEPLOYMENT.md
├─ POLICIES.md
└─ .env.example
```

## Local setup

1. Install Node.js 20.9 or newer and PostgreSQL, or create a Supabase project.
2. Copy `.env.example` to `.env.local` and set `DATABASE_URL`, `DIRECT_URL` and `AUTH_SECRET`.
3. Install dependencies: `npm install`.
4. Generate the Prisma client: `npm run prisma:generate`.
5. Apply the database schema: `npm run db:push`.
6. Seed legal demonstration data: `npm run db:seed`.
7. Start development: `npm run dev`.
8. Open `http://localhost:3000`; the middleware redirects to `/en`.
9. Open `/admin/login` and use the seed administrator credentials from your environment file. Change the password before deployment.

The public catalogue also works without a database by using bundled demonstration records. Admin writes require PostgreSQL.

## TMDB

Add a TMDB API read token as `TMDB_API_TOKEN`. It is accessed only from server-side route handlers. TMDB provides metadata; it does not grant streaming rights. Add only video sources for which you hold the necessary rights.

## Media and subtitles

- MP4 URLs play with the native HTML5 media pipeline.
- HLS manifests play through HLS.js, with native HLS fallback on Safari.
- WebVTT subtitle files can be added through the database or Supabase Storage.
- YouTube is used only for official/permitted embeds such as trailers.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Legal notice

CineWave does not host or distribute unauthorized copyrighted content. Streaming availability depends on licensed, public-domain, administrator-owned, or officially permitted sources.

## Expanded Demo Catalogue Update

This version includes a larger legal demo catalogue for local development:

- 40+ movie/TV discovery entries across 35 countries.
- 20+ interface/content language options for browsing filters.
- Extra homepage rows for Asian Cinema, International Movies, Myanmar & Malaysia, Korean & Japanese Picks, Family Friendly, Now Playing and Upcoming Movies.
- A new account-free `/watchlist` page powered by browser localStorage.
- Improved country and genre pages with live title counts.
- Prisma seed data now creates the expanded taxonomy, demo titles, TV shows, episodes, video sources, subtitles and homepage sections.

Important: the extra catalogue items are demo/editorial sample titles and approved sample playback sources for development. Replace posters, videos, trailers and metadata with licensed, public-domain, administrator-owned or officially permitted assets before production use.
