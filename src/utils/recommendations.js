/**
 * CineMood Recommendation Engine
 *
 * Pure functions — no React, no side effects, no API calls.
 * Input: user profile data + a pool of candidate movies
 * Output: scored + sorted movies with explanation reasons
 *
 * Scoring formula (total max = 1.0):
 *   Genre match        → up to 0.35  (highest weight — personal taste)
 *   Vote average       → up to 0.20  (quality signal)
 *   Ratings similarity → up to 0.20  (collaborative-style: did you rate similar movies highly?)
 *   Recency boost      → up to 0.15  (based on recently viewed genres)
 *   Popularity         → up to 0.10  (tiebreaker)
 */

// ─── Weight constants ─────────────────────────────────────────────────────────
const WEIGHTS = {
  genre: 0.35,
  voteAverage: 0.20,
  ratingsSimilarity: 0.20,
  recency: 0.15,
  popularity: 0.10,
};

// ─── Genre preference extractor ──────────────────────────────────────────────
/**
 * Build a genre frequency map from user's rated and watchlisted movies.
 * Higher-rated movies contribute more weight to their genres.
 *
 * Returns: { [genreId]: weight (0–1) }
 */
export function buildGenreProfile(watchlist = [], ratings = {}) {
  const genreWeights = {};
  let totalWeight = 0;

  // Process watchlisted movies — base weight 1
  watchlist.forEach(movie => {
    const genres = movie.genre_ids || [];
    const userRating = ratings[movie.id]?.stars;
    // If rated, weight by rating (1–5 → 0.5–1.5 multiplier). If not rated, weight = 1.
    const ratingMultiplier = userRating ? (userRating / 5) * 1.5 : 1;

    genres.forEach(gid => {
      genreWeights[gid] = (genreWeights[gid] || 0) + ratingMultiplier;
      totalWeight += ratingMultiplier;
    });
  });

  // Normalize to 0–1
  if (totalWeight === 0) return {};
  Object.keys(genreWeights).forEach(gid => {
    genreWeights[gid] = genreWeights[gid] / totalWeight;
  });

  return genreWeights;
}

// ─── Recency profile ─────────────────────────────────────────────────────────
/**
 * Build a genre weight map from recently viewed movies.
 * More recent views get higher weight (exponential decay).
 *
 * Returns: { [genreId]: weight (0–1) }
 */
export function buildRecencyProfile(recentlyWatched = []) {
  const genreWeights = {};
  let totalWeight = 0;

  recentlyWatched.forEach((movie, index) => {
    // Exponential decay: most recent = weight 1, each step back = * 0.75
    const decayWeight = Math.pow(0.75, index);
    const genres = movie.genre_ids || [];

    genres.forEach(gid => {
      genreWeights[gid] = (genreWeights[gid] || 0) + decayWeight;
      totalWeight += decayWeight;
    });
  });

  if (totalWeight === 0) return {};
  Object.keys(genreWeights).forEach(gid => {
    genreWeights[gid] = genreWeights[gid] / totalWeight;
  });

  return genreWeights;
}

// ─── Ratings similarity ───────────────────────────────────────────────────────
/**
 * Check if this candidate movie's genres overlap with genres the user
 * has given HIGH ratings (4+ stars). Returns a 0–1 score.
 */
export function ratingsSimilarityScore(movie, watchlist = [], ratings = {}) {
  // Find genres the user consistently rates highly
  const highlyRatedGenres = new Set();
  watchlist.forEach(m => {
    const r = ratings[m.id]?.stars;
    if (r && r >= 4) {
      (m.genre_ids || []).forEach(g => highlyRatedGenres.add(g));
    }
  });

  if (highlyRatedGenres.size === 0) return 0;

  const movieGenres = movie.genre_ids || [];
  const overlap = movieGenres.filter(g => highlyRatedGenres.has(g)).length;
  return Math.min(overlap / Math.max(movieGenres.length, 1), 1);
}

// ─── Core scoring function ────────────────────────────────────────────────────
/**
 * Score a single movie against the user's profile.
 * Returns { score, reasons } where reasons is an array of human-readable strings.
 */
