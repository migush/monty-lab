import { describe, expect, it } from 'vitest';
import { classicConfig } from '../domain/config';
import { runSimulation } from '../domain/simulation';
import { buildCsvContent } from '../storage/export';

describe('export', () => {
  it('builds CSV content from simulation result', () => {
    const result = runSimulation({
      config: classicConfig,
      trials: 100,
      strategies: ['always-stay', 'always-switch'],
      seed: 'export-test',
    });
    const csv = buildCsvContent(result);
    expect(csv).toContain('strategy');
    expect(csv).toContain('always-stay');
    expect(csv).toContain('always-switch');
  });
});
