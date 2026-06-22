import type { StrategyResult } from '../../domain/config';
import { formatProbability } from '../../domain/probability';
import styles from './WinLossStackedChart.module.css';

interface WinLossStackedChartProps {
  results: StrategyResult[];
}

const strategyLabels: Record<string, string> = {
  'always-stay': 'Stay',
  'always-switch': 'Switch',
  random: 'Random',
};

const strategyColors: Record<string, string> = {
  'always-stay': 'var(--color-stay)',
  'always-switch': 'var(--color-switch)',
  random: 'var(--color-primary)',
};

export function WinLossStackedChart({ results }: WinLossStackedChartProps) {
  return (
    <figure className={styles.chart} aria-label="Stacked win and loss bars by strategy">
      <figcaption className={styles.title}>Stacked outcomes</figcaption>
      <div className={styles.bars}>
        {results.map((r) => {
          const total = r.wins + r.losses;
          const winPct = total > 0 ? (r.wins / total) * 100 : 0;
          const lossPct = 100 - winPct;
          const label = strategyLabels[r.strategy] ?? r.strategy;
          const color = strategyColors[r.strategy] ?? 'var(--color-primary)';
          const summary = `${label}: ${r.wins} wins (${formatProbability(r.empiricalWinProbability)}), ${r.losses} losses`;

          return (
            <div key={r.strategy} className={styles.barRow} aria-label={summary}>
              <span className={styles.barLabel}>{label}</span>
              <div className={styles.stack} role="presentation">
                <div
                  className={styles.winSegment}
                  style={{ width: `${winPct}%`, background: color }}
                  title={`${r.wins} wins`}
                />
                <div
                  className={styles.lossSegment}
                  style={{ width: `${lossPct}%` }}
                  title={`${r.losses} losses`}
                />
              </div>
              <span className={styles.barValue}>{formatProbability(r.empiricalWinProbability)}</span>
            </div>
          );
        })}
      </div>
      <ul className={styles.legend}>
        <li><span className={styles.winSwatch} /> Wins</li>
        <li><span className={styles.lossSwatch} /> Losses</li>
      </ul>
    </figure>
  );
}
