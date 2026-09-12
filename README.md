# CineMood 🎬

A polished, mood-aware movie discovery app built with React + Vite. Pick a mood — happy, relaxed, mind-bending, romantic — and CineMood turns it into real TMDB discovery queries, alongside trending/top-rated browsing, full-text search, a watchlist, star ratings, and a lightweight taste-based recommendation engine, all in a fast, responsive, accessible SPA.

> Built as a frontend/React internship portfolio project. No backend, no real user accounts — auth and personalization are simulated on-device with `localStorage`, and clearly labeled as such in the UI.

## Features

- **Mood-based discovery** — 9 moods (Happy, Sad, Motivated, Romantic, Mind-Bending, Relaxed, Horror, With Friends, Family) mapped to legitimate TMDB `/discover` parameters (genres, vote average, keywords, runtime) — not a fake "mood API."
- **Personalized recommendations** — a from-scratch scoring engine (`src/utils/recommendations.js`) that weighs genre affinity, vote average, "movies like ones you rated highly," recency of what you've viewed, and popularity, with human-readable "why this was recommended" badges.
- **Home page** — animated hero carousel, trending/popular/top-rated/upcoming rows, curated collections, and a personalized row once you've rated or saved a few movies.
- **Movie details** — poster/backdrop, genres, runtime, rating, cast grid, trailer link, similar movies, watchlist toggle, and 5-star rating.
- **Search** — debounced as-you-type search (no request-per-keystroke) plus explicit submit, with loading/empty/error states.
- **Watchlist & ratings** — persisted to `localStorage`, consistent across every page.
- **Simulated auth** — a clean, clearly-labeled demo login/register flow backed by `localStorage`, not a real backend.
- **Graceful API-key handling** — if `VITE_TMDB_API_KEY` is missing or rejected by TMDB, the app shows a clear setup message (with a link to get a free key) instead of a blank or broken screen.
- **Loading, empty, and error states** on every async TMDB call — skeleton loaders while fetching, meaningful empty states, and retry-capable error states.
- **Accessible by design** — semantic `<header>/<nav>/<main>/<section>/<footer>`, labeled form fields, `aria-label`s on icon-only buttons, visible focus states, a skip-to-content link, and alt text throughout.
- **SEO-friendly for an SPA** — per-page `<title>`/meta description/Open Graph tags via `react-helmet-async` (e.g. a movie's own title + overview on its detail page).

## Tech Stack

- **React 18** + **Vite 5**
- **React Router v6** (with lazy-loaded, code-split routes)
- **Context API** for auth/watchlist/ratings state
- **Axios** for the TMDB API client
- **Framer Motion** for purposeful animation (hero transitions, staggered grids, hover/tap feedback)
- **Sass/SCSS** (CSS Modules) with shared variables and mixins for breakpoints
- **react-helmet-async** for per-page SEO metadata
- **lucide-react** for icons
- **localStorage** for watchlist, ratings, recently-viewed, and the demo auth session

## Project Structure

```
src/
├── components/
│   ├── layout/        # Navbar, HeroBanner, Footer, ScrollToTop
│   ├── movies/         # MovieCard, MovieRow, RecommendedRow, ReasonBadges,
│   │                    # StarRating, CollectionsGrid
│   ├── mood/            # MoodSelector
│   └── ui/               # Skeleton loaders, ErrorState, ErrorBoundary, Seo
├── hooks/
│   ├── useAuth.jsx        # Auth context: session, watchlist, ratings, recently viewed
│   ├── useTmdb.js          # Data-fetching hooks (trending/popular/discover/search)
│   ├── useRecommendations.js  # Wires the recommendation engine to live TMDB data
│   └── useDebounce.js          # Generic debounced-value hook (used by search)
├── pages/
│   ├── Home.jsx, MovieDetail.jsx, MoodPage.jsx, SearchPage.jsx,
│   ├── Auth.jsx (Login + Register), Profile.jsx, Watchlist.jsx,
│   ├── CollectionPage.jsx, TopRated.jsx, NotFound.jsx
├── styles/
│   ├── globals.scss     # Design tokens (CSS custom properties) + resets
│   ├── _variables.scss   # Sass breakpoint variables
│   └── _mixins.scss       # respond(), flex-center, line-clamp, focus-ring
├── utils/
│   ├── tmdb.js             # Centralized API client, mood/context/collection config
│   └── recommendations.js   # Pure scoring functions (no React, unit-testable)
├── App.jsx                    # Router, providers, lazy routes, error boundary
└── main.jsx                    # Entry point
```

## Environment Variables

CineMood needs one environment variable to talk to TMDB:

```
VITE_TMDB_API_KEY=
```

1. Copy the example file:
   ```bash
   cp .env.example .env
   ```
2. Get a free API key at https://www.themoviedb.org/settings/api
3. Paste it into `.env` as `VITE_TMDB_API_KEY=your_key_here`

If the key is missing or invalid, the app doesn't crash — it shows an in-app message explaining exactly what's wrong and how to fix it. **No real API key is included anywhere in this repository.**

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open http://localhost:5173.

## Production Build

```bash
npm run build
```

Outputs a production bundle to `dist/`. Preview it locally with:

```bash
npm run preview
```

## Deployment (Vercel)

This project deploys to Vercel with zero extra configuration beyond the environment variable:

1. Import the repository into Vercel (framework preset: Vite).
2. Add `VITE_TMDB_API_KEY` under Project Settings → Environment Variables.
3. Deploy.

A `vercel.json` rewrite rule is included so that direct navigation or a page refresh on any route (e.g. `/movie/27205`) correctly serves the SPA instead of a 404 — this is required for any client-side-routed React app on Vercel.

## Accessibility

- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) instead of generic `<div>`s.
- All interactive icon-only buttons (search, bookmark, close, carousel controls, sign-out) have `aria-label`s.
- Form inputs (search, login, register) have associated `<label>` elements (visually hidden where the design calls for placeholder-only fields).
- Visible focus outlines on every interactive element via `:focus-visible`.
- A "Skip to content" link for keyboard users.
- Decorative emoji/icons are marked `aria-hidden`.
- Buttons are used for actions; links are used for navigation — no clickable `<div>`s.

## SEO

Since this is a client-rendered SPA (no server-side rendering), SEO here focuses on what a client-rendered app can legitimately provide: unique, dynamic `<title>` and meta description per route (via `react-helmet-async`), Open Graph/Twitter card tags, and a descriptive `index.html` fallback. This improves browser tabs, bookmarks, and social link previews; it is **not** a substitute for server-side rendering if search-engine crawling of dynamic content is a hard requirement.

## Known Limitations

- Authentication is simulated entirely client-side via `localStorage` — there is no real backend, password hashing, or session security. This is intentional for a frontend portfolio project and is disclosed in the UI.
- The recommendation engine only has TMDB's `/discover` endpoint to draw candidates from (genre + rating + popularity signals) — it has no access to a proper collaborative-filtering dataset.
- No automated test suite is included.
