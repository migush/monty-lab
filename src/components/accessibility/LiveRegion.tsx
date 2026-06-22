import type { ReactNode } from 'react';
import styles from './LiveRegion.module.css';

interface LiveRegionProps {
  message: string;
  politeness?: 'polite' | 'assertive';
  children?: ReactNode;
}

export function LiveRegion({ message, politeness = 'polite', children }: LiveRegionProps) {
  return (
    <>
      <div
        className={styles.srOnly}
        role="status"
        aria-live={politeness}
        aria-atomic="true"
      >
        {message}
      </div>
      {children}
    </>
  );
}

export function VisuallyHidden({ children }: { children: ReactNode }) {
  return <span className={styles.srOnly}>{children}</span>;
}

export function SkipLink() {
  return (
    <a href="#main-content" className={styles.skipLink}>
      Skip to main content
    </a>
  );
}
