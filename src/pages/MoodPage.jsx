import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDiscover } from '../hooks/useTmdb';
import { MOOD_MAP, CONTEXT_MAP } from '../utils/tmdb';
import MovieCard from '../components/movies/MovieCard';
import MoodSelector from '../components/mood/MoodSelector';
import { MovieCardSkeleton } from '../components/ui/Skeleton';
import ErrorState from '../components/ui/ErrorState';
import Seo from '../components/ui/Seo';
import styles from './MoodPage.module.scss';

export default function MoodPage() {
  const { moodKey } = useParams();
  const [activeContext, setActiveContext] = useState(null);
  const mood = MOOD_MAP[moodKey];
  const { data, loading, error, retry } = useDiscover(mood?.params || {});

  const movies = data?.results || [];

  if (!mood) {
    return (
      <main className={styles.page}>
        <Seo title="Pick Your Mood" />
        <div className={styles.container}>
          <MoodSelector />
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <Seo title={`${mood.label} Movies`} description={mood.description} />

      {/* Mood hero */}
      <div className={styles.moodHero} style={{ '--mood-color': mood.color, '--mood-glow': mood.glow }}>
        <div className={styles.moodHeroGlow} aria-hidden="true" />
        <motion.div
          className={styles.moodHeroContent}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className={styles.moodEmoji} aria-hidden="true">{mood.emoji}</span>
          <h1 className={styles.moodTitle}>{mood.label}</h1>
          <p className={styles.moodDesc}>{mood.description}</p>
        </motion.div>
      </div>

      <div className={styles.container}>
        {/* Context selector */}
        <div className={styles.contextRow} role="group" aria-label="Viewing context">
          <span className={styles.contextLabel}>Viewing context:</span>
          {Object.entries(CONTEXT_MAP).map(([key, ctx]) => (
            <button
              key={key}
              className={`${styles.contextChip} ${activeContext === key ? styles.chipActive : ''}`}
              onClick={() => setActiveContext(activeContext === key ? null : key)}
              aria-pressed={activeContext === key}
            >
              <span aria-hidden="true">{ctx.icon}</span> {ctx.label}
            </button>
          ))}
        </div>

        {/* All moods row */}
        <nav className={styles.moodSwitcher} aria-label="Switch mood">
          {Object.entries(MOOD_MAP).map(([key, m]) => (
            <Link
              key={key}
              to={`/mood/${key}`}
              className={`${styles.moodChip} ${key === moodKey ? styles.moodChipActive : ''}`}
              style={{ '--mc': m.color }}
              aria-current={key === moodKey ? 'page' : undefined}
            >
              <span aria-hidden="true">{m.emoji}</span> {m.label}
            </Link>
          ))}
        </nav>

        {/* Results count */}
        {!loading && !error && movies.length > 0 && (
          <p className={styles.resultCount}>
            {movies.length} films curated for your mood
          </p>
        )}

        {error ? (
          <ErrorState error={error} onRetry={retry} />
        ) : (
          <div className={styles.grid}>
            {loading
              ? Array.from({ length: 12 }).map((_, i) => <MovieCardSkeleton key={i} />)
              : movies.map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)
            }
          </div>
        )}
      </div>
    </main>
  );
}
