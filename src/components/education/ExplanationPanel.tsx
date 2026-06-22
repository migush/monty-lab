import type { GamePhase } from '../../domain/config';
import {
  calculateStayProbability,
  calculateSwitchProbability,
  formatFraction,
  formatProbability,
} from '../../domain/probability';
import type { GameConfig } from '../../domain/config';
import { getPhaseExplanation } from '../../content/lessons';
import { MathBlock, buildMontyHallFormulas } from './MathBlock';
import styles from './ExplanationPanel.module.css';

interface ExplanationPanelProps {
  phase: GamePhase;
  config: GameConfig;
  showMath: boolean;
  onToggleMath: () => void;
}

export function ExplanationPanel({
  phase,
  config,
  showMath,
  onToggleMath,
}: ExplanationPanelProps) {
  const { title, body, callout } = getPhaseExplanation(phase);
  const stayProb = calculateStayProbability(config);
  const switchProb = calculateSwitchProbability(config);
  const { combined } = buildMontyHallFormulas(
    config.carCount,
    config.totalDoors,
    config.revealCount,
  );

  return (
    <aside className={styles.panel} aria-labelledby="explanation-title">
      <h2 id="explanation-title" className={styles.title}>
        {title}
      </h2>
      <p className={styles.body}>{body}</p>
      {callout && (
        <div className={styles.callout} role="note">
          {callout}
        </div>
      )}

      <button
        type="button"
        className={styles.toggle}
        onClick={onToggleMath}
        aria-expanded={showMath}
      >
        {showMath ? 'Hide maths' : 'Show more maths'}
      </button>

      {showMath && (
        <div className={styles.math}>
          <div className={styles.mathValues}>
            <p>
              <strong>Stay:</strong> {formatProbability(stayProb)} (
              {formatFraction(config.carCount, config.totalDoors)})
            </p>
            <p>
              <strong>Switch:</strong> {formatProbability(switchProb)} (
              {formatFraction(
                config.carCount * (config.totalDoors - 1),
                config.totalDoors * (config.totalDoors - 1 - config.revealCount),
              )}
              )
            </p>
          </div>
          <MathBlock latex={combined} />
          <p className={styles.formulaNote}>
            C = cars, D = doors, R = goat doors revealed by the host.
          </p>
        </div>
      )}
    </aside>
  );
}
