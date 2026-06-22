import type { StrategyResult } from '../../domain/config';
import { formatProbability } from '../../domain/probability';
import styles from './TrialTable.module.css';

interface TrialTableProps {
  results: StrategyResult[];
}

export function TrialTable({ results }: TrialTableProps) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <caption className={styles.caption}>Simulation results by strategy</caption>
        <thead>
          <tr>
            <th scope="col">Strategy</th>
            <th scope="col">Wins</th>
            <th scope="col">Losses</th>
            <th scope="col">Win rate</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr key={r.strategy}>
              <td>{r.strategy}</td>
              <td>{r.wins}</td>
              <td>{r.losses}</td>
              <td>{formatProbability(r.empiricalWinProbability)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface HundredGamesGridProps {
  wins: number;
  total?: number;
  title?: string;
}

export function HundredGamesGrid({ wins, total = 100, title }: HundredGamesGridProps) {
  const cells = Array.from({ length: total }, (_, i) => i < wins);
  const defaultCaption = `Wins in ${total} games: ${wins}`;
  return (
    <figure className={styles.gridFigure} aria-label={`${title ? `${title}: ` : ''}${wins} wins out of ${total} games`}>
      <figcaption>{title ? `${title} — ` : ''}{defaultCaption}</figcaption>
      <div className={styles.grid} role="img" aria-hidden="true">
        {cells.map((won, i) => (
          <div
            key={i}
            className={won ? styles.win : styles.loss}
            title={won ? 'Win' : 'Loss'}
          />
        ))}
      </div>
    </figure>
  );
}
