import { useDiscover } from '../hooks/useTmdb';
import { motion } from 'framer-motion';
import MovieCard from '../components/movies/MovieCard';
import { MovieCardSkeleton } from '../components/ui/Skeleton';
import ErrorState from '../components/ui/ErrorState';
import Seo from '../components/ui/Seo';
import styles from './TopRated.module.scss';

export default function TopRated() {
  const { data, loading, error, retry } = useDiscover({ 'vote_average.gte': 7.5, 'vote_count.gte': 3000, sort_by: 'vote_average.desc' });
  const movies = data?.results || [];

  return (
    <main className={styles.page}>
      <Seo title="Top Rated Films" description="The highest-rated movies of all time, ranked by audience and critics." />
      <div className={styles.container}>
        <motion.h1 className={styles.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          Top Rated Films
        </motion.h1>
        <p className={styles.sub}>The highest-rated movies of all time, ranked by audience and critics</p>
        {error ? (
          <ErrorState error={error} onRetry={retry} />
        ) : (
          <div className={styles.grid}>
            {loading
              ? Array.from({ length: 16 }).map((_, i) => <MovieCardSkeleton key={i} />)
              : movies.map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)
            }
          </div>
        )}
      </div>
    </main>
  );
}
