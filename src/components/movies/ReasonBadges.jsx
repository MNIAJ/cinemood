import { reasonToText, GENRE_NAMES } from '../../utils/recommendations';
import styles from './ReasonBadges.module.scss';

const REASON_ICONS = {
  genre: '🎭',
  rating: '⭐',
  liked: '❤️',
  recent: '🕐',
  popular: '🔥',
};

/**
 * ReasonBadges
 *
 * Displays a compact list of reasons WHY a movie was recommended.
 * Used on MovieCard (compact mode) and on a dedicated recommendations section.
 *
 * Props:
 *   reasons  — array of reason objects from the scoring engine
 *   compact  — if true, show only the top reason (for cards)
 */
export default function ReasonBadges({ reasons = [], compact = false }) {
  if (!reasons || reasons.length === 0) return null;

  const displayed = compact ? reasons.slice(0, 1) : reasons.slice(0, 3);

  return (
    <div className={`${styles.wrap} ${compact ? styles.compact : ''}`}>
      {displayed.map((reason, i) => (
        <span key={i} className={styles.badge}>
          <span className={styles.icon}>{REASON_ICONS[reason.type] || '✦'}</span>
          <span className={styles.text}>{reasonToText(reason)}</span>
        </span>
      ))}
    </div>
  );
}
