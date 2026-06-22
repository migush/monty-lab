import type { SimulationVisualization } from './visualization-types';
import {
  buildSimulationChartData,
  getAvailableVisualizations,
} from './visualization-types';
import type { SimulationResult } from '../../domain/config';
import { StaySwitchComparison, ProbabilityBar } from './ProbabilityBar';
import { ConvergenceChart } from './ConvergenceChart';
import { HundredGamesGrid } from './TrialTable';
import { DonutChart } from './DonutChart';
import { WinLossStackedChart } from './WinLossStackedChart';
import { AdvantageChart } from './AdvantageChart';
import { VisualizationSelector } from './VisualizationSelector';
import styles from './SimulationVisualizationPanel.module.css';

interface SimulationVisualizationPanelProps {
  result: SimulationResult;
  visualization: SimulationVisualization;
  onVisualizationChange: (viz: SimulationVisualization) => void;
}

export function SimulationVisualizationPanel({
  result,
  visualization,
  onVisualizationChange,
}: SimulationVisualizationPanelProps) {
  const data = buildSimulationChartData(result);
  const available = getAvailableVisualizations(data.isCompare);

  const activeViz = available.some((o) => o.id === visualization)
    ? visualization
    : 'bars';

  return (
    <section className={styles.panel} aria-label="Simulation results visualisation">
      <VisualizationSelector
        value={activeViz}
        options={available}
        onChange={onVisualizationChange}
      />

      <div className={styles.vizArea} aria-live="polite">
        {renderVisualization(activeViz, data)}
      </div>
    </section>
  );
}

function renderVisualization(
  viz: SimulationVisualization,
  data: ReturnType<typeof buildSimulationChartData>,
) {
  const { result, stayResult, switchResult, primaryResult } = data;
  const gridTotal = Math.min(100, result.trials);

  switch (viz) {
    case 'bars':
      if (data.isCompare && stayResult && switchResult) {
        return (
          <StaySwitchComparison
            stayValue={stayResult.empiricalWinProbability}
            switchValue={switchResult.empiricalWinProbability}
            theoreticalStay={result.theoreticalStayProbability}
            theoreticalSwitch={result.theoreticalSwitchProbability}
          />
        );
      }
      if (primaryResult) {
        const theoretical =
          primaryResult.strategy === 'always-switch'
            ? result.theoreticalSwitchProbability
            : result.theoreticalStayProbability;
        const label =
          primaryResult.strategy === 'always-switch' ? 'Switch' : 'Stay';
        return (
          <ProbabilityBar
            label={label}
            value={primaryResult.empiricalWinProbability}
            theoretical={theoretical}
            color={
              primaryResult.strategy === 'always-switch'
                ? 'var(--color-switch)'
                : 'var(--color-stay)'
            }
          />
        );
      }
      return null;

    case 'convergence':
      if (stayResult && switchResult) {
        return (
          <ConvergenceChart
            title="Convergence over trials"
            stayTimeline={stayResult.timeline}
            switchTimeline={switchResult.timeline}
            theoreticalStay={result.theoreticalStayProbability}
            theoreticalSwitch={result.theoreticalSwitchProbability}
          />
        );
      }
      if (primaryResult) {
        return (
          <ConvergenceChart
            title="Convergence over trials"
            stayTimeline={primaryResult.timeline}
            switchTimeline={primaryResult.timeline}
            theoreticalStay={
              primaryResult.strategy === 'always-switch'
                ? result.theoreticalSwitchProbability
                : result.theoreticalStayProbability
            }
            theoreticalSwitch={
              primaryResult.strategy === 'always-switch'
                ? result.theoreticalSwitchProbability
                : result.theoreticalStayProbability
            }
          />
        );
      }
      return null;

    case 'grid':
      if (data.isCompare && stayResult && switchResult) {
        return (
          <div className={styles.gridPair}>
            <HundredGamesGrid
              title="Stay"
              wins={Math.round(stayResult.empiricalWinProbability * gridTotal)}
              total={gridTotal}
            />
            <HundredGamesGrid
              title="Switch"
              wins={Math.round(switchResult.empiricalWinProbability * gridTotal)}
              total={gridTotal}
            />
          </div>
        );
      }
      if (primaryResult) {
        return (
          <HundredGamesGrid
            wins={Math.round(primaryResult.empiricalWinProbability * gridTotal)}
            total={gridTotal}
          />
        );
      }
      return null;

    case 'donut':
      return <DonutChart results={result.strategyResults} />;

    case 'stacked':
      return <WinLossStackedChart results={result.strategyResults} />;

    case 'advantage':
      if (stayResult && switchResult) {
        const theoreticalGap =
          result.theoreticalSwitchProbability - result.theoreticalStayProbability;
        return (
          <AdvantageChart
            stayTimeline={stayResult.timeline}
            switchTimeline={switchResult.timeline}
            theoreticalGap={theoreticalGap}
          />
        );
      }
      return (
        <p className={styles.unavailable}>
          Switch advantage chart requires compare mode (stay vs switch).
        </p>
      );

    default:
      return null;
  }
}
