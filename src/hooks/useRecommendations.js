import { useState, useEffect, useMemo } from 'react';
import { useAuth } from './useAuth';
import { api } from '../utils/tmdb';
import {
  buildGenreProfile,
  buildRecencyProfile,
  rankMovies,
  topGenres,
} from '../utils/recommendations';

/**
 * useRecommendations
 *
 * Orchestrates the recommendation engine:
 * 1. Reads user data from AuthContext (watchlist, ratings, recentlyWatched)
 * 2. Builds genre and recency profiles
 * 3. Fetches candidate movies from TMDB based on top genres
 * 4. Scores and ranks them
 * 5. Returns ranked movies with reasons + top genre info
 *
 * Only runs when the user has enough data (≥1 watchlist item or ≥1 rating).
 */
export function useRecommendations() {
  const { watchlist, ratings, recentlyWatched } = useAuth();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);

  // Build profiles — memoized so they only recompute when inputs change
  const genreProfile = useMemo(
    () => buildGenreProfile(watchlist, ratings),
    [watchlist, ratings]
  );

  const recencyProfile = useMemo(
    () => buildRecencyProfile(recentlyWatched),
    [recentlyWatched]
  );

  const hasEnoughData = watchlist.length > 0 || Object.keys(ratings).length > 0;

  // Fetch candidate movies from TMDB based on user's top genres
  useEffect(() => {
    if (!hasEnoughData) return;

    const userTopGenres = topGenres(genreProfile, 3);
    if (userTopGenres.length === 0) return;

    setLoading(true);

    // Fetch movies for top 2 genres in parallel — gives a rich candidate pool
    const topGenreIds = userTopGenres.slice(0, 2).map(g => g.id);

    Promise.all(
      topGenreIds.map(genreId =>
        api.discover({
          with_genres: genreId,
          'vote_average.gte': 6.5,
          'vote_count.gte': 200,
          sort_by: 'popularity.desc',
          page: Math.floor(Math.random() * 3) + 1, // slight randomness for variety
        })
      )
    )
      .then(responses => {
        // Merge all results, deduplicate by id
        const allMovies = responses.flatMap(r => r.data.results || []);
        const seen = new Set();
        const unique = allMovies.filter(m => {
          if (seen.has(m.id)) return false;
          seen.add(m.id);
          return true;
        });
        setCandidates(unique);
      })
      .catch(() => setCandidates([]))
      .finally(() => setLoading(false));
  }, [JSON.stringify(genreProfile), hasEnoughData]);

  // Build the set of IDs to exclude (already watchlisted or viewed)
  const watchedIds = useMemo(() => {
    const ids = new Set(watchlist.map(m => m.id));
    recentlyWatched.forEach(m => ids.add(m.id));
    return ids;
  }, [watchlist, recentlyWatched]);

  // Score and rank candidates
  const ranked = useMemo(() => {
    if (candidates.length === 0) return [];
    return rankMovies(candidates, {
      genreProfile,
      recencyProfile,
      watchlist,
      ratings,
      watchedIds,
    }).slice(0, 20); // top 20
  }, [candidates, genreProfile, recencyProfile, watchlist, ratings, watchedIds]);

  return {
    recommendations: ranked,       // [{ movie, score, reasons }]
    loading,
    hasEnoughData,
    genreProfile,
    topUserGenres: topGenres(genreProfile, 5),
  };
}
