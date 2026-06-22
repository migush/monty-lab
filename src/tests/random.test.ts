import { describe, expect, it } from 'vitest';
import { createSeededRandom, shuffle } from '../domain/random';

describe('random', () => {
  it('produces deterministic results with the same seed', () => {
    const a = createSeededRandom('test-seed');
    const b = createSeededRandom('test-seed');
    const valuesA = Array.from({ length: 5 }, () => a.next());
    const valuesB = Array.from({ length: 5 }, () => b.next());
    expect(valuesA).toEqual(valuesB);
  });

  it('shuffles deterministically with seed', () => {
    const random = createSeededRandom('shuffle-seed');
    const first = shuffle([1, 2, 3, 4, 5], random);
    const random2 = createSeededRandom('shuffle-seed');
    const second = shuffle([1, 2, 3, 4, 5], random2);
    expect(first).toEqual(second);
  });
});
