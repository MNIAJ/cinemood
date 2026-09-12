import { useState, useEffect, useCallback } from 'react';
import { api } from '../utils/tmdb';

// Normalizes any thrown error into a shape components can render directly,
// distinguishing "TMDB isn't configured" from a generic network/API failure.
function normalizeError(err) {
  if (!err) return null;
  return {
    isConfigError: Boolean(err.isConfigError),
    message: err.isConfigError
      ? err.message
      : 'Something went wrong loading movies from TMDB. Please try again.',
  };
}

export function useFetch(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchFn()
      .then(res => { if (!cancelled) setData(res.data); })
      .catch(err => { if (!cancelled) setError(normalizeError(err)); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadToken]);

  const retry = useCallback(() => setReloadToken(t => t + 1), []);

  return { data, loading, error, retry };
}

export function useMovieDetails(id) {
  return useFetch(() => api.details(id), [id]);
}

export function useTrending() {
  return useFetch(() => api.trending('week'), []);
}

export function usePopular(page = 1) {
  return useFetch(() => api.popular(page), [page]);
}

export function useDiscover(params) {
  const key = JSON.stringify(params);
  return useFetch(() => api.discover(params), [key]);
}

export function useSearch(query) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = useCallback(async (q) => {
    if (!q.trim()) { setResults([]); setError(null); return; }
    setLoading(true);
    setError(null);
    try {
      const res = await api.search(q);
      setResults(res.data.results || []);
    } catch (e) {
      setResults([]);
      setError(normalizeError(e));
    } finally {
      setLoading(false);
    }
  }, []);

  return { results, loading, search, error };
}
