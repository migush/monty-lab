import { describe, expect, it } from 'vitest';
import { classicConfig } from '../domain/config';
import { runSimulation } from '../domain/simulation';

describe('simulation', () => {
  it('approximates classic probabilities over many trials', () => {
    const result = runSimulation({
      config: classicConfig,
      trials: 50_000,
      strategies: ['always-stay', 'always-switch'],
      seed: 'convergence-test',
    });

    const stay = result.strategyResults.find((s) => s.strategy === 'always-stay')!;
    const switchResult = result.strategyResults.find((s) => s.strategy === 'always-switch')!;

    expect(stay.empiricalWinProbability).toBeCloseTo(1 / 3, 1);
    expect(switchResult.empiricalWinProbability).toBeCloseTo(2 / 3, 1);
    expect(result.theoreticalStayProbability).toBeCloseTo(1 / 3);
    expect(result.theoreticalSwitchProbability).toBeCloseTo(2 / 3);
  });

  it('is reproducible with the same seed', () => {
    const input = {
      config: classicConfig,
      trials: 1000,
      strategies: ['always-stay', 'always-switch'] as const,
      seed: 'repeatable',
    };
    const first = runSimulation({ ...input, strategies: [...input.strategies] });
    const second = runSimulation({ ...input, strategies: [...input.strategies] });
    expect(first.strategyResults[0]?.wins).toBe(second.strategyResults[0]?.wins);
    expect(first.strategyResults[1]?.wins).toBe(second.strategyResults[1]?.wins);
  });

  it('produces timeline points', () => {
    const result = runSimulation({
      config: classicConfig,
      trials: 100,
      strategies: ['always-stay'],
      seed: 'timeline',
    });
    expect(result.strategyResults[0]?.timeline.length).toBeGreaterThan(0);
  });
});
