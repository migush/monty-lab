import type { SimulationVisualization } from '../components/charts/visualization-types';

export interface Preferences {
  theme: 'light' | 'dark' | 'system';
  reducedMotion: boolean;
  lastMode: 'play' | 'simulation';
  explanationLevel: 'simple' | 'detailed';
  simulationVisualization: SimulationVisualization;
}

const STORAGE_KEY = 'monty-lab-preferences';

const defaultPreferences: Preferences = {
  theme: 'system',
  reducedMotion: false,
  lastMode: 'play',
  explanationLevel: 'simple',
  simulationVisualization: 'bars',
};

export function loadPreferences(): Preferences {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultPreferences };
    const parsed = JSON.parse(raw) as Partial<Preferences>;
    return { ...defaultPreferences, ...parsed };
  } catch {
    return { ...defaultPreferences };
  }
}

export function savePreferences(prefs: Partial<Preferences>): Preferences {
  const current = loadPreferences();
  const next = { ...current, ...prefs };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function prefersReducedMotion(): boolean {
  const prefs = loadPreferences();
  if (prefs.reducedMotion) return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
