import { AlertTriangle, KeyRound, RefreshCw } from 'lucide-react';
import styles from './ErrorState.module.scss';

/**
 * ErrorState
 *
 * Shown in place of movie data whenever a TMDB request fails.
 * Distinguishes a missing/invalid API key (a setup problem, common in a
 * freshly-cloned portfolio project) from a generic network/API error, and
 * gives the visitor something actionable rather than a blank section.
 */
export default function ErrorState({ error, onRetry, compact = false }) {
  const isConfigError = error?.isConfigError;

  return (
    <div className={`${styles.wrap} ${compact ? styles.compact : ''}`} role="alert">
      <span className={styles.icon}>
        {isConfigError ? <KeyRound size={compact ? 22 : 32} /> : <AlertTriangle size={compact ? 22 : 32} />}
      </span>
      <p className={styles.title}>
        {isConfigError ? 'TMDB API key not configured' : "Couldn't load movies"}
      </p>
      <p className={styles.message}>
        {isConfigError
          ? 'Add your free TMDB API key to a .env file as VITE_TMDB_API_KEY, then restart the dev server.'
          : (error?.message || 'Something went wrong. Please try again.')}
      </p>
      {isConfigError && (
        <a
          className={styles.link}
          href="https://www.themoviedb.org/settings/api"
          target="_blank"
          rel="noreferrer"
        >
          Get a free TMDB API key →
        </a>
      )}
      {onRetry && !isConfigError && (
        <button className={styles.retryBtn} onClick={onRetry}>
          <RefreshCw size={14} />
          Try again
        </button>
      )}
    </div>
  );
}
