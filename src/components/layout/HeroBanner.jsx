import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Info, Star } from 'lucide-react';
import { backdropUrl } from '../../utils/tmdb';
import { HeroSkeleton } from '../ui/Skeleton';
import styles from './HeroBanner.module.scss';

export default function HeroBanner({ movies = [], loading = false }) {
  const [current, setCurrent] = useState(0);
  const featured = movies.slice(0, 5);

  useEffect(() => {
    if (featured.length < 2) return;
    const timer = setInterval(() => setCurrent(i => (i + 1) % featured.length), 7000);
    return () => clearInterval(timer);
  }, [featured.length]);

  if (loading) return <HeroSkeleton />;
  if (!featured.length) return <div className={styles.placeholder} />;

  const movie = featured[current];
  const backdrop = backdropUrl(movie.backdrop_path);

  return (
    <div className={styles.hero}>
      {/* Background images */}
      <AnimatePresence mode="sync">
        <motion.div
          key={movie.id}
          className={styles.bg}
          style={{ backgroundImage: backdrop ? `url(${backdrop})` : 'none' }}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </AnimatePresence>

      {/* Gradient overlays */}
      <div className={styles.gradBottom} />
      <div className={styles.gradLeft} />
      <div className={styles.gradTop} />

      {/* Content */}
      <div className={styles.content}>
        <AnimatePresence mode="wait">
          <motion.div
            key={movie.id}
            className={styles.info}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className={styles.badges}>
              {movie.vote_average > 0 && (
                <span className={styles.rating}>
                  <Star size={12} fill="currentColor" />
                  {movie.vote_average.toFixed(1)}
                </span>
              )}
              {movie.release_date && (
                <span className={styles.year}>{movie.release_date.slice(0, 4)}</span>
              )}
            </div>

            <h1 className={styles.title}>{movie.title}</h1>

            <p className={styles.overview}>
              {movie.overview?.slice(0, 200)}{movie.overview?.length > 200 ? '…' : ''}
            </p>

            <div className={styles.ctas}>
              <Link to={`/movie/${movie.id}`} className={styles.ctaPrimary}>
                <Play size={16} fill="currentColor" />
                View Details
              </Link>
              <Link to="/mood/happy" className={styles.ctaSecondary}>
                Find My Mood
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Indicators */}
        {featured.length > 1 && (
          <div className={styles.indicators}>
            {featured.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
                onClick={() => setCurrent(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        )}

        {/* Thumbnail strip */}
        <div className={styles.thumbStrip}>
          {featured.map((m, i) => (
            <button
              key={m.id}
              className={`${styles.thumb} ${i === current ? styles.thumbActive : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Show ${m.title}`}
              aria-current={i === current}
            >
              {m.backdrop_path && (
                <img
                  src={`https://image.tmdb.org/t/p/w300${m.backdrop_path}`}
                  alt=""
                  className={styles.thumbImg}
                  loading="lazy"
                />
              )}
              <div className={styles.thumbLabel}>{m.title}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
