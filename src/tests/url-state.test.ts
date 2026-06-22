import { describe, expect, it } from 'vitest';
import { parseUrlState, buildShareUrl } from '../storage/url-state';

describe('url-state', () => {
  it('parses valid simulation URL params', () => {
    const state = parseUrlState('mode=simulation&doors=10&cars=1&goats=9&reveals=8&trials=500');
    expect(state.mode).toBe('simulation');
    expect(state.config.totalDoors).toBe(10);
    expect(state.config.carCount).toBe(1);
    expect(state.config.goatCount).toBe(9);
    expect(state.config.revealCount).toBe(8);
    expect(state.trials).toBe(500);
  });

  it('falls back to classic config for invalid params', () => {
    const state = parseUrlState('doors=5&cars=1&goats=1&reveals=5');
    expect(state.config.totalDoors).toBe(3);
    expect(state.config.carCount).toBe(1);
  });

  it('builds shareable URL', () => {
    const url = buildShareUrl({
      mode: 'simulation',
      config: {
        totalDoors: 3,
        carCount: 1,
        goatCount: 2,
        revealCount: 1,
        hostPolicy: 'fair-random-goat',
      },
      trials: 1000,
      seed: 'demo',
    });
    expect(url).toContain('mode=simulation');
    expect(url).toContain('doors=3');
    expect(url).toContain('seed=demo');
  });
});
