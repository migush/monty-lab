import type { GameConfig } from '../domain/config';
import { classicConfig } from '../domain/config';
import { validateConfig } from '../domain/validation';

export type AppMode = 'play' | 'simulation';

export interface UrlState {
  mode: AppMode;
  config: GameConfig;
  trials: number;
  seed?: string;
}

const DEFAULT_TRIALS = 1000;

function parsePositiveInt(value: string | null, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number.parseInt(value, 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export function parseUrlState(search: string): UrlState {
  const params = new URLSearchParams(search);
  const config: GameConfig = {
    totalDoors: parsePositiveInt(params.get('doors'), classicConfig.totalDoors),
    carCount: parsePositiveInt(params.get('cars'), classicConfig.carCount),
    goatCount: parsePositiveInt(params.get('goats'), classicConfig.goatCount),
    revealCount: parsePositiveInt(params.get('reveals'), classicConfig.revealCount),
    hostPolicy: 'fair-random-goat',
  };

  const validation = validateConfig(config);
  const safeConfig = validation.valid ? config : classicConfig;

  const modeParam = params.get('mode');
  const mode: AppMode = modeParam === 'simulation' ? 'simulation' : 'play';

  return {
    mode,
    config: safeConfig,
    trials: parsePositiveInt(params.get('trials'), DEFAULT_TRIALS),
    seed: params.get('seed') ?? undefined,
  };
}

export function buildShareUrl(state: UrlState): string {
  const params = new URLSearchParams();
  params.set('mode', state.mode);
  params.set('doors', String(state.config.totalDoors));
  params.set('cars', String(state.config.carCount));
  params.set('goats', String(state.config.goatCount));
  params.set('reveals', String(state.config.revealCount));
  if (state.mode === 'simulation') {
    params.set('trials', String(state.trials));
    if (state.seed) params.set('seed', state.seed);
  }
  const url = new URL(window.location.href);
  url.search = params.toString();
  return url.toString();
}
