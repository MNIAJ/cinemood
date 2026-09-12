import { Link } from 'react-router-dom';
import { Github } from 'lucide-react';
import styles from './Footer.module.scss';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logoIcon}>▶</span>
          <span className={styles.logoText}>CineMood</span>
          <p className={styles.tagline}>Discover movies for your mood, powered by TMDB.</p>
        </div>

        <nav className={styles.links} aria-label="Footer">
          <Link to="/" className={styles.link}>Discover</Link>
          <Link to="/mood/happy" className={styles.link}>Moods</Link>
          <Link to="/top-rated" className={styles.link}>Top Rated</Link>
          <Link to="/watchlist" className={styles.link}>Watchlist</Link>
        </nav>

        <a
          href="https://github.com/MNIAJ/Cinemood.git"
          target="_blank"
          rel="noreferrer"
          className={styles.githubLink}
          aria-label="View source on GitHub"
        >
          <Github size={18} />
        </a>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copy}>© {year} CineMood. Built as a frontend portfolio project.</p>
        <p className={styles.attribution}>
          This product uses the TMDB API but is not endorsed or certified by TMDB.
        </p>
      </div>
    </footer>
  );
}
