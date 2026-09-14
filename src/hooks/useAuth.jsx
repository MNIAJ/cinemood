import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

const MAX_RECENT = 20; // keep last 20 viewed movies

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [ratings, setRatings] = useState({});
  const [favoriteGenres, setFavoriteGenres] = useState([]);
  const [recentlyWatched, setRecentlyWatched] = useState([]);

  // Load all persisted state on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('cinemood_user');
      const storedWatchlist = localStorage.getItem('cinemood_watchlist');
      const storedRatings = localStorage.getItem('cinemood_ratings');
      const storedGenres = localStorage.getItem('cinemood_genres');
      const storedRecent = localStorage.getItem('cinemood_recent');
      if (stored) setUser(JSON.parse(stored));
      if (storedWatchlist) setWatchlist(JSON.parse(storedWatchlist));
      if (storedRatings) setRatings(JSON.parse(storedRatings));
      if (storedGenres) setFavoriteGenres(JSON.parse(storedGenres));
      if (storedRecent) setRecentlyWatched(JSON.parse(storedRecent));
    } catch (e) {}
  }, []);

  const login = useCallback((email, password) => {
    const userData = {
      id: 'demo-user',
      email,
      name: email.split('@')[0],
      avatar: null,
      joinedAt: new Date().toISOString(),
    };
    setUser(userData);
    localStorage.setItem('cinemood_user', JSON.stringify(userData));
    return userData;
  }, []);

  const register = useCallback((email, password, name) => {
    const userData = {
      id: `user-${Date.now()}`,
      email,
      name,
      avatar: null,
      joinedAt: new Date().toISOString(),
    };
    setUser(userData);
    localStorage.setItem('cinemood_user', JSON.stringify(userData));
    return userData;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('cinemood_user');
  }, []);

  // ── Watchlist ──────────────────────────────────────────────────────────────
  const addToWatchlist = useCallback((movie) => {
    setWatchlist(prev => {
      if (prev.find(m => m.id === movie.id)) return prev;
      const updated = [...prev, { ...movie, savedAt: new Date().toISOString() }];
      localStorage.setItem('cinemood_watchlist', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const removeFromWatchlist = useCallback((movieId) => {
    setWatchlist(prev => {
      const updated = prev.filter(m => m.id !== movieId);
      localStorage.setItem('cinemood_watchlist', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isInWatchlist = useCallback((movieId) => {
    return watchlist.some(m => m.id === movieId);
  }, [watchlist]);


  // ── Ratings ────────────────────────────────────────────────────────────────
  // Takes the full movie object (not just an id) and stores a snapshot of it
  // alongside the rating. Previously this only stored { stars, ratedAt },
  // so a rated movie that wasn't also watchlisted had no title/poster/genres
  // anywhere — invisible on Profile, and invisible to the rec engine, which
  // needs genre_ids to do anything with a rating.
  const rateMovie = useCallback((movie, stars) => {
    setRatings(prev => {
      const updated = {
        ...prev,
        [movie.id]: {
          id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path,
          vote_average: movie.vote_average,
          // Movie-details responses use `genres: [{id, name}]`; list/discover
          // responses use `genre_ids: [id]`. Normalize to genre_ids either way.
          genre_ids: movie.genre_ids || movie.genres?.map(g => g.id) || [],
          stars,
          ratedAt: new Date().toISOString(),
        },
      };
      localStorage.setItem('cinemood_ratings', JSON.stringify(updated));
      return updated;
    });
  }, []);

  
  // ── Recently Watched ───────────────────────────────────────────────────────
  /**
   * logView: called by MovieDetail when a user opens a movie.
   * Stores a lightweight movie object (id, title, genre_ids, poster_path).
   * Deduplicates: if already in list, moves it to the front (most recent).
   * Caps at MAX_RECENT entries.
   */
  const logView = useCallback((movie) => {
    const snapshot = {
      id: movie.id,
      title: movie.title,
      genre_ids: movie.genre_ids || movie.genres?.map(g => g.id) || [],
      poster_path: movie.poster_path,
      vote_average: movie.vote_average,
      viewedAt: new Date().toISOString(),
    };

    setRecentlyWatched(prev => {
      const filtered = prev.filter(m => m.id !== movie.id); // remove if exists
      const updated = [snapshot, ...filtered].slice(0, MAX_RECENT); // prepend, cap
      localStorage.setItem('cinemood_recent', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // ── Computed stats ─────────────────────────────────────────────────────────
  const stats = {
    totalRated: Object.keys(ratings).length,
    avgRating: Object.keys(ratings).length
      ? (Object.values(ratings).reduce((s, r) => s + r.stars, 0) / Object.keys(ratings).length).toFixed(1)
      : 0,
    watchlistCount: watchlist.length,
    recentCount: recentlyWatched.length,
  };

  return (
    <AuthContext.Provider value={{
      user, login, register, logout,
      watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist,
      ratings, rateMovie,
      favoriteGenres, setFavoriteGenres,
      recentlyWatched, logView,
      stats,
    }}>
      {children}
    </AuthContext.Provider>
  );
}
