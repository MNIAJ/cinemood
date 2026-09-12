import { useTrending, usePopular, useDiscover } from '../hooks/useTmdb';
import { useRecommendations } from '../hooks/useRecommendations';
import { useAuth } from '../hooks/useAuth';
import HeroBanner from '../components/layout/HeroBanner';
import MovieRow from '../components/movies/MovieRow';
import RecommendedRow from '../components/movies/RecommendedRow';
import MoodSelector from '../components/mood/MoodSelector';
import CollectionsGrid from '../components/movies/CollectionsGrid';
import ErrorState from '../components/ui/ErrorState';
import Seo from '../components/ui/Seo';
import styles from './Home.module.scss';

export default function Home() {
  const { user } = useAuth();
  const { data: trending, loading: trendingLoading, error: trendingError, retry: retryTrending } = useTrending();
  const { data: popular, loading: popularLoading } = usePopular();
  const { data: topRated, loading: topRatedLoading } = useDiscover({
    'vote_average.gte': 8.0,
    'vote_count.gte': 5000,
    sort_by: 'vote_average.desc',
  });
  const { data: upcoming } = useDiscover({
    sort_by: 'primary_release_date.desc',
    'vote_count.gte': 20,
  });

  // Recommendation engine
  const { recommendations, loading: recsLoading, hasEnoughData } = useRecommendations();

  const trendingMovies = trending?.results || [];
  const popularMovies = popular?.results || [];
  const topMovies = topRated?.results || [];
  const upcomingMovies = upcoming?.results || [];

  // Trending drives the hero and is the first call the app makes — if it
  // fails (most commonly a missing/invalid TMDB key), every other row will
  // fail the same way, so show one clear explanation instead of six empty
  // skeleton rows.
  if (!trendingLoading && trendingError) {
    return (
      <main className={styles.page}>
        <Seo />
        <ErrorState error={trendingError} onRetry={retryTrending} />
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <Seo />
      <HeroBanner movies={trendingMovies} loading={trendingLoading} />

      <div className={styles.content}>
        {/* Mood section */}
        <MoodSelector />

        {/* Personalised recommendations — only shown to logged-in users */}
        {user && (
          <RecommendedRow
            title="Recommended For You"
            ranked={recommendations}
            loading={recsLoading}
            emptyMessage={
              hasEnoughData
                ? 'Building your recommendations...'
                : 'Save or rate a few movies to unlock personalised recommendations.'
            }
          />
        )}

        {/* Standard rows */}
        <MovieRow
          title="Trending This Week"
          movies={trendingMovies}
          loading={trendingLoading}
          accent="#E8C547"
        />

        <MovieRow
          title="Popular Right Now"
          movies={popularMovies}
          loading={popularLoading}
          accent="#A855F7"
        />

        <CollectionsGrid />

        <MovieRow
          title="Critically Acclaimed"
          movies={topMovies}
          loading={topRatedLoading}
          accent="#52BF8C"
        />

        <MovieRow
          title="Fresh Releases"
          movies={upcomingMovies}
          accent="#FF6B35"
        />
      </div>
    </main>
  );
}
