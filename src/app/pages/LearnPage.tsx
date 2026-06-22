import { Link } from 'react-router-dom';
import { theorySections } from '../../content/theory';
import { LessonSection } from '../../components/education/LessonSection';
import styles from './LearnPage.module.css';

export function LearnPage() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <h1>Theory &amp; Probability</h1>
        <p className={styles.intro}>
          A guided path from plain-language intuition to conditional probability,
          Bayes&apos; theorem, and how they connect to the Monty Hall problem.
          Start with the simple explanations — open formulas only when you are ready.
        </p>
        <div className={styles.actions}>
          <Link to="/play" className={styles.primaryAction}>
            Try the classic game
          </Link>
          <Link to="/simulation" className={styles.secondaryAction}>
            Run a simulation
          </Link>
        </div>
      </header>

      <nav className={styles.toc} aria-label="Lesson contents">
        <h2 className={styles.tocTitle}>Contents</h2>
        <ol className={styles.tocList}>
          {theorySections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>{section.title}</a>
            </li>
          ))}
        </ol>
      </nav>

      <div className={styles.misconceptionBanner} role="note">
        <strong>Before the formulas:</strong> Monty Hall feels like a 50/50 choice because
        two doors remain. The host&apos;s deliberate goat reveal is information — that is
        why switching wins about 2/3 of the time in the classic game.
      </div>

      <div className={styles.lessons}>
        {theorySections.map((section) => (
          <LessonSection key={section.id} section={section} />
        ))}
      </div>

      <footer className={styles.footer}>
        <p>
          Ready to test what you learned?{' '}
          <Link to="/play">Play a round</Link> or{' '}
          <Link to="/simulation">run 1,000 trials</Link> and compare stay vs switch.
        </p>
      </footer>
    </div>
  );
}
