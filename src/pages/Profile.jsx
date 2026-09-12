import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Film, Star, Bookmark, Calendar } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import MovieCard from '../components/movies/MovieCard';
import Seo from '../components/ui/Seo';
import styles from './Profile.module.scss';

export default function Profile() {
  const { user, watchlist, ratings, stats } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  const ratedMovies = watchlist.filter(m => ratings[m.id]);

  return (
    <main className={styles.page}>
      <Seo title="Your Profile" noindex />
      <div className={styles.container}>
        {/* Header */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className={styles.avatar}>
            {user.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className={styles.userInfo}>
            <h1 className={styles.name}>{user.name}</h1>
            <p className={styles.email}>{user.email}</p>
            <p className={styles.joined}>
              Member since {new Date(user.joinedAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          </div>
        </motion.div>

        {/* Stats */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <Film size={20} className={styles.statIcon} />
            <span className={styles.statValue}>{stats.watchlistCount}</span>
            <span className={styles.statLabel}>Saved Movies</span>
          </div>
          <div className={styles.statCard}>
            <Star size={20} className={styles.statIcon} />
            <span className={styles.statValue}>{stats.totalRated}</span>
            <span className={styles.statLabel}>Movies Rated</span>
          </div>
          <div className={styles.statCard}>
            <Bookmark size={20} className={styles.statIcon} />
            <span className={styles.statValue}>{stats.avgRating || '—'}</span>
            <span className={styles.statLabel}>Avg Rating</span>
          </div>
        </div>

        {/* Watchlist preview */}
        {watchlist.length > 0 && (
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>My Watchlist</h2>
              <Link to="/watchlist" className={styles.seeAll}>See all →</Link>
            </div>
            <div className={styles.movieGrid}>
              {watchlist.slice(0, 6).map((m, i) => (
                <MovieCard key={m.id} movie={m} index={i} />
              ))}
            </div>
          </section>
        )}

        {watchlist.length === 0 && (
          <div className={styles.empty}>
            <Bookmark size={40} strokeWidth={1} />
            <p>Your watchlist is empty</p>
            <Link to="/" className={styles.emptyLink}>Start discovering movies</Link>
          </div>
        )}
      </div>
    </main>
  );
}
