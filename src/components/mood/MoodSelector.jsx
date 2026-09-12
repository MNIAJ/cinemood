import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MOOD_MAP } from '../../utils/tmdb';
import styles from './MoodSelector.module.scss';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.85, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 280, damping: 22 } },
};

export default function MoodSelector({ activeMood, onSelect }) {
  const navigate = useNavigate();

  const handleClick = (moodKey) => {
    if (onSelect) {
      onSelect(moodKey);
    } else {
      navigate(`/mood/${moodKey}`);
    }
  };

  return (
    <section className={styles.section} aria-label="Pick your mood">
      <div className={styles.sectionHeader}>
        <p className={styles.eyebrow}>How are you feeling?</p>
        <h2 className={styles.heading}>Pick Your Mood</h2>
        <p className={styles.sub}>We'll find the perfect film for this exact moment</p>
      </div>
      <motion.div
        className={styles.grid}
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        {Object.entries(MOOD_MAP).map(([key, mood]) => (
          <motion.button
            key={key}
            variants={item}
            className={`${styles.card} ${activeMood === key ? styles.active : ''}`}
            style={{
              '--mood-color': mood.color,
              '--mood-glow': mood.glow,
            }}
            onClick={() => handleClick(key)}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.96 }}
            aria-pressed={activeMood === key}
          >
            <span className={styles.emoji} aria-hidden="true">{mood.emoji}</span>
            <span className={styles.label}>{mood.label}</span>
            <span className={styles.desc}>{mood.description}</span>
            {activeMood === key && <span className={styles.activeDot} aria-hidden="true" />}
          </motion.button>
        ))}
      </motion.div>
    </section>
  );
}
