import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bookmark, BookmarkCheck, Star } from 'lucide-react';
import { imgUrl } from '../../utils/tmdb';
import { useAuth } from '../../hooks/useAuth';
import styles from './MovieCard.module.scss';

export default function MovieCard({ movie, index = 0 }) {
  const { user, isInWatchlist, addToWatchlist, removeFromWatchlist } = useAuth();
  const [imgLoaded, setImgLoaded] = useState(false);
  const saved = isInWatchlist(movie.id);
  const poster = imgUrl(movie.poster_path, 'w342');

  const handleWatchlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return;
    saved ? removeFromWatchlist(movie.id) : addToWatchlist(movie);
  };

  const year = movie.release_date?.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
      className={styles.card}
    >
      <Link to={`/movie/${movie.id}`} className={styles.inner}>
        <div className={styles.posterWrap}>
          {!imgLoaded && <div className={styles.posterPlaceholder} />}
          {poster ? (
            <img
              src={poster}
              alt={movie.title}
              className={`${styles.poster} ${imgLoaded ? styles.posterVisible : ''}`}
              onLoad={() => setImgLoaded(true)}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className={styles.posterFallback}>
              <span>{movie.title?.[0]}</span>
            </div>
          )}

          {/* Hover overlay */}
          <div className={styles.overlay}>
            <div className={styles.overlayContent}>
              <p className={styles.overview}>
                {movie.overview?.slice(0, 90)}{movie.overview?.length > 90 ? '…' : ''}
              </p>
              <button
                className={`${styles.bookmarkBtn} ${saved ? styles.saved : ''}`}
                onClick={handleWatchlist}
                aria-label={saved ? 'Remove from watchlist' : 'Add to watchlist'}
              >
                {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                {saved ? 'Saved' : 'Save'}
              </button>
            </div>
          </div>

          {/* Rating badge */}
          {movie.vote_average > 0 && (
            <div className={styles.ratingBadge}>
              <Star size={10} fill="currentColor" />
              <span>{movie.vote_average.toFixed(1)}</span>
            </div>
          )}
        </div>

        <div className={styles.meta}>
          <h3 className={styles.title}>{movie.title}</h3>
          {year && <span className={styles.year}>{year}</span>}
        </div>
      </Link>
    </motion.div>
  );
}
