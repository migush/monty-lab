import { create } from 'zustand';
import type { GameConfig, GameRound } from '../domain/config';
import { classicConfig } from '../domain/config';
import {
  beginSwitch,
  createRandomSource,
  createRound,
  moveToExplanation,
  resolveStay,
  resolveSwitch,
  revealHostDoors,
  selectInitialDoor,
} from '../domain/game';

interface GameStore {
  config: GameConfig;
  round: GameRound | null;
  history: Array<{ result: 'win' | 'loss'; decision: 'stay' | 'switch' }>;
  startRound: () => void;
  selectDoor: (doorId: number) => void;
  stay: () => void;
  beginSwitchFlow: () => void;
  switchToDoor: (doorId: number) => void;
  showExplanation: () => void;
  setConfig: (config: GameConfig) => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  config: classicConfig,
  round: null,
  history: [],

  startRound: () => {
    const round = createRound(get().config);
    set({ round });
  },

  selectDoor: (doorId) => {
    const { round } = get();
    if (!round) return;
    let updated = selectInitialDoor(round, doorId);
    const random = createRandomSource();
    updated = revealHostDoors(updated, random);
    set({ round: updated });
  },

  stay: () => {
    const { round } = get();
    if (!round) return;
    const updated = resolveStay(round);
    set((state) => ({
      round: updated,
      history: updated.result
        ? [...state.history, { result: updated.result, decision: 'stay' }]
        : state.history,
    }));
  },

  beginSwitchFlow: () => {
    const { round } = get();
    if (!round) return;
    const updated = beginSwitch(round);
    set({ round: updated });
  },

  switchToDoor: (doorId) => {
    const { round } = get();
    if (!round) return;
    const updated = resolveSwitch(round, doorId);
    set((state) => ({
      round: updated,
      history: updated.result
        ? [...state.history, { result: updated.result, decision: 'switch' }]
        : state.history,
    }));
  },

  showExplanation: () => {
    const { round } = get();
    if (!round) return;
    set({ round: moveToExplanation(round) });
  },

  setConfig: (config) => set({ config }),
}));
