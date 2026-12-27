# Code & Collar

A mobile-first daily Louisiana Civil Law quiz for law students. Sheppie explains each answer with a citation. Duke handles streaks, misses, and the leaderboard.

## Play

- One 9-question run per America/Chicago date.
- Everyone gets the same questions for that Central Time date.
- The run resets at midnight CT.

## Local development

```bash
npm install
npm run dev
```

Local data lives in `.pglite/`. Published hosting uses Postgres through `DATABASE_URL`.

## Scripts

- `npm run dev` — local server
- `npm run build` — production build and database migrations
- `npm run start` — production server
- `npm run lint` — ESLint
