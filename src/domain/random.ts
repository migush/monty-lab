export interface RandomSource {
  next(): number;
}

export function createSeededRandom(seed: string): RandomSource {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  let state = hash || 1;

  return {
    next(): number {
      state = (state + 0x6d2b79f5) | 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
  };
}

export function createDefaultRandom(): RandomSource {
  return {
    next(): number {
      return Math.random();
    },
  };
}

export function shuffle<T>(items: T[], random: RandomSource): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random.next() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickRandom<T>(items: T[], random: RandomSource): T {
  if (items.length === 0) {
    throw new Error('Cannot pick from an empty list');
  }
  return items[Math.floor(random.next() * items.length)]!;
}

export function pickRandomSubset<T>(
  items: T[],
  count: number,
  random: RandomSource,
): T[] {
  if (count > items.length) {
    throw new Error('Cannot pick more items than available');
  }
  const shuffled = shuffle(items, random);
  return shuffled.slice(0, count);
}
