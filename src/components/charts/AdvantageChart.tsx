import type { SimulationPoint } from '../../domain/config';
import { formatProbability } from '../../domain/probability';
import styles from './AdvantageChart.module.css';

interface AdvantageChartProps {
  stayTimeline: SimulationPoint[];
  switchTimeline: SimulationPoint[];
  theoreticalGap: number;
}

function buildAdvantagePath(
  stay: SimulationPoint[],
  switchPts: SimulationPoint[],
  width: number,
  height: number,
): string {
  if (stay.length === 0 || switchPts.length === 0) return '';

  const points = stay.map((s, i) => {
    const sw = switchPts[i] ?? switchPts[switchPts.length - 1];
    const gap = (sw?.empiricalWinProbability ?? 0) - s.empiricalWinProbability;
    const maxTrial = stay[stay.length - 1]?.trial ?? 1;
    const x = (s.trial / maxTrial) * width;
    const y = height / 2 - gap * height;
    return { x, y };
  });

  return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
}

export function AdvantageChart({
  stayTimeline,
  switchTimeline,
  theoreticalGap,
}: AdvantageChartProps) {
  const width = 400;
  const height = 160;
  const path = buildAdvantagePath(stayTimeline, switchTimeline, width, height);
  const lastStay = stayTimeline[stayTimeline.length - 1];
  const lastSwitch = switchTimeline[switchTimeline.length - 1];
  const currentGap =
    (lastSwitch?.empiricalWinProbability ?? 0) - (lastStay?.empiricalWinProbability ?? 0);

  const summary = `Switch advantage over stay. Current gap: ${formatProbability(currentGap)}. Theoretical gap: ${formatProbability(theoreticalGap)}.`;

  return (
    <figure className={styles.chart} aria-label={summary}>
      <figcaption className={styles.title}>
        Switch advantage (switch win rate − stay win rate)
      </figcaption>
      <svg viewBox={`0 0 ${width} ${height + 40}`} className={styles.svg} role="img" aria-hidden="true">
        <line
          x1="0"
          y1={height / 2}
          x2={width}
          y2={height / 2}
          className={styles.zeroLine}
        />
        <line
          x1="0"
          y1={height / 2 - theoreticalGap * height}
          x2={width}
          y2={height / 2 - theoreticalGap * height}
          className={styles.theoreticalLine}
        />
        {path && <path d={path} className={styles.advantageLine} fill="none" />}
        <text x="0" y={height + 24} className={styles.axisLabel}>Trials →</text>
        <text x="0" y="12" className={styles.axisLabel}>Advantage</text>
      </svg>
      <p className={styles.summary}>{summary}</p>
      <p className={styles.hint}>
        Above the centre line means switching is winning more often than staying.
      </p>
    </figure>
  );
}
