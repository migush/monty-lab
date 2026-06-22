import type { GameConfig } from './config';
import { validateConfig } from './validation';

export function calculateStayProbability(config: GameConfig): number {
  const validation = validateConfig(config);
  if (!validation.valid) {
    throw new Error(validation.errors[0]?.message ?? 'Invalid configuration');
  }
  return config.carCount / config.totalDoors;
}

export function calculateSwitchProbability(config: GameConfig): number {
  const validation = validateConfig(config);
  if (!validation.valid) {
    throw new Error(validation.errors[0]?.message ?? 'Invalid configuration');
  }
  const { totalDoors: D, carCount: C, revealCount: R } = config;
  const denominator = D * (D - 1 - R);
  if (denominator === 0) {
    throw new Error('Switch probability is undefined for this configuration');
  }
  return (C * (D - 1)) / denominator;
}

export function formatFraction(numerator: number, denominator: number): string {
  return `${numerator}/${denominator}`;
}

export function formatProbability(probability: number, decimals = 1): string {
  return `${(probability * 100).toFixed(decimals)}%`;
}

export function probabilityToFractionParts(
  probability: number,
  config: GameConfig,
): { numerator: number; denominator: number } {
  const stay = calculateStayProbability(config);
  if (Math.abs(probability - stay) < 1e-9) {
    return { numerator: config.carCount, denominator: config.totalDoors };
  }
  const switchProb = calculateSwitchProbability(config);
  const numerator = config.carCount * (config.totalDoors - 1);
  const denominator = config.totalDoors * (config.totalDoors - 1 - config.revealCount);
  if (Math.abs(probability - switchProb) < 1e-9) {
    return { numerator, denominator };
  }
  return {
    numerator: Math.round(probability * 1000),
    denominator: 1000,
  };
}
