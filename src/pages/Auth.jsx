import { useId, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import Seo from '../components/ui/Seo';
import styles from './Auth.module.scss';

function AuthField({ icon: Icon, type, label, value, onChange, toggle, showToggle }) {
  const id = useId();
  return (
    <div className={styles.field}>
      <label htmlFor={id} className="sr-only">{label}</label>
      <Icon size={16} className={styles.fieldIcon} aria-hidden="true" />
      <input
        id={id}
        type={type}
        placeholder={label}
        value={value}
        onChange={onChange}
        className={styles.input}
        autoComplete={type === 'email' ? 'email' : type === 'password' ? 'current-password' : 'name'}
        required
      />
      {showToggle && (
        <button
          type="button"
          className={styles.toggle}
          onClick={toggle}
          aria-label={type === 'password' ? 'Show password' : 'Hide password'}
        >
          {type === 'password' ? <Eye size={15} /> : <EyeOff size={15} />}
        </button>
      )}
    </div>
  );
}

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      login(email, password);
      navigate('/');
    } catch (err) {
      setError('Something went wrong. Try again.');
    }
  };

  return (
    <main className={styles.page}>
      <Seo title="Sign In" noindex />
      <div className={styles.bg} aria-hidden="true" />
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className={styles.logo}>
          <span className={styles.logoIcon}>▶</span>
          <span className={styles.logoText}>CineMood</span>
        </div>
        <h1 className={styles.title}>Welcome back</h1>
        <p className={styles.sub}>Sign in to continue your cinematic journey</p>

        <p className={styles.demoNote}>
          Demo-only authentication: any email/password combination signs you in and is stored in your browser's localStorage.
        </p>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <AuthField
            icon={Mail} type="email" label="Email address"
            value={email} onChange={e => setEmail(e.target.value)}
          />
          <AuthField
            icon={Lock}
            type={showPass ? 'text' : 'password'}
            label="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            showToggle
            toggle={() => setShowPass(s => !s)}
          />
          {error && <p className={styles.error} role="alert">{error}</p>}
          <button type="submit" className={styles.submit}>Sign In</button>
        </form>

        <p className={styles.switchText}>
          Don't have an account?{' '}
          <Link to="/register" className={styles.switchLink}>Join for free</Link>
        </p>
      </motion.div>
    </main>
  );
}

export function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    register(email, password, name);
    navigate('/');
  };

  return (
    <main className={styles.page}>
      <Seo title="Create Account" noindex />
      <div className={styles.bg} aria-hidden="true" />
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className={styles.logo}>
          <span className={styles.logoIcon}>▶</span>
          <span className={styles.logoText}>CineMood</span>
        </div>
        <h1 className={styles.title}>Create your account</h1>
        <p className={styles.sub}>Discover movies curated for your every mood</p>

        <p className={styles.demoNote}>
          Demo-only authentication: your account is created and stored locally in this browser, not on a server.
        </p>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <AuthField
            icon={User} type="text" label="Your name"
            value={name} onChange={e => setName(e.target.value)}
          />
          <AuthField
            icon={Mail} type="email" label="Email address"
            value={email} onChange={e => setEmail(e.target.value)}
          />
          <AuthField
            icon={Lock}
            type={showPass ? 'text' : 'password'}
            label="Choose a password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            showToggle
            toggle={() => setShowPass(s => !s)}
          />
          <button type="submit" className={styles.submit}>Create Account</button>
        </form>

        <p className={styles.switchText}>
          Already have an account?{' '}
          <Link to="/login" className={styles.switchLink}>Sign in</Link>
        </p>
      </motion.div>
    </main>
  );
}
