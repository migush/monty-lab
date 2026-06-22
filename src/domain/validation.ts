import type { GameConfig } from './config';

export interface ValidationError {
  field: keyof GameConfig | 'general';
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}

function isPositiveInteger(value: number): boolean {
  return Number.isInteger(value) && value >= 0;
}

export function validateConfig(config: GameConfig): ValidationResult {
  const errors: ValidationError[] = [];
  const { totalDoors, carCount, goatCount, revealCount } = config;

  if (!isPositiveInteger(totalDoors) || totalDoors < 2) {
    errors.push({
      field: 'totalDoors',
      message: 'Total doors must be a whole number of at least 2.',
    });
  }

  if (!isPositiveInteger(carCount) || carCount < 1) {
    errors.push({
      field: 'carCount',
      message: 'You need at least 1 car.',
    });
  }

  if (!isPositiveInteger(goatCount) || goatCount < 1) {
    errors.push({
      field: 'goatCount',
      message: 'You need at least 1 goat.',
    });
  }

  if (!isPositiveInteger(revealCount)) {
    errors.push({
      field: 'revealCount',
      message: 'Reveal count must be a whole number of 0 or more.',
    });
  }

  if (
    isPositiveInteger(totalDoors) &&
    isPositiveInteger(carCount) &&
    isPositiveInteger(goatCount) &&
    totalDoors !== carCount + goatCount
  ) {
    errors.push({
      field: 'general',
      message: `Doors must equal cars plus goats. ${totalDoors} ≠ ${carCount} + ${goatCount}.`,
    });
  }

  if (
    isPositiveInteger(revealCount) &&
    isPositiveInteger(goatCount) &&
    revealCount > goatCount - 1
  ) {
    errors.push({
      field: 'revealCount',
      message: `The host can reveal at most ${goatCount - 1} goat door(s). If you pick a goat, one goat must stay hidden for the final choice.`,
    });
  }

  return { valid: errors.length === 0, errors };
}

export function getFirstErrorMessage(result: ValidationResult): string | null {
  return result.errors[0]?.message ?? null;
}

export function getFieldError(
  result: ValidationResult,
  field: ValidationError['field'],
): string | null {
  return result.errors.find((e) => e.field === field)?.message ?? null;
}

export function getGeneralError(result: ValidationResult): string | null {
  return result.errors.find((e) => e.field === 'general')?.message ?? null;
}
