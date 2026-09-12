import { Component } from 'react';
import styles from './ErrorBoundary.module.scss';

/**
 * Catches unexpected render errors anywhere below it in the tree so a
 * single broken page can't take down the whole app with a blank screen.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Kept minimal on purpose — a production app would send this to a
    // logging service instead of the console.
    console.error('CineMood crashed:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.wrap}>
          <h1 className={styles.title}>Something went wrong</h1>
          <p className={styles.message}>
            CineMood hit an unexpected error. Try heading back to the homepage.
          </p>
          <button className={styles.btn} onClick={this.handleReset}>
            Back to Home
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
