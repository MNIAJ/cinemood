import { Link } from 'react-router-dom';
import { Film } from 'lucide-react';
import Seo from '../components/ui/Seo';
import styles from './NotFound.module.scss';

export default function NotFound() {
  return (
    <main className={styles.page}>
      <Seo title="Page Not Found" noindex />
      <Film size={44} strokeWidth={1} className={styles.icon} />
      <h1 className={styles.title}>404</h1>
      <p className={styles.message}>This scene isn't in our script. The page you're looking for doesn't exist.</p>
      <Link to="/" className={styles.link}>Back to Discover</Link>
    </main>
  );
}
