import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bookmark } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import MovieCard from '../components/movies/MovieCard';
import Seo from '../components/ui/Seo';
import styles from './Watchlist.module.scss';

export default function Watchlist() {
  const { user, watchlist } = useAuth();
  if (!user) return <Navigate to="/login" replace />;

  return (
    <main className={styles.page}>
      <Seo title="My Watchlist" noindex />
      <div className={styles.container}>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className={styles.header}>
            <Bookmark size={22} className={styles.headerIcon} />
            <div>
              <h1 className={styles.title}>My Watchlist</h1>
              <p className={styles.count}>{watchlist.length} movie{watchlist.length !== 1 ? 's' : ''} saved</p>
            </div>
          </div>

          {watchlist.length > 0 ? (
            <div className={styles.grid}>
              {watchlist.map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)}
            </div>
          ) : (
            <div className={styles.empty}>
              <Bookmark size={48} strokeWidth={1} />
              <p>Nothing saved yet</p>
              <span>Browse movies and hit save to add them here</span>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
