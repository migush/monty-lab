import { useState } from 'react';
import type { TheoryExample, TheorySection } from '../../content/theory';
import { MathBlock } from './MathBlock';
import styles from './LessonSection.module.css';

interface LessonSectionProps {
  section: TheorySection;
  defaultShowMaths?: boolean;
}

export function LessonSection({ section, defaultShowMaths = false }: LessonSectionProps) {
  const [showMaths, setShowMaths] = useState(defaultShowMaths);

  return (
    <article
      id={section.id}
      className={styles.section}
      aria-labelledby={`${section.id}-title`}
    >
      <h2 id={`${section.id}-title`} className={styles.title}>
        {section.title}
      </h2>

      <div className={styles.level}>
        <h3 className={styles.levelLabel}>Plain language</h3>
        <p className={styles.body}>{section.simple}</p>
      </div>

      {section.visual && (
        <div className={styles.level}>
          <h3 className={styles.levelLabel}>Visual intuition</h3>
          <p className={styles.body}>{section.visual}</p>
        </div>
      )}

      {section.callout && (
        <aside className={styles.callout} role="note">
          {section.callout}
        </aside>
      )}

      {section.examples && section.examples.length > 0 && (
        <div className={styles.examples}>
          <h3 className={styles.levelLabel}>Worked examples</h3>
          <ul className={styles.exampleList}>
            {section.examples.map((example) => (
              <ExampleCard key={example.title} example={example} />
            ))}
          </ul>
        </div>
      )}

      {section.maths && (
        <>
          <button
            type="button"
            className={styles.mathToggle}
            onClick={() => setShowMaths(!showMaths)}
            aria-expanded={showMaths}
            aria-controls={`${section.id}-maths`}
          >
            {showMaths ? 'Hide formulas' : 'Show formulas'}
          </button>
          {showMaths && (
            <div id={`${section.id}-maths`} className={styles.maths}>
              <h3 className={styles.levelLabel}>Formulas</h3>
              {section.mathsNote && (
                <p className={styles.mathsNote}>{section.mathsNote}</p>
              )}
              <MathBlock latex={section.maths} />
            </div>
          )}
        </>
      )}

      {section.relatedIds && section.relatedIds.length > 0 && (
        <nav className={styles.related} aria-label={`Related topics for ${section.title}`}>
          <span>Related:</span>
          {section.relatedIds.map((id) => (
            <a key={id} href={`#${id}`} className={styles.relatedLink}>
              {id.replace(/-/g, ' ')}
            </a>
          ))}
        </nav>
      )}
    </article>
  );
}

function ExampleCard({ example }: { example: TheoryExample }) {
  const [showMaths, setShowMaths] = useState(false);

  return (
    <li className={styles.exampleCard}>
      <h4 className={styles.exampleTitle}>{example.title}</h4>
      <p><strong>Setup:</strong> {example.setup}</p>
      <p><strong>Question:</strong> {example.question}</p>
      <p><strong>Answer:</strong> {example.answer}</p>
      {example.maths && (
        <>
          <button
            type="button"
            className={styles.exampleMathToggle}
            onClick={() => setShowMaths(!showMaths)}
            aria-expanded={showMaths}
          >
            {showMaths ? 'Hide formula' : 'Show formula'}
          </button>
          {showMaths && (
            <div className={styles.exampleMath}>
              <MathBlock latex={example.maths} />
            </div>
          )}
        </>
      )}
    </li>
  );
}
