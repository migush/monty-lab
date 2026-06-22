import { Link } from 'react-router-dom';
import { usePreferencesStore } from '../../state/preferences-store';
import styles from './HomePage.module.css';

export function HomePage() {
  const lastMode = usePreferencesStore((s) => s.lastMode);

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <h1>Monty Lab</h1>
        <p className={styles.tagline}>
          Learn the Monty Hall problem through play, simulation, and visual explanation.
        </p>
        <Link
          to={lastMode === 'simulation' ? '/simulation' : '/play'}
          className={styles.cta}
        >
          {lastMode === 'simulation' ? 'Continue simulation' : 'Start classic game'}
        </Link>
      </header>

      <div className={styles.cards}>
        <Link to="/play" className={styles.card}>
          <h2>Play the Classic Game</h2>
          <p>Pick a door, watch the host reveal a goat, then decide to stay or switch.</p>
        </Link>

        <Link to="/simulation" className={styles.card}>
          <h2>Run a Simulation</h2>
          <p>Run thousands of automated games and compare stay versus switch strategies.</p>
        </Link>

        <Link to="/learn" className={styles.card}>
          <h2>Theory &amp; Probability</h2>
          <p>
            Conditional probability, Bayes&apos; theorem, worked examples, and how they
            explain Monty Hall.
          </p>
        </Link>

        <Link to="/simulation?mode=simulation&doors=10&cars=1&goats=9&reveals=8" className={styles.card}>
          <h2>Advanced Setup</h2>
          <p>Try generalized Monty Hall with more doors, cars, and host reveals.</p>
        </Link>
      </div>
    </div>
  );
}
