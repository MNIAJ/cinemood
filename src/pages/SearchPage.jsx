import { useEffect, useId, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useSearch } from '../hooks/useTmdb';
import { useDebouncedValue } from '../hooks/useDebounce';
import MovieCard from '../components/movies/MovieCard';
import { MovieCardSkeleton } from '../components/ui/Skeleton';
import ErrorState from '../components/ui/ErrorState';
import Seo from '../components/ui/Seo';
import styles from './SearchPage.module.scss';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [inputVal, setInputVal] = useState(query);
  const { results, loading, search, error } = useSearch(query);
  const inputId = useId();

  // Debounce the URL update so we don't fire a request on every keystroke,
  // while still letting the person hit Enter / Search for an instant result.
  const debouncedInput = useDebouncedValue(inputVal, 450);

  useEffect(() => {
    if (query) search(query);
  }, [query]);

  useEffect(() => {
    const trimmed = debouncedInput.trim();
    if (trimmed && trimmed !== query) {
      setSearchParams({ q: trimmed }, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedInput]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputVal.trim()) setSearchParams({ q: inputVal.trim() });
  };

  const handleClear = () => {
    setInputVal('');
    setSearchParams({});
  };

  return (
    <main className={styles.page}>
      <Seo title={query ? `Search: ${query}` : 'Search'} />
      <div className={styles.container}>
        <motion.div
          className={styles.searchWrap}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <form onSubmit={handleSubmit} className={styles.form} role="search">
            <Search size={20} className={styles.icon} aria-hidden="true" />
            <label htmlFor={inputId} className="sr-only">Search movies, directors, titles</label>
            <input
              id={inputId}
              type="text"
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              placeholder="Search movies, directors, titles..."
              className={styles.input}
              autoFocus
            />
            {inputVal && (
              <button type="button" className={styles.clearBtn} onClick={handleClear} aria-label="Clear search">
                <X size={16} />
              </button>
            )}
            <button type="submit" className={styles.submit}>Search</button>
          </form>
        </motion.div>

        {query && !error && (
          <p className={styles.resultInfo} aria-live="polite">
            {loading ? 'Searching...' : `${results.length} results for "${query}"`}
          </p>
        )}

        {error ? (
          <ErrorState error={error} onRetry={() => search(query)} />
        ) : (
          <>
            <div className={styles.grid}>
              {loading
                ? Array.from({ length: 8 }).map((_, i) => <MovieCardSkeleton key={i} />)
                : results.map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)
              }
            </div>

            {!loading && !results.length && query && (
              <div className={styles.empty}>
                <span aria-hidden="true">🎬</span>
                <p>No movies found for "{query}"</p>
                <span className={styles.emptySub}>Try a different search term</span>
              </div>
            )}

            {!query && (
              <div className={styles.empty}>
                <span aria-hidden="true">🔍</span>
                <p>Search for a movie to get started</p>
                <span className={styles.emptySub}>Try a title, actor, or director</span>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
