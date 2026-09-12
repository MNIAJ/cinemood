import { useState } from 'react';
import { Star } from 'lucide-react';
import styles from './StarRating.module.scss';

export default function StarRating({ value, onChange, size = 22 }) {
  const [hover, setHover] = useState(0);

  return (
    <div className={styles.stars}>
      {[1, 2, 3, 4, 5].map(star => {
        const filled = star <= (hover || value || 0);
        return (
          <button
            key={star}
            className={styles.star}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            onClick={() => onChange?.(star)}
            aria-label={`Rate ${star} star${star !== 1 ? 's' : ''}`}
          >
            <Star
              size={size}
              fill={filled ? 'var(--accent-amber)' : 'none'}
              color={filled ? 'var(--accent-amber)' : 'var(--text-muted)'}
              strokeWidth={1.5}
            />
          </button>
        );
      })}
      {value && <span className={styles.label}>{value}/5</span>}
    </div>
  );
}
