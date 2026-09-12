import styles from './Skeleton.module.scss';

export function MovieCardSkeleton() {
  return (
    <div className={styles.cardSkeleton}>
      <div className={`${styles.shimmer} ${styles.poster}`} />
      <div className={styles.info}>
        <div className={`${styles.shimmer} ${styles.line} ${styles.lineLong}`} />
        <div className={`${styles.shimmer} ${styles.line} ${styles.lineShort}`} />
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return <div className={`${styles.shimmer} ${styles.hero}`} />;
}
