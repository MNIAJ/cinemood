# CineMood 🎬

A mood-based movie discovery application built with React and the TMDB API. Instead of browsing by genre alone, CineMood lets users pick how they feel — happy, relaxed, romantic, mind-bending, and more — and translates that into curated movie recommendations, alongside trending and top-rated browsing, full-text search, a personal watchlist, star ratings, and a taste-based recommendation engine.

**Live demo:** https://cinemood-sandy.vercel.app/
**Repository:** https://github.com/MNIAJ/Cinemood

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Accessibility](#accessibility)
- [SEO](#seo)
- [Design Decisions](#design-decisions)
- [Known Limitations](#known-limitations)
- [License](#license)

---

## Overview

CineMood is a single-page application built with React 18 and Vite. All movie data is sourced live from The Movie Database (TMDB) API — there is no static or mock movie data anywhere in the app. State that needs to persist across sessions (watchlist, ratings, viewing history, the demo user session) is stored client-side in `localStorage`, since this is a frontend-only project with no backend.

The goal of the project is to demonstrate solid, production-style React engineering: clean component architecture, proper loading/empty/error handling, responsive design, accessibility, and a maintainable styling system — rather than to build a large feature set for its own sake.

## Features

**Mood-based discovery**
Nine moods (Happy, Sad, Motivated, Romantic, Mind-Bending, Relaxed, Horror, With Friends, Family) are each mapped to a specific combination of TMDB `/discover` parameters — genre IDs, vote average thresholds, keyword filters, and runtime ranges. TMDB does not offer a native "mood" endpoint, so this mapping is implemented entirely in the application layer.

**Personalized recommendations**
A scoring engine (`src/utils/recommendations.js`) ranks candidate movies based on genre affinity derived from what the user has rated or saved, similarity to highly-rated movies, popularity, and recency of viewing activity. Each recommendation is shown with a short, human-readable reason (e.g. "Because you liked similar sci-fi films").

**Home page**
An animated hero carousel featuring trending titles, followed by horizontally scrollable rows for trending, popular, top-rated, and newly released movies, curated collections, and — once the user has rated or saved a few movies — a personalized recommendations row.

**Movie details**
Poster, backdrop, title, release date, TMDB rating, genres, runtime, overview, and cast, along with a trailer link where available, similar/recommended movies, a watchlist toggle, and a five-star rating control.

**Search**
Debounced as-you-type search that avoids firing a network request on every keystroke, with an explicit submit option, loading state, and clear empty/error states.

**Watchlist and ratings**
Users can add or remove movies from a persistent watchlist and rate movies out of five stars. Both are stored in `localStorage` and stay consistent across every page.

**Demo authentication**
A simple login/register flow backed entirely by `localStorage`. This is explicitly presented in the UI as a client-side demo and not a secure, server-backed authentication system.

**Graceful handling of API configuration issues**
If `VITE_TMDB_API_KEY` is missing or rejected by TMDB, the app does not crash or show a blank screen. Instead, it displays a clear message explaining the issue along with a link to obtain a free API key.

**Loading, empty, and error states**
Every asynchronous TMDB request has a dedicated loading skeleton, an empty state for zero results, and a retry-capable error state.

**Accessibility**
Semantic HTML landmarks, labeled form fields, `aria-label`s on icon-only controls, visible keyboard focus states, and a skip-to-content link.

**SEO metadata for a single-page application**
Per-page `<title>`, meta description, and Open Graph/Twitter card tags via `react-helmet-async`, so that browser tabs, bookmarks, and social link previews reflect the current page (for example, a movie's own title and overview on its details page).

## Tech Stack

| Category | Technology |
|---|---|
| Framework | React 18 |
| Build tool | Vite 5 |
| Routing | React Router v6 (lazy-loaded, code-split routes) |
| State management | React Context API |
| HTTP client | Axios |
| Animation | Framer Motion |
| Styling | Sass/SCSS with CSS Modules |
| SEO | react-helmet-async |
| Icons | lucide-react |
| Persistence | Browser localStorage |
| Data source | TMDB API |

## Project Structure

src/
 ├── components/
 │   ├── layout/          Navbar, HeroBanner, Footer, ScrollToTop
 │   ├── movies/           MovieCard, MovieRow, RecommendedRow, ReasonBadges,
 │   │                      StarRating, CollectionsGrid
 │   ├── mood/               MoodSelector
 │   └── ui/                   Skeleton loaders, ErrorState, ErrorBoundary, Seo
 ├── hooks/
 │   ├── useAuth.jsx            Auth context: session, watchlist, ratings, history
 │   ├── useTmdb.js               Data-fetching hooks (trending, discover, search)
 │   ├── useRecommendations.js     Connects the recommendation engine to live data
 │   └── useDebounce.js             Generic debounced-value hook used by search
 ├── pages/
 │   ├── Home.jsx, MovieDetail.jsx, MoodPage.jsx, SearchPage.jsx
 │   ├── Auth.jsx (Login + Register), Profile.jsx, Watchlist.jsx
 │   ├── CollectionPage.jsx, TopRated.jsx, NotFound.jsx
 ├── styles/
 │   ├── globals.scss          Design tokens (CSS custom properties) and resets
 │   ├── _variables.scss        Sass breakpoint variables
 │   └── _mixins.scss            Shared mixins: respond(), flex-center, line-clamp
 ├── utils/
 │   ├── tmdb.js                  Centralized API client and mood/collection config
 │   └── recommendations.js        Pure scoring functions for recommendations
 ├── App.jsx                          Router, providers, lazy routes, error boundary
 └── main.jsx                          Application entry point  


## Getting Started

### Prerequisites

- Node.js 18 or later
- A free TMDB API key: https://www.themoviedb.org/settings/api

### Installation

```bash
git clone https://github.com/MNIAJ/Cinemood.git
cd Cinemood
npm install
```

### Configuration

```bash
cp .env.example .env
```

Open `.env` and set:

VITE_TMDB_API_KEY=your_tmdb_api_key_here  


### Run locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `VITE_TMDB_API_KEY` | Yes | Your personal TMDB API key. Used for all movie data requests. |

No API key is included in this repository. If the variable is not set, the app displays an in-app configuration message rather than failing silently or showing broken data.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Builds an optimized production bundle to `dist/` |
| `npm run preview` | Serves the production build locally for verification |

## Deployment

CineMood is deployed on Vercel: **https://cinemood-sandy.vercel.app/**

To deploy your own copy:

1. Import the repository into Vercel (Vite is auto-detected as the framework).
2. Add `VITE_TMDB_API_KEY` under Project Settings → Environment Variables.
3. Deploy.

A `vercel.json` file with a catch-all rewrite rule is included so that direct navigation or a page refresh on any client-side route (for example, `/movie/27205`) correctly resolves to the application instead of returning a 404.

## Accessibility

- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) are used throughout instead of generic `<div>`s.
- All icon-only interactive elements (search, bookmark, close, carousel controls, sign-out) have descriptive `aria-label`s.
- Form inputs have associated `<label>` elements, including visually hidden labels where the design uses placeholder text.
- A visible focus outline is applied to every interactive element via `:focus-visible`.
- A "Skip to content" link is provided for keyboard users.
- Purely decorative icons and emoji are marked `aria-hidden`.
- Buttons are used for actions and links for navigation; no clickable `<div>` elements are used.

## SEO

As a client-rendered single-page application, CineMood does not use server-side rendering. SEO here is scoped to what a client-rendered app can reasonably provide: a unique, dynamic `<title>` and meta description per route, Open Graph and Twitter card metadata, and a descriptive fallback in `index.html`. This improves browser tabs, bookmarks, and social link previews. It is not a substitute for server-side rendering in scenarios where search-engine crawling of dynamic content is a strict requirement.

## Design Decisions

- **CSS Modules with Sass** were chosen over a utility-first framework to keep component styles co-located, scoped, and easy to reason about, while still enabling shared breakpoints and mixins.
- **Route-level code splitting** via `React.lazy` keeps the initial JavaScript bundle small; each page is only downloaded when the user navigates to it.
- **Debounced search** avoids firing a TMDB request on every keystroke while still supporting instant search on explicit submission.
- **A dedicated `ApiConfigError` type** distinguishes "TMDB is not configured correctly" from a generic network failure, so the error message shown to the user is always accurate and actionable.

## Known Limitations

- Authentication is simulated entirely on the client using `localStorage`. There is no real backend, password hashing, or session security, and this is intentional for a frontend-focused project.
- The recommendation engine is limited to the signals available through TMDB's `/discover` endpoint (genre, rating, popularity, keywords) and does not use a collaborative-filtering dataset.
- No automated test suite is currently included.