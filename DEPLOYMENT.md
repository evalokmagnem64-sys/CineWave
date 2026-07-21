# Deployment

## Supabase database and storage

1. Create a Supabase project and copy its pooled PostgreSQL URL to `DATABASE_URL`.
2. Copy the direct PostgreSQL URL to `DIRECT_URL` for migrations.
3. Create a private or public bucket named `cinewave-media`, depending on your delivery model.
4. Put the project URL and service-role key in server-only environment variables. Never prefix the service-role key with `NEXT_PUBLIC_`.
5. Run `npx prisma db push` and `npm run db:seed` from a trusted machine or CI job.

## Vercel

1. Push the project to a Git repository and import it into Vercel.
2. Add all required environment variables for Production, Preview and Development.
3. Set the build command to `npm run build`.
4. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin.
5. Deploy. After DNS is connected, verify canonical URLs, Open Graph output, sitemap and CSP headers.

## Production hardening

- Change the seeded administrator password and rotate `AUTH_SECRET` before launch.
- Use a distributed rate limiter such as a managed Redis service when running across multiple serverless instances.
- Place uploaded video behind a CDN or signed-URL delivery layer.
- Restrict the Supabase bucket and validate content type, size and filename.
- Keep a rights record for every video source and provider region.
- Schedule database backups and test restoration.
- Review the Content Security Policy whenever adding a new media host.

## After Updating to the Expanded Catalogue

Run these commands after pulling or extracting the updated project:

```bash
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

If an older database already has seed data, `npm run db:seed` will update matching slugs and add the new countries, languages, TV shows and episodes.
