import { create } from 'zustand';
import {
  loadPreferences,
  savePreferences,
  type Preferences,
} from '../storage/local-storage';

import type { SimulationVisualization } from '../components/charts/visualization-types';

interface PreferencesStore extends Preferences {
  hydrate: () => void;
  setTheme: (theme: Preferences['theme']) => void;
  setReducedMotion: (reducedMotion: boolean) => void;
  setLastMode: (lastMode: Preferences['lastMode']) => void;
  setExplanationLevel: (level: Preferences['explanationLevel']) => void;
  setSimulationVisualization: (visualization: SimulationVisualization) => void;
}

export const usePreferencesStore = create<PreferencesStore>((set) => ({
  ...loadPreferences(),

  hydrate: () => set(loadPreferences()),

  setTheme: (theme) => set(savePreferences({ theme })),

  setReducedMotion: (reducedMotion) => set(savePreferences({ reducedMotion })),

  setLastMode: (lastMode) => set(savePreferences({ lastMode })),

  setExplanationLevel: (explanationLevel) => set(savePreferences({ explanationLevel })),

  setSimulationVisualization: (simulationVisualization) =>
    set(savePreferences({ simulationVisualization })),
}));
