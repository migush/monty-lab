import { describe, expect, it } from 'vitest';
import { getFieldError, getGeneralError, validateConfig } from '../domain/validation';
import { classicConfig } from '../domain/config';

describe('field-level validation helpers', () => {
  it('returns error for a specific field', () => {
    const result = validateConfig({ ...classicConfig, carCount: 0 });
    expect(getFieldError(result, 'carCount')).toMatch(/at least 1 car/i);
    expect(getFieldError(result, 'goatCount')).toBeNull();
  });

  it('returns general error for mismatched totals', () => {
    const result = validateConfig({ ...classicConfig, totalDoors: 5 });
    expect(getGeneralError(result)).toMatch(/equal cars plus goats/i);
  });
});
