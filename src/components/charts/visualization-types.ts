import type { SimulationResult, StrategyResult } from '../../domain/config';

export type SimulationVisualization =
  | 'bars'
  | 'convergence'
  | 'grid'
  | 'donut'
  | 'stacked'
  | 'advantage';

export interface VisualizationOption {
  id: SimulationVisualization;
  label: string;
  description: string;
  requiresCompare?: boolean;
}

export const visualizationOptions: VisualizationOption[] = [
  {
    id: 'bars',
    label: 'Probability bars',
    description: 'Compare empirical win rates with theoretical markers.',
  },
  {
    id: 'convergence',
    label: 'Convergence lines',
    description: 'Watch win rates stabilise as trials increase.',
  },
  {
    id: 'grid',
    label: 'Game grid',
    description: 'Each cell is one game — green wins, grey losses.',
  },
  {
    id: 'donut',
    label: 'Win/loss rings',
    description: 'Donut charts showing wins versus losses per strategy.',
  },
  {
    id: 'stacked',
    label: 'Stacked outcomes',
    description: 'Side-by-side stacked bars for wins and losses.',
  },
  {
    id: 'advantage',
    label: 'Switch advantage',
    description: 'How much switching beats staying over time (compare mode).',
    requiresCompare: true,
  },
];

export function getAvailableVisualizations(
  isCompare: boolean,
): VisualizationOption[] {
  return visualizationOptions.filter((o) => !o.requiresCompare || isCompare);
}

export interface SimulationChartData {
  result: SimulationResult;
  stayResult?: StrategyResult;
  switchResult?: StrategyResult;
  primaryResult?: StrategyResult;
  isCompare: boolean;
}

export function buildSimulationChartData(
  result: SimulationResult,
): SimulationChartData {
  const stayResult = result.strategyResults.find((s) => s.strategy === 'always-stay');
  const switchResult = result.strategyResults.find((s) => s.strategy === 'always-switch');
  const isCompare = Boolean(stayResult && switchResult);

  return {
    result,
    stayResult,
    switchResult,
    primaryResult: stayResult ?? switchResult ?? result.strategyResults[0],
    isCompare,
  };
}
