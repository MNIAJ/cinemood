import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { COLLECTIONS } from '../../utils/tmdb';
import styles from './CollectionsGrid.module.scss';

const COLLECTION_STYLES = {
  scifi: { bg: 'linear-gradient(135deg, #0A1628 0%, #1A3A6B 100%)', accent: '#4A9EFF' },
  emotional: { bg: 'linear-gradient(135deg, #1A0A28 0%, #4B1A6B 100%)', accent: '#C87AFF' },
  underrated: { bg: 'linear-gradient(135deg, #0A1A12 0%, #1A4B2A 100%)', accent: '#4AFF8C' },
  weekend: { bg: 'linear-gradient(135deg, #1A1000 0%, #4B3800 100%)', accent: '#FFB84A' },
};

export default function CollectionsGrid() {
  const navigate = useNavigate();

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <span className={styles.eyebrow}>Curated For You</span>
        <h2 className={styles.heading}>Featured Collections</h2>
      </div>
      <div className={styles.grid}>
        {COLLECTIONS.map((col, i) => {
          const s = COLLECTION_STYLES[col.id];
          return (
            <motion.button
              key={col.id}
              className={styles.card}
              style={{ background: s.bg }}
              onClick={() => navigate(`/collection/${col.id}`)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className={styles.cardEmoji} aria-hidden="true">{col.emoji}</span>
              <span className={styles.cardLabel} style={{ color: s.accent }}>{col.label}</span>
              <div className={styles.cardArrow} style={{ color: s.accent }} aria-hidden="true">→</div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
