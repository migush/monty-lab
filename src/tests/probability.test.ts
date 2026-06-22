import { describe, expect, it } from 'vitest';
import { classicConfig } from '../domain/config';
import {
  calculateStayProbability,
  calculateSwitchProbability,
  formatFraction,
  formatProbability,
} from '../domain/probability';

describe('probability formulas', () => {
  it('returns 1/3 and 2/3 for classic config', () => {
    expect(calculateStayProbability(classicConfig)).toBeCloseTo(1 / 3);
    expect(calculateSwitchProbability(classicConfig)).toBeCloseTo(2 / 3);
  });

  it('returns 1/10 and 9/10 for 10-door classic-like config', () => {
    const config = {
      totalDoors: 10,
      carCount: 1,
      goatCount: 9,
      revealCount: 8,
      hostPolicy: 'fair-random-goat' as const,
    };
    expect(calculateStayProbability(config)).toBeCloseTo(0.1);
    expect(calculateSwitchProbability(config)).toBeCloseTo(0.9);
  });

  it('returns 2/5 and 8/15 for D=5,C=2,G=3,R=1', () => {
    const config = {
      totalDoors: 5,
      carCount: 2,
      goatCount: 3,
      revealCount: 1,
      hostPolicy: 'fair-random-goat' as const,
    };
    expect(calculateStayProbability(config)).toBeCloseTo(2 / 5);
    expect(calculateSwitchProbability(config)).toBeCloseTo(8 / 15);
  });

  it('formats percentages and fractions', () => {
    expect(formatProbability(2 / 3)).toBe('66.7%');
    expect(formatFraction(2, 3)).toBe('2/3');
  });
});
