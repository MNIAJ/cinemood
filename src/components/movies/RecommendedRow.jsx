import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Bookmark, BookmarkCheck } from 'lucide-react';
import { imgUrl } from '../../utils/tmdb';
import { useAuth } from '../../hooks/useAuth';
import ReasonBadges from './ReasonBadges';
import { MovieCardSkeleton } from '../ui/Skeleton';
import styles from './RecommendedRow.module.scss';

/**
 * RecommendedRow
 *
 * A specialised carousel for recommendations.
 * Each card shows the movie + the reasons it was recommended.
 * Distinct from the generic MovieRow to keep MovieRow simple.
 *
 * Props:
 *   title        — section heading
 *   ranked       — array of { movie, score, reasons } from useRecommendations
 *   loading      — boolean
 *   emptyMessage — what to show when user has no data yet
 */
export default function RecommendedRow({ title, ranked = [], loading, emptyMessage }) {
  const scrollRef = useRef(null);
  const { isInWatchlist, addToWatchlist, removeFromWatchlist, user } = useAuth();

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 700, behavior: 'smooth' });
  };

  if (!loading && ranked.length === 0 && emptyMessage) {
    return (
      <section className={styles.section}>
        <h2 className={styles.title}><span className={styles.accent} />  {title}</h2>
        <div className={styles.empty}>{emptyMessage}</div>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.titleWrap}>
          <span className={styles.accentBar} />
          <div>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.subtitle}>Personalised based on your taste</p>
          </div>
        </div>
        <div className={styles.controls}>
          <button className={styles.btn} onClick={() => scroll(-1)} aria-label="Scroll left"><ChevronLeft size={18} /></button>
          <button className={styles.btn} onClick={() => scroll(1)} aria-label="Scroll right"><ChevronRight size={18} /></button>
        </div>
      </div>

      <div className={`${styles.track} scroll-x`} ref={scrollRef}>
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <MovieCardSkeleton key={i} />)
          : ranked.map(({ movie, score, reasons }, i) => {
              const saved = isInWatchlist(movie.id);
              const poster = imgUrl(movie.poster_path, 'w342');

              return (
                <motion.div
                  key={movie.id}
                  className={styles.card}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link to={`/movie/${movie.id}`} className={styles.posterWrap}>
                    {poster
                      ? <img src={poster} alt={movie.title} className={styles.poster} loading="lazy" decoding="async" />
                      : <div className={styles.posterFallback}>{movie.title?.[0]}</div>
                    }
                    {/* Score indicator */}
                    <div className={styles.scoreBadge}>
                      {Math.round(score * 100)}% match
                    </div>
                    {movie.vote_average > 0 && (
                      <div className={styles.ratingBadge}>
                        <Star size={10} fill="currentColor" />
                        {movie.vote_average.toFixed(1)}
                      </div>
                    )}
                  </Link>

                  <div className={styles.info}>
                    <Link to={`/movie/${movie.id}`} className={styles.movieTitle}>
                      {movie.title}
                    </Link>

                    <ReasonBadges reasons={reasons} />

                    {user && (
                      <button
                        className={`${styles.saveBtn} ${saved ? styles.saved : ''}`}
                        onClick={() => saved ? removeFromWatchlist(movie.id) : addToWatchlist(movie)}
                      >
                        {saved ? <BookmarkCheck size={12} /> : <Bookmark size={12} />}
                        {saved ? 'Saved' : 'Save'}
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })
        }
      </div>
    </section>
  );
}
