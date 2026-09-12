# CineMood 🎬

CineMood is a movie discovery application built with React and the TMDB API. It helps users discover movies based on their mood, explore trending and highly rated titles, search the TMDB catalog, manage a personal watchlist, rate movies, and receive lightweight taste-based recommendations.

The application focuses on a clean, responsive, and accessible browsing experience while demonstrating modern React patterns, reusable components, client-side state management, API integration, and route-based code splitting.

**Live Demo:** Not deployed yet

## Features

### Movie Discovery

- Mood-based discovery with nine curated moods
- Mood selections translated into TMDB discovery parameters
- Trending, popular, top-rated, and upcoming movie sections
- Curated movie collections
- Dedicated top-rated movie page
- Movie detail pages with metadata, cast, trailers, similar movies, and ratings

### Search

- Debounced movie search
- Search results update without triggering a request for every keystroke
- Loading, empty, and error states

### Watchlist and Ratings

- Add and remove movies from a personal watchlist
- Rate movies using a star-based rating interface
- Watchlist and ratings persist using browser local storage

### Recommendations

- Lightweight recommendation engine based on the user's local viewing activity
- Considers genre preferences, rating patterns, and watchlist history
- Displays contextual explanation badges showing why a movie was recommended

### Authentication

- Client-side demonstration authentication flow
- Login and registration interfaces
- Profile page
- Authentication state persisted locally

> Authentication is intentionally implemented as a frontend demonstration. It does not provide real account security, server-side sessions, password storage, or production authentication.

### User Experience

- Responsive layout for desktop and mobile
- Animated hero carousel and UI transitions
- Skeleton loading states
- Dedicated error and empty states
- Runtime error boundary
- Scroll restoration between routes
- Graceful handling of missing or invalid TMDB API keys

### Accessibility

- Semantic HTML and landmarks
- Labeled form controls
- Accessible icon buttons
- ARIA attributes where appropriate
- Visible keyboard focus states
- Skip-to-content navigation
- Alternative text for images
- Keyboard-friendly interactions

### SEO

- Per-page document titles and metadata
- Open Graph metadata
- Route-specific SEO configuration using `react-helmet-async`

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI development |
| Vite 5 | Development server and build tooling |
| React Router v6 | Client-side routing |
| Axios | TMDB API requests |
| Context API | Authentication, watchlist, and rating state |
| Framer Motion | Animations and transitions |
| Sass / SCSS | Styling and design tokens |
| CSS Modules | Component-scoped styles |
| react-helmet-async | SEO metadata |
| lucide-react | Interface icons |
| TMDB API | Movie data and discovery |

## Project Structure

```text
src/
├── components/
│   ├── layout/
│   │   ├── Navbar
│   │   ├── HeroBanner
│   │   ├── Footer
│   │   └── ScrollToTop
│   ├── movies/
│   │   ├── MovieCard
│   │   ├── MovieRow
│   │   ├── RecommendedRow
│   │   ├── StarRating
│   │   └── CollectionsGrid
│   ├── mood/
│   │   └── MoodSelector
│   └── ui/
│       ├── Skeleton
│       ├── ErrorState
│       ├── ErrorBoundary
│       └── Seo
├── hooks/
│   ├── useAuth
│   ├── useTmdb
│   ├── useRecommendations
│   └── useDebounce
├── pages/
│   ├── Home
│   ├── MovieDetail
│   ├── MoodPage
│   ├── SearchPage
│   ├── Auth
│   ├── Profile
│   ├── Watchlist
│   ├── CollectionPage
│   ├── TopRated
│   └── NotFound
├── styles/
│   ├── globals.scss
│   ├── _variables.scss
│   └── _mixins.scss
├── utils/
│   ├── tmdb.js
│   └── recommendations.js
├── App.jsx
└── main.jsx
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- A free TMDB API key

### Installation

Clone the repository and install the dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env
```

On Windows PowerShell, you can use:

```powershell
Copy-Item .env.example .env
```

Add your TMDB API key to `.env`:

```env
VITE_TMDB_API_KEY=your_key_here
```

A TMDB API key can be obtained from the API settings section of your TMDB account.

### Start the Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

CineMood is configured for deployment on Vercel.

The repository includes a `vercel.json` rewrite configuration so that client-side routes continue to work correctly when users directly visit or refresh URLs such as:

```text
/movie/27205
```

### Deploying to Vercel

1. Push the project to GitHub.
2. Create or sign in to a Vercel account.
3. Import the CineMood GitHub repository.
4. Vercel should automatically detect the project as a Vite application.
5. Add the following environment variable in the Vercel project settings:

```text
VITE_TMDB_API_KEY
```

6. Set its value to your TMDB API key.
7. Deploy the project.

After deployment, Vercel will provide a production URL that can be added to the `Live Demo` section at the top of this README.

## Environment Variables

The application currently requires:

```env
VITE_TMDB_API_KEY=your_key_here
```

The `.env` file should not be committed to the repository.

Only the example configuration should be committed:

```text
.env.example
```

## Architecture

CineMood separates API communication, application state, reusable UI components, pages, and recommendation logic into dedicated modules.

The main architectural areas are:

- `utils/tmdb.js` — TMDB API client and request configuration
- `hooks/` — reusable data-fetching and application hooks
- `components/` — reusable presentation and UI components
- `pages/` — route-level views
- `utils/recommendations.js` — recommendation scoring logic
- `styles/` — global styles, design tokens, and shared Sass utilities

Routes are lazy-loaded where appropriate to reduce the initial JavaScript payload.

## Recommendation System

CineMood includes a lightweight client-side recommendation system rather than a machine-learning or collaborative-filtering model.

Recommendations are generated using signals such as:

- Genres associated with movies the user has interacted with
- User ratings
- Watchlist activity
- TMDB rating information
- Movie discovery metadata

The recommendation interface also provides reason badges to make the recommendation logic more transparent to the user.

## Data and API

Movie information is provided by The Movie Database (TMDB).

CineMood uses TMDB for information including:

- Movie metadata
- Posters and backdrops
- Trending movies
- Popular movies
- Top-rated movies
- Search results
- Cast information
- Similar movies
- Discovery filters

CineMood is not affiliated with or endorsed by TMDB.

## Accessibility

Accessibility was considered throughout the application, including:

- Semantic page structure
- Keyboard navigation
- Visible focus states
- Form labels
- Accessible icon buttons
- ARIA attributes where required
- Skip-to-content navigation
- Image alternative text
- Loading and error feedback

## Known Limitations

- Authentication is client-side only and uses local storage.
- There is no backend or secure user account system.
- User data is not synchronized between devices.
- Recommendations are heuristic-based rather than machine-learning-based.
- Watchlist and rating data are stored locally in the browser.
- There is currently no automated test suite.
- The TMDB API key must be configured before movie data can be loaded.

## Future Improvements

Potential future improvements include:

- Real user authentication and server-side sessions
- Cloud-based watchlists and ratings
- Cross-device synchronization
- Automated unit and integration tests
- More advanced recommendation algorithms
- Improved filtering and sorting
- Pagination and infinite scrolling
- Social sharing features
- User reviews and comments
- Progressive Web App support
