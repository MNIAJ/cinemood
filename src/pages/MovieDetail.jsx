import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Clock, Calendar, Bookmark, BookmarkCheck, Play } from 'lucide-react';
import { useMovieDetails } from '../hooks/useTmdb';
import { imgUrl, backdropUrl } from '../utils/tmdb';
import { useAuth } from '../hooks/useAuth';
import MovieRow from '../components/movies/MovieRow';
import StarRating from '../components/movies/StarRating';
import ErrorState from '../components/ui/ErrorState';
import Seo from '../components/ui/Seo';
import styles from './MovieDetail.module.scss';

export default function MovieDetail() {
  const { id } = useParams();
  const { data, loading, error, retry } = useMovieDetails(id);
  const { user, isInWatchlist, addToWatchlist, removeFromWatchlist, rateMovie, ratings, logView } = useAuth();

  // Log this view so the recommendation engine learns from it
  useEffect(() => {
    if (data) logView(data);
  }, [data?.id]);

  if (loading) {
    return (
      <main className={styles.loadingPage} aria-busy="true" aria-label="Loading movie">
        <div className={styles.spinner} />
      </main>
    );
  }

  if (error) {
    return (
      <main className={styles.page}>
        <Seo title="Movie" noindex />
        <ErrorState error={error} onRetry={retry} />
      </main>
    );
  }

  if (!data) {
    return (
      <main className={styles.page}>
        <Seo title="Movie Not Found" noindex />
        <div className={styles.error}>Movie not found.</div>
      </main>
    );
  }

  const movie = data;
  const saved = isInWatchlist(movie.id);
  const userRating = ratings[movie.id]?.stars;
  const backdrop = backdropUrl(movie.backdrop_path);
  const poster = imgUrl(movie.poster_path, 'w500');
  const cast = movie.credits?.cast?.slice(0, 8) || [];
  const similar = movie.similar?.results?.slice(0, 12) || [];
  const runtime = movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : null;
  const trailer = movie.videos?.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube');

  const handleWatchlist = () => {
    if (!user) return;
    saved ? removeFromWatchlist(movie.id) : addToWatchlist(movie);
  };

  return (
    <main className={styles.page}>
      <Seo
        title={movie.title}
        description={movie.overview ? movie.overview.slice(0, 160) : undefined}
        image={backdrop || poster || undefined}
      />
      {/* Backdrop */}
      {backdrop && (
        <div className={styles.backdropWrap}>
          <motion.div
            className={styles.backdrop}
            style={{ backgroundImage: `url(${backdrop})` }}
            initial={{ scale: 1.06, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
          />
          <div className={styles.backdropGrad} />
        </div>
      )}

      {/* Main content */}
      <div className={styles.main}>
        <motion.div
          className={styles.hero}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {/* Poster */}
          <div className={styles.posterCol}>
            {poster ? (
              <img src={poster} alt={movie.title} className={styles.poster} loading="lazy" />
            ) : (
              <div className={styles.posterFallback}>{movie.title?.[0]}</div>
            )}
          </div>

          {/* Info */}
          <div className={styles.infoCol}>
            {/* Genres */}
            <div className={styles.genres}>
              {movie.genres?.map(g => (
                <span key={g.id} className={styles.genre}>{g.name}</span>
              ))}
            </div>

            <h1 className={styles.title}>{movie.title}</h1>

            {movie.tagline && (
              <p className={styles.tagline}>"{movie.tagline}"</p>
            )}

            {/* Meta */}
            <div className={styles.meta}>
              {movie.vote_average > 0 && (
                <div className={styles.metaItem}>
                  <Star size={14} fill="var(--accent-amber)" color="var(--accent-amber)" />
                  <span>{movie.vote_average.toFixed(1)}</span>
                  <span className={styles.metaSub}>/ 10</span>
                </div>
              )}
              {runtime && (
                <div className={styles.metaItem}>
                  <Clock size={14} />
                  <span>{runtime}</span>
                </div>
              )}
              {movie.release_date && (
                <div className={styles.metaItem}>
                  <Calendar size={14} />
                  <span>{new Date(movie.release_date).getFullYear()}</span>
                </div>
              )}
            </div>

            <p className={styles.overview}>{movie.overview}</p>

            {/* Actions */}
            <div className={styles.actions}>
              {trailer && (
                <a
                  href={`https://youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.trailerBtn}
                >
                  <Play size={16} fill="currentColor" />
                  Watch Trailer
                </a>
              )}
              <button
                className={`${styles.watchlistBtn} ${saved ? styles.saved : ''}`}
                onClick={handleWatchlist}
              >
                {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                {saved ? 'Saved' : 'Save'}
              </button>
            </div>

            {/* User rating */}
            {user && (
              <div className={styles.rateSection}>
                <p className={styles.rateLabel}>Your Rating</p>
                <StarRating
                  value={userRating}
                  onChange={(stars) => rateMovie(movie.id, stars)}
                />
              </div>
            )}
          </div>
        </motion.div>

        {/* Cast */}
        {cast.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Cast</h2>
            <div className={styles.castGrid}>
              {cast.map(person => (
                <div key={person.id} className={styles.castCard}>
                  {person.profile_path ? (
                    <img
                      src={imgUrl(person.profile_path, 'w185')}
                      alt={person.name}
                      className={styles.castImg}
                      loading="lazy"
                    />
                  ) : (
                    <div className={styles.castImgFallback}>{person.name[0]}</div>
                  )}
                  <p className={styles.castName}>{person.name}</p>
                  <p className={styles.castChar}>{person.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Similar movies */}
        {similar.length > 0 && (
          <div className={styles.section}>
            <MovieRow title="More Like This" movies={similar} accent="#E8C547" />
          </div>
        )}
      </div>
    </main>
  );
}
