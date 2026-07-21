# CineWave Validation Notes

Validation was performed in a restricted build sandbox on 7 July 2026.

## Completed checks

- TypeScript strict type-check completed successfully.
- Next.js production compilation completed successfully.
- All public, localized, administrative, legal, discovery, detail, watch, and API routes were included in the production route manifest.
- Static generation completed for 196 localized pages during the validation build.
- `prisma/schema.prisma` was formatted and validated with the schema engine matching Prisma 6.19.0.
- The final archive excludes generated build output, dependencies, secrets, and temporary validation shims.

## Sandbox limitation

The sandbox could not resolve Prisma's native engine host (`binaries.prisma.sh`). A temporary local compile-only Prisma client shim was therefore used for the TypeScript/Next.js build check and then removed. The database schema was independently validated using the exact Prisma 6.19.0 schema-engine WebAssembly package. In a normal networked environment, `npm install` followed by `npm run prisma:generate` downloads the official native engine and generates the real client.

## Recommended local verification

```bash
npm install
npm run prisma:generate
npm run typecheck
npm run lint
npm run build
```

## Expanded Catalogue Patch

The expanded version adds:

- 45 demo discovery entries.
- 12 seeded TV episodes.
- 35 country entries.
- 25 language entries.
- A browser-local watchlist page.
- Dynamic genre and country counts.
- Updated ESLint version to 9.39.4 to avoid the npm peer conflict observed on Windows.

Syntax checks were run on the modified demo data and seed script in the sandbox. Full Next.js build should be run locally after `npm install` and `npx prisma generate`.
