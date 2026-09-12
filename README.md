# CineMood 🎬

A mood-based movie discovery app. Pick how you feel — happy, relaxed, mind-bending, romantic — and CineMood turns it into real TMDB queries, alongside trending/top-rated browsing, search, a watchlist, star ratings, and a lightweight taste-based recommendation engine.

Live demo: _add your Vercel link here_

## Features

- **Mood-based discovery** — 9 moods mapped to TMDB `/discover` parameters (genres, vote average, keywords, runtime)
- **Personalized recommendations** — a scoring engine that weighs genre affinity, rating patterns, and viewing history, with "why this was recommended" badges
- **Home page** — animated hero carousel, trending/popular/top-rated/upcoming rows, curated collections
- **Movie details** — full metadata, cast, trailer link, similar movies, watchlist + rating actions
- **Debounced search** — as-you-type with no request-per-keystroke
- **Watchlist & ratings** — persisted locally, consistent across the app
- **Demo authentication** — a clean login/register flow (client-side only, clearly labeled)
- **Graceful API-key handling** — missing/invalid TMDB keys show a helpful setup message instead of a broken screen
- **Loading, empty, and error states** on every async call
- **Accessible** — semantic landmarks, labeled fields, aria-labels, visible focus states, skip-to-content link
- **SEO-friendly** — per-page titles/meta/Open Graph via `react-helmet-async`

## Tech Stack

- React 18 + Vite 5
- React Router v6 (lazy-loaded, code-split routes)
- Context API for auth/watchlist/ratings
- Axios for the TMDB client
- Framer Motion for animation
- Sass/SCSS (CSS Modules) with shared variables and mixins
- react-helmet-async for SEO
- lucide-react for icons

## Project Structure

\`\`\`
src/
├── components/
│   ├── layout/    # Navbar, HeroBanner, Footer, ScrollToTop
│   ├── movies/     # MovieCard, MovieRow, RecommendedRow, StarRating, CollectionsGrid
│   ├── mood/        # MoodSelector
│   └── ui/            # Skeleton, ErrorState, ErrorBoundary, Seo
├── hooks/            # useAuth, useTmdb, useRecommendations, useDebounce
├── pages/            # Home, MovieDetail, MoodPage, SearchPage, Auth, Profile,
│                     # Watchlist, CollectionPage, TopRated, NotFound
├── styles/           # globals.scss, _variables.scss, _mixins.scss
├── utils/            # tmdb.js (API client + config), recommendations.js
├── App.jsx
└── main.jsx
\`\`\`

## Getting Started

\`\`\`bash
npm install
cp .env.example .env
\`\`\`

Add your free TMDB API key (https://www.themoviedb.org/settings/api) to `.env`:

\`\`\`
VITE_TMDB_API_KEY=your_key_here
\`\`\`

\`\`\`bash
npm run dev
\`\`\`

Open http://localhost:5173

## Production Build

\`\`\`bash
npm run build
npm run preview
\`\`\`

## Deployment

Deploys to Vercel with zero extra config beyond the environment variable:

1. Import the repo into Vercel (framework preset: Vite)
2. Add `VITE_TMDB_API_KEY` under Project Settings → Environment Variables
3. Deploy

`vercel.json` includes a rewrite rule so direct navigation and page refreshes on any route (e.g. `/movie/27205`) work correctly.

## Accessibility

Semantic landmarks, labeled form fields, aria-labels on icon-only buttons, visible focus rings, a skip-to-content link, and alt text throughout.

## Known Limitations

- Authentication is simulated client-side via `localStorage` — no real backend or session security
- Recommendations are drawn only from TMDB's `/discover` signals, not a collaborative-filtering dataset
- No automated test suite yet

## License

MIT