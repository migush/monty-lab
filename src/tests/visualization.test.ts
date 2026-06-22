import { describe, expect, it } from 'vitest';
import {
  buildSimulationChartData,
  getAvailableVisualizations,
} from '../components/charts/visualization-types';
import { runSimulation } from '../domain/simulation';
import { classicConfig } from '../domain/config';

describe('simulation visualizations', () => {
  it('offers advantage chart only in compare mode', () => {
    const compare = getAvailableVisualizations(true);
    const single = getAvailableVisualizations(false);
    expect(compare.some((o) => o.id === 'advantage')).toBe(true);
    expect(single.some((o) => o.id === 'advantage')).toBe(false);
  });

  it('builds chart data from compare simulation', () => {
    const result = runSimulation({
      config: classicConfig,
      trials: 500,
      strategies: ['always-stay', 'always-switch'],
      seed: 'viz-test',
    });
    const data = buildSimulationChartData(result);
    expect(data.isCompare).toBe(true);
    expect(data.stayResult?.wins).toBeGreaterThan(0);
    expect(data.switchResult?.wins).toBeGreaterThan(0);
  });
});
