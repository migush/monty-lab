import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './AppShell.module.css';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          Monty Lab
        </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          <Link to="/play">Play</Link>
          <Link to="/simulation">Simulation</Link>
          <Link to="/learn">Learn</Link>
        </nav>
      </header>
      <main id="main-content" className={styles.main}>
        {children}
      </main>
      <footer className={styles.footer}>
        <p>Browser-only — no backend, no database.</p>
      </footer>
    </div>
  );
}