export function scoreMovie(movie, userProfile) {
  const {
    genreProfile = {},
    recencyProfile = {},
    watchlist = [],
    ratings = {},
    watchedIds = new Set(),
  } = userProfile;

  // Skip already-watchlisted or already-viewed movies
  if (watchedIds.has(movie.id)) return { score: -1, reasons: [] };

  const reasons = [];
  let score = 0;

  // ── 1. Genre match score ──────────────────────────────────────────────────
  const movieGenres = movie.genre_ids || [];
  let genreScore = 0;
  let topMatchedGenre = null;
  let topMatchWeight = 0;

  movieGenres.forEach(gid => {
    const w = genreProfile[gid] || 0;
    genreScore += w;
    if (w > topMatchWeight) {
      topMatchWeight = w;
      topMatchedGenre = gid;
    }
  });

  // Normalize: max possible = sum of top N genre weights (N = movie genre count)
  const sortedWeights = Object.values(genreProfile).sort((a, b) => b - a);
  const maxPossible = sortedWeights.slice(0, movieGenres.length).reduce((s, w) => s + w, 0) || 1;
  const normalizedGenre = Math.min(genreScore / maxPossible, 1);

  score += normalizedGenre * WEIGHTS.genre;

  if (normalizedGenre > 0.3 && topMatchedGenre) {
    reasons.push({ type: 'genre', genreId: topMatchedGenre });
  }

  // ── 2. Vote average score ─────────────────────────────────────────────────
  const voteScore = Math.max(0, ((movie.vote_average || 0) - 5) / 5); // 5–10 maps to 0–1
  score += voteScore * WEIGHTS.voteAverage;

  if (movie.vote_average >= 7.5) {
    reasons.push({ type: 'rating', value: movie.vote_average });
  }

  // ── 3. Ratings similarity score ───────────────────────────────────────────
  const simScore = ratingsSimilarityScore(movie, watchlist, ratings);
  score += simScore * WEIGHTS.ratingsSimilarity;

  if (simScore > 0.4) {
    // Find a specific highly-rated movie that shares a genre
    const sharedGenres = new Set(movieGenres);
    const inspiredBy = watchlist.find(m =>
      (ratings[m.id]?.stars || 0) >= 4 &&
      (m.genre_ids || []).some(g => sharedGenres.has(g))
    );
    if (inspiredBy) {
      reasons.push({ type: 'liked', movie: inspiredBy });
    }
  }

  // ── 4. Recency boost ──────────────────────────────────────────────────────
  let recencyScore = 0;
  movieGenres.forEach(gid => {
    recencyScore += recencyProfile[gid] || 0;
  });
  recencyScore = Math.min(recencyScore, 1);
  score += recencyScore * WEIGHTS.recency;

  if (recencyScore > 0.35) {
    reasons.push({ type: 'recent' });
  }

  // ── 5. Popularity score ───────────────────────────────────────────────────
  const popScore = Math.min((movie.popularity || 0) / 300, 1);
  score += popScore * WEIGHTS.popularity;

  if (movie.popularity > 200 && reasons.length === 0) {
    reasons.push({ type: 'popular' });
  }

  return { score, reasons };
}

// ─── Batch scoring ────────────────────────────────────────────────────────────
/**
 * Score an array of movies and return them sorted best-first.
 * Filters out already-watched/watchlisted movies.
 */
export function rankMovies(movies, userProfile) {
  return movies
    .map(movie => ({ movie, ...scoreMovie(movie, userProfile) }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score);
}

// ─── Genre label lookup ───────────────────────────────────────────────────────
// TMDB genre IDs → human readable names (static, no API call needed)
export const GENRE_NAMES = {
  28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
  80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family',
  14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music',
  9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi', 10770: 'TV Movie',
  53: 'Thriller', 10752: 'War', 37: 'Western',
};

// ─── Top genres from profile ──────────────────────────────────────────────────
/**
 * Return top N genre names sorted by weight.
 */
export function topGenres(genreProfile, n = 5) {
  return Object.entries(genreProfile)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([id, weight]) => ({
      id: Number(id),
      name: GENRE_NAMES[id] || 'Unknown',
      weight,
      percent: Math.round(weight * 100),
    }));
}

// ─── Reason → human string ────────────────────────────────────────────────────
export function reasonToText(reason, genreProfile) {
  switch (reason.type) {
    case 'genre':
      return `Matches your love of ${GENRE_NAMES[reason.genreId] || 'this genre'}`;
    case 'rating':
      return `Highly rated (${reason.value.toFixed(1)}/10)`;
    case 'liked':
      return `Because you liked ${reason.movie.title}`;
    case 'recent':
      return 'Similar to what you recently watched';
    case 'popular':
      return 'Trending with a large audience';
    default:
      return 'Recommended for you';
  }
}
