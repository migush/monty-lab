import { describe, expect, it } from 'vitest';
import { classicConfig } from '../domain/config';
import { validateConfig, getFirstErrorMessage } from '../domain/validation';

describe('validateConfig', () => {
  it('accepts the classic configuration', () => {
    const result = validateConfig(classicConfig);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('rejects zero cars', () => {
    const result = validateConfig({ ...classicConfig, carCount: 0 });
    expect(result.valid).toBe(false);
    expect(getFirstErrorMessage(result)).toMatch(/at least 1 car/i);
  });

  it('rejects zero goats', () => {
    const result = validateConfig({ ...classicConfig, goatCount: 0 });
    expect(result.valid).toBe(false);
    expect(getFirstErrorMessage(result)).toMatch(/at least 1 goat/i);
  });

  it('rejects when doors do not equal cars plus goats', () => {
    const result = validateConfig({ ...classicConfig, totalDoors: 5 });
    expect(result.valid).toBe(false);
    expect(getFirstErrorMessage(result)).toMatch(/equal cars plus goats/i);
  });

  it('rejects reveal count greater than safe goat count', () => {
    const result = validateConfig({ ...classicConfig, revealCount: 2 });
    expect(result.valid).toBe(false);
    expect(getFirstErrorMessage(result)).toMatch(/at most 1 goat/i);
  });

  it('rejects negative values', () => {
    const result = validateConfig({ ...classicConfig, revealCount: -1 });
    expect(result.valid).toBe(false);
  });

  it('rejects non-integer values', () => {
    const result = validateConfig({ ...classicConfig, totalDoors: 3.5 });
    expect(result.valid).toBe(false);
  });

  it('accepts 10-door classic-like configuration', () => {
    const result = validateConfig({
      totalDoors: 10,
      carCount: 1,
      goatCount: 9,
      revealCount: 8,
      hostPolicy: 'fair-random-goat',
    });
    expect(result.valid).toBe(true);
  });
});
