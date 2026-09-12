import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';
import { MovieCardSkeleton } from '../ui/Skeleton';
import styles from './MovieRow.module.scss';

export default function MovieRow({ title, movies = [], loading = false, accent }) {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 600, behavior: 'smooth' });
  };

  return (
    <section className={styles.row}>
      <div className={styles.header}>
        <div className={styles.titleWrap}>
          {accent && <span className={styles.accent} style={{ background: accent }} />}
          <h2 className={styles.title}>{title}</h2>
        </div>
        <div className={styles.controls}>
          <button className={styles.btn} onClick={() => scroll(-1)} aria-label="Scroll left">
            <ChevronLeft size={18} />
          </button>
          <button className={styles.btn} onClick={() => scroll(1)} aria-label="Scroll right">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className={`${styles.track} scroll-x`} ref={scrollRef}>
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <MovieCardSkeleton key={i} />)
          : movies.map((movie, i) => (
              <MovieCard key={movie.id} movie={movie} index={i} />
            ))
        }
      </div>
    </section>
  );
}
