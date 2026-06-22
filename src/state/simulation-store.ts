import { create } from 'zustand';
import type { GameConfig, SimulationResult, SimulationStrategy } from '../domain/config';
import { classicConfig } from '../domain/config';
import { runSimulation } from '../domain/simulation';
import { validateConfig } from '../domain/validation';

export type SimulationMode = 'compare' | SimulationStrategy;

interface SimulationStore {
  config: GameConfig;
  trials: number;
  seed: string;
  speed: number;
  mode: SimulationMode;
  result: SimulationResult | null;
  isRunning: boolean;
  isPaused: boolean;
  progress: number;
  error: string | null;
  setConfig: (config: GameConfig) => void;
  setTrials: (trials: number) => void;
  setSeed: (seed: string) => void;
  setSpeed: (speed: number) => void;
  setMode: (mode: SimulationMode) => void;
  reset: () => void;
  run: () => Promise<void>;
  pause: () => void;
  resume: () => void;
}

function getStrategies(mode: SimulationMode): SimulationStrategy[] {
  if (mode === 'compare') return ['always-stay', 'always-switch'];
  if (mode === 'random') return ['random'];
  return [mode];
}

let runToken = 0;

export const useSimulationStore = create<SimulationStore>((set, get) => ({
  config: classicConfig,
  trials: 1000,
  seed: '',
  speed: 50,
  mode: 'compare',
  result: null,
  isRunning: false,
  isPaused: false,
  progress: 0,
  error: null,

  setConfig: (config) => set({ config, error: null }),
  setTrials: (trials) => set({ trials }),
  setSeed: (seed) => set({ seed }),
  setSpeed: (speed) => set({ speed }),
  setMode: (mode) => set({ mode }),

  reset: () =>
    set({
      result: null,
      isRunning: false,
      isPaused: false,
      progress: 0,
      error: null,
    }),

  pause: () => set({ isPaused: true }),

  resume: () => set({ isPaused: false }),

  run: async () => {
    const state = get();
    const validation = validateConfig(state.config);
    if (!validation.valid) {
      set({ error: validation.errors[0]?.message ?? 'Invalid configuration' });
      return;
    }

    const token = ++runToken;
    set({ isRunning: true, isPaused: false, progress: 0, error: null, result: null });

    const strategies = getStrategies(state.mode);
    const batchSize = Math.max(10, Math.floor(state.trials / state.speed));
    let completed = 0;
    let partialResult: SimulationResult | null = null;

    while (completed < state.trials) {
      if (token !== runToken) return;
      while (get().isPaused && token === runToken) {
        await new Promise((r) => setTimeout(r, 100));
      }
      if (token !== runToken) return;

      const remaining = state.trials - completed;
      const batch = Math.min(batchSize, remaining);

      const batchResult = runSimulation({
        config: state.config,
        trials: batch,
        strategies,
        seed: state.seed ? `${state.seed}-${completed}` : undefined,
      });

      if (!partialResult) {
        partialResult = batchResult;
      } else {
        partialResult = mergeResults(partialResult, batchResult);
      }

      completed += batch;
      set({
        progress: completed / state.trials,
        result: partialResult,
      });

      await new Promise((r) => setTimeout(r, 16));
    }

    if (token === runToken) {
      set({ isRunning: false, progress: 1 });
    }
  },
}));

function mergeResults(a: SimulationResult, b: SimulationResult): SimulationResult {
  const strategyResults = a.strategyResults.map((sa) => {
    const sb = b.strategyResults.find((s) => s.strategy === sa.strategy);
    if (!sb) return sa;
    const wins = sa.wins + sb.wins;
    const losses = sa.losses + sb.losses;
    const trials = wins + losses;
    return {
      strategy: sa.strategy,
      wins,
      losses,
      empiricalWinProbability: wins / trials,
      timeline: [...sa.timeline, ...sb.timeline.map((p) => ({
        ...p,
        trial: p.trial + sa.wins + sa.losses,
      }))],
    };
  });

  return {
    ...a,
    trials: a.trials + b.trials,
    strategyResults,
  };
}
