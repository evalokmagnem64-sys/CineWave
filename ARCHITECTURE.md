# CineWave architecture

```text
Browser / Smart-TV browser
  ├─ Locale UI, search, watchlist and playback progress (localStorage)
  ├─ HTML5 player + HLS.js
  └─ Next.js App Router pages
          │
          ├─ Server Components: catalogue, SEO, detail pages
          ├─ Route Handlers: search, reports, TMDB proxy, admin CRUD, uploads
          ├─ Security: signed HttpOnly admin session, same-origin checks, validation
          └─ Repository layer
                 ├─ PostgreSQL / Supabase via Prisma
                 ├─ TMDB metadata (server-only token)
                 ├─ Official YouTube embeds
                 └─ Licensed/public-domain/self-hosted media URLs
```

## Route families

- `/{locale}` public homepage and discovery pages
- `/{locale}/movies/{slug}` and `/{locale}/tv/{slug}` details
- `/{locale}/watch/...` licensed media player
- `/admin/login` and `/admin/*` protected content administration
- `/api/*` validated route handlers

## Data strategy

The repository uses PostgreSQL when `DATABASE_URL` is configured. It falls back to bundled open-film demonstration records so the public interface can be reviewed immediately. The fallback is not used for admin writes.
