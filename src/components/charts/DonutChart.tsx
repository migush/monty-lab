import { formatProbability } from '../../domain/probability';
import type { StrategyResult } from '../../domain/config';
import styles from './DonutChart.module.css';

interface DonutChartProps {
  results: StrategyResult[];
}

function DonutRing({
  label,
  wins,
  losses,
  color,
}: {
  label: string;
  wins: number;
  losses: number;
  color: string;
}) {
  const total = wins + losses;
  const winRate = total > 0 ? wins / total : 0;
  const circumference = 2 * Math.PI * 40;
  const winLength = circumference * winRate;
  const summary = `${label}: ${wins} wins, ${losses} losses (${formatProbability(winRate)})`;

  return (
    <figure className={styles.ring} aria-label={summary}>
      <figcaption className={styles.label}>{label}</figcaption>
      <svg viewBox="0 0 100 100" className={styles.svg} role="img" aria-hidden="true">
        <circle cx="50" cy="50" r="40" className={styles.track} />
        <circle
          cx="50"
          cy="50"
          r="40"
          className={styles.winArc}
          stroke={color}
          strokeDasharray={`${winLength} ${circumference - winLength}`}
          transform="rotate(-90 50 50)"
        />
        <text x="50" y="48" className={styles.percent} textAnchor="middle">
          {formatProbability(winRate)}
        </text>
        <text x="50" y="62" className={styles.sub} textAnchor="middle">
          wins
        </text>
      </svg>
      <p className={styles.stats}>
        {wins}W / {losses}L
      </p>
      <p className={styles.srOnly}>{summary}</p>
    </figure>
  );
}

const strategyColors: Record<string, string> = {
  'always-stay': 'var(--color-stay)',
  'always-switch': 'var(--color-switch)',
  random: 'var(--color-primary)',
};

const strategyLabels: Record<string, string> = {
  'always-stay': 'Stay',
  'always-switch': 'Switch',
  random: 'Random',
};

export function DonutChart({ results }: DonutChartProps) {
  return (
    <div className={styles.chart} aria-label="Win loss donut charts">
      <h3 className={styles.title}>Win / loss rings</h3>
      <div className={styles.rings}>
        {results.map((r) => (
          <DonutRing
            key={r.strategy}
            label={strategyLabels[r.strategy] ?? r.strategy}
            wins={r.wins}
            losses={r.losses}
            color={strategyColors[r.strategy] ?? 'var(--color-primary)'}
          />
        ))}
      </div>
    </div>
  );
}
