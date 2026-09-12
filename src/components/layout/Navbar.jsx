import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Bookmark, User, Menu, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import styles from './Navbar.module.scss';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setSearchOpen(false);
    setMenuOpen(false);
  }, [location.pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery('');
    }
  };

  return (
    <motion.nav
      className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.inner}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>▶</span>
          <span className={styles.logoText}>CineMood</span>
        </Link>

        {/* Nav links - desktop */}
        <div className={styles.links}>
          <Link to="/" className={styles.link}>Discover</Link>
          <Link to="/mood/happy" className={styles.link}>Moods</Link>
          <Link to="/top-rated" className={styles.link}>Top Rated</Link>
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          <button className={styles.iconBtn} onClick={() => setSearchOpen(s => !s)} aria-label="Search">
            {searchOpen ? <X size={18} /> : <Search size={18} />}
          </button>

          {user ? (
            <>
              <Link to="/watchlist" className={styles.iconBtn} aria-label="Watchlist">
                <Bookmark size={18} />
              </Link>
              <div className={styles.userMenu}>
                <Link to="/profile" className={styles.avatar}>
                  {user.name?.[0]?.toUpperCase() || 'U'}
                </Link>
              </div>
              <button className={`${styles.iconBtn} ${styles.logout}`} onClick={logout} title="Sign out">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <div className={styles.authLinks}>
              <Link to="/login" className={styles.loginBtn}>Sign In</Link>
              <Link to="/register" className={styles.registerBtn}>Join Free</Link>
            </div>
          )}

          <button className={`${styles.iconBtn} ${styles.menuBtn}`} onClick={() => setMenuOpen(s => !s)}>
            <Menu size={18} />
          </button>
        </div>
      </div>

      {/* Search bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className={styles.searchBar}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <form onSubmit={handleSearch} className={styles.searchForm}>
              <Search size={18} className={styles.searchIcon} />
              <input
                autoFocus
                type="text"
                placeholder="Search movies, directors, genres..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                className={styles.searchInput}
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} className={styles.clearBtn}>
                  <X size={16} />
                </button>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <Link to="/" className={styles.mobileLink}>Discover</Link>
            <Link to="/mood/happy" className={styles.mobileLink}>Moods</Link>
            <Link to="/top-rated" className={styles.mobileLink}>Top Rated</Link>
            {user && <Link to="/watchlist" className={styles.mobileLink}>My Watchlist</Link>}
            {user && <Link to="/profile" className={styles.mobileLink}>Profile</Link>}
            {!user && <Link to="/login" className={styles.mobileLink}>Sign In</Link>}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
