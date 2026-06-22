import { formatProbability } from '../../domain/probability';
import styles from './ProbabilityBar.module.css';

interface ProbabilityBarProps {
  label: string;
  value: number;
  theoretical?: number;
  color?: string;
}

export function ProbabilityBar({ label, value, theoretical, color }: ProbabilityBarProps) {
  const percent = Math.min(100, Math.max(0, value * 100));
  const summary = `${label}: ${formatProbability(value)}${
    theoretical !== undefined ? `, theoretical ${formatProbability(theoretical)}` : ''
  }`;

  return (
    <div className={styles.bar} aria-label={summary}>
      <div className={styles.header}>
        <span>{label}</span>
        <span>{formatProbability(value)}</span>
      </div>
      <div className={styles.track} role="presentation">
        <div
          className={styles.fill}
          style={{ width: `${percent}%`, background: color ?? 'var(--color-primary)' }}
        />
        {theoretical !== undefined && (
          <div
            className={styles.theoretical}
            style={{ left: `${theoretical * 100}%` }}
            title={`Theoretical: ${formatProbability(theoretical)}`}
            aria-hidden="true"
          />
        )}
      </div>
      <p className={styles.srSummary}>{summary}</p>
    </div>
  );
}

interface StaySwitchComparisonProps {
  stayValue: number;
  switchValue: number;
  theoreticalStay: number;
  theoreticalSwitch: number;
}

export function StaySwitchComparison({
  stayValue,
  switchValue,
  theoreticalStay,
  theoreticalSwitch,
}: StaySwitchComparisonProps) {
  return (
    <div className={styles.comparison} aria-label="Stay versus switch comparison">
      <ProbabilityBar
        label="Stay"
        value={stayValue}
        theoretical={theoreticalStay}
        color="var(--color-stay)"
      />
      <ProbabilityBar
        label="Switch"
        value={switchValue}
        theoretical={theoreticalSwitch}
        color="var(--color-switch)"
      />
    </div>
  );
}
