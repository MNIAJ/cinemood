import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDiscover } from '../hooks/useTmdb';
import { COLLECTIONS } from '../utils/tmdb';
import MovieCard from '../components/movies/MovieCard';
import { MovieCardSkeleton } from '../components/ui/Skeleton';
import ErrorState from '../components/ui/ErrorState';
import Seo from '../components/ui/Seo';
import styles from './CollectionPage.module.scss';

export default function CollectionPage() {
  const { collectionId } = useParams();
  const col = COLLECTIONS.find(c => c.id === collectionId);
  const { data, loading, error, retry } = useDiscover(col?.params || {});
  const movies = data?.results || [];

  if (!col) {
    return (
      <main className={styles.page}>
        <Seo title="Collection Not Found" noindex />
        <div className={styles.error}>Collection not found.</div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <Seo title={col.label} description={`A curated collection: ${col.label}.`} />
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className={styles.emoji} aria-hidden="true">{col.emoji}</span>
          <h1 className={styles.title}>{col.label}</h1>
        </motion.div>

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
