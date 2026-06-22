import type { SimulationPoint } from '../../domain/config';
import { formatProbability } from '../../domain/probability';
import styles from './ConvergenceChart.module.css';

interface ConvergenceChartProps {
  title: string;
  stayTimeline: SimulationPoint[];
  switchTimeline: SimulationPoint[];
  theoreticalStay: number;
  theoreticalSwitch: number;
}

function buildPath(points: SimulationPoint[], width: number, height: number): string {
  if (points.length === 0) return '';
  const maxTrial = points[points.length - 1]?.trial ?? 1;
  return points
    .map((p, i) => {
      const x = (p.trial / maxTrial) * width;
      const y = height - p.empiricalWinProbability * height;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');
}

export function ConvergenceChart({
  title,
  stayTimeline,
  switchTimeline,
  theoreticalStay,
  theoreticalSwitch,
}: ConvergenceChartProps) {
  const width = 400;
  const height = 200;
  const stayPath = buildPath(stayTimeline, width, height);
  const switchPath = buildPath(switchTimeline, width, height);

  const lastStay = stayTimeline[stayTimeline.length - 1];
  const lastSwitch = switchTimeline[switchTimeline.length - 1];

  const summary = `Convergence chart. Stay ends at ${formatProbability(lastStay?.empiricalWinProbability ?? 0)} versus theoretical ${formatProbability(theoreticalStay)}. Switch ends at ${formatProbability(lastSwitch?.empiricalWinProbability ?? 0)} versus theoretical ${formatProbability(theoreticalSwitch)}.`;

  return (
    <figure className={styles.chart} aria-label={summary}>
      <figcaption className={styles.title}>{title}</figcaption>
      <svg
        viewBox={`0 0 ${width} ${height + 30}`}
        className={styles.svg}
        role="img"
        aria-hidden="true"
      >
        <line x1="0" y1={height * (1 - theoreticalStay)} x2={width} y2={height * (1 - theoreticalStay)} className={styles.theoreticalStay} />
        <line x1="0" y1={height * (1 - theoreticalSwitch)} x2={width} y2={height * (1 - theoreticalSwitch)} className={styles.theoreticalSwitch} />
        {stayPath && <path d={stayPath} className={styles.stayLine} fill="none" />}
        {switchPath && <path d={switchPath} className={styles.switchLine} fill="none" />}
        <text x="0" y={height + 20} className={styles.axisLabel}>Trials →</text>
        <text x="0" y="12" className={styles.axisLabel}>Win rate</text>
      </svg>
      <p className={styles.summary}>{summary}</p>
      <ul className={styles.legend}>
        <li><span className={styles.stayDot} /> Stay (empirical)</li>
        <li><span className={styles.switchDot} /> Switch (empirical)</li>
      </ul>
    </figure>
  );
}
