# Nextflix — a fully functional Netflix clone

A self-contained Netflix-style streaming app: React + TypeScript front end, Express + SQLite API, and a bundled
offline catalog (40 titles with generated artwork and sample video), so it runs with **no API keys and no network
access**.

## Features

- **Accounts** — email/password signup and sign-in, bcrypt hashing, JWT sessions persisted in `localStorage`.
- **Profiles** — up to 5 per account, Netflix-style "Who's watching?" picker, add/delete, per-profile data.
- **Browse** — hero billboard, horizontally scrollable rows (Continue Watching, My List, Top 10 with rank numbers,
  Trending, New Releases, per-genre rows) with hover-scale cards and arrow controls.
- **Title modal** — backdrop, metadata, cast/genres, season selector with episode list, "More Like This".
- **Player** — real HTML5 video playback at `/watch/:id`, with playback position saved every 5s and surfaced as the
  progress bar in Continue Watching.
- **My List** — add/remove from the hero, the modal, or the My List page.
- **Search** — matches title, overview, genre, cast and creator, live as you type.
- **Browse pages** — TV Shows, Movies, New & Popular, each with a genre filter.

## Stack

| Layer | Choice |
| --- | --- |
| Client | React 19, TypeScript, Vite, React Router |
| Server | Node, Express 5, TypeScript (tsx), better-sqlite3, JWT, bcrypt, zod |
| Data | Bundled catalog in `server/src/catalog.ts`; SQLite for users/profiles/list/progress |
| Media | Posters/backdrops rendered as SVG on the fly (`server/src/art.ts`); three sample MP4 clips in `server/media` |

## Getting started

```bash
nvm use            # Node 20.19+ / 22.12+
npm install
npm run seed       # optional: demo account + sample list/progress
npm run dev        # API on :4000, web on :5173
```

Open http://localhost:5173 and sign in with `demo@nextflix.test` / `password123`, or create an account.

### Production-ish

```bash
npm run build      # builds the client into client/dist
npm start          # Express serves the API and the built client on :4000
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | API + Vite dev server together |
| `npm run seed` | Create the demo account with sample list and watch progress |
| `npm run build` | Build the client |
| `npm start` | Serve API + built client on `PORT` (default 4000) |
| `npm run lint` | oxlint on the client |
| `npm run typecheck` | `tsc` on client and server |

### Environment

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `4000` | API port |
| `JWT_SECRET` | `dev-secret-change-me` | Token signing secret — set this in production |
| `DATA_DIR` | `server/data` | SQLite location |

## API

```
POST   /api/auth/signup            { email, password } -> { token, user, profiles }
POST   /api/auth/login             { email, password } -> { token, user, profiles }
GET    /api/auth/me
GET    /api/profiles               POST /api/profiles   PATCH/DELETE /api/profiles/:id
GET    /api/catalog/home?profileId -> { hero, rows, progress, myList }
GET    /api/catalog/browse?kind=&genre=
GET    /api/catalog/search?q=
GET    /api/catalog/titles/:id     -> { title, similar }
GET    /api/list?profileId         POST /api/list       DELETE /api/list/:titleId
GET    /api/progress?profileId     POST /api/progress
GET    /api/art/{poster|backdrop|still}/:id.svg
GET    /media/clip-{0,1,2}.mp4
```

All routes except `/api/health`, signup and login require `Authorization: Bearer <token>`.

## Notes

The catalog is fictional and bundled on purpose — the brief asked for no third-party API key. Swapping in TMDB is a
matter of replacing `server/src/catalog.ts` and the `posterUrl`/`backdropUrl` fields built in
`server/src/presenters.ts`.
