import { useEffect, useState, type ReactNode } from 'react';
import type { GameConfig } from '../../domain/config';
import {
  getFieldError,
  getGeneralError,
  validateConfig,
} from '../../domain/validation';
import {
  calculateStayProbability,
  calculateSwitchProbability,
  formatProbability,
} from '../../domain/probability';
import { MathBlock, buildMontyHallFormulas } from '../education/MathBlock';
import styles from './SimulationConfigForm.module.css';

const TRIAL_PRESETS = [100, 1000, 10_000] as const;

interface SimulationConfigFormProps {
  config: GameConfig;
  trials: number;
  seed: string;
  mode: string;
  showAdvanced: boolean;
  onConfigChange: (config: GameConfig) => void;
  onTrialsChange: (trials: number) => void;
  onSeedChange: (seed: string) => void;
  onModeChange: (mode: string) => void;
  onToggleAdvanced: () => void;
  error: string | null;
}

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
  children: ReactNode;
}

function Field({ id, label, hint, error, children }: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {hint && <p className={styles.hint} id={`${id}-hint`}>{hint}</p>}
      {children}
      {error && (
        <p className={styles.fieldError} role="alert" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function SimulationConfigForm({
  config,
  trials,
  seed,
  mode,
  showAdvanced,
  onConfigChange,
  onTrialsChange,
  onSeedChange,
  onModeChange,
  onToggleAdvanced,
  error,
}: SimulationConfigFormProps) {
  const [showMoreOptions, setShowMoreOptions] = useState(Boolean(seed));

  useEffect(() => {
    if (seed) setShowMoreOptions(true);
  }, [seed]);

  const update = (field: keyof GameConfig, value: number) => {
    const next = { ...config, [field]: value };
    if (field === 'totalDoors' || field === 'carCount' || field === 'goatCount') {
      if (field !== 'goatCount') {
        next.goatCount = next.totalDoors - next.carCount;
      } else {
        next.totalDoors = next.carCount + next.goatCount;
      }
    }
    onConfigChange(next);
  };

  const validation = validateConfig(config);
  const generalError = getGeneralError(validation);

  let stayProb: number | null = null;
  let switchProb: number | null = null;
  if (validation.valid) {
    stayProb = calculateStayProbability(config);
    switchProb = calculateSwitchProbability(config);
  }

  const inputErrorClass = (field: keyof GameConfig) =>
    getFieldError(validation, field) ? styles.inputError : '';

  return (
    <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
      <h2>Configuration</h2>

      <section className={styles.primaryGroup} aria-labelledby="primary-config">
        <h3 id="primary-config" className={styles.groupTitle}>
          Quick setup
        </h3>

        <Field id="strategy" label="Strategy">
          <select
            id="strategy"
            value={mode}
            onChange={(e) => onModeChange(e.target.value)}
          >
            <option value="compare">Compare stay vs switch</option>
            <option value="always-stay">Always stay</option>
            <option value="always-switch">Always switch</option>
            <option value="random">Random stay/switch</option>
          </select>
        </Field>

        <Field
          id="trials"
          label="Trials"
          hint="How many games to simulate. More trials show clearer patterns."
        >
          <div className={styles.trialsRow}>
            <input
              id="trials"
              type="number"
              min={10}
              max={100_000}
              step={10}
              value={trials}
              onChange={(e) => onTrialsChange(Number(e.target.value))}
              aria-describedby="trials-hint"
            />
            <div className={styles.presets} role="group" aria-label="Trial presets">
              {TRIAL_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={[
                    styles.presetChip,
                    trials === preset ? styles.presetActive : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => onTrialsChange(preset)}
                  aria-pressed={trials === preset}
                  aria-label={`${preset.toLocaleString()} trials`}
                >
                  {preset.toLocaleString()}
                </button>
              ))}
            </div>
          </div>
        </Field>
      </section>

      {validation.valid && stayProb !== null && switchProb !== null && (
        <div className={styles.probabilityPreview} aria-live="polite">
          <p className={styles.previewLabel}>
            Theoretical: Stay ≈ {formatProbability(stayProb)}, Switch ≈{' '}
            {formatProbability(switchProb)}
          </p>
          <MathBlock
            latex={
              buildMontyHallFormulas(
                config.carCount,
                config.totalDoors,
                config.revealCount,
              ).combined
            }
          />
        </div>
      )}

      <div className={styles.secondaryToggles}>
        <button
          type="button"
          className={styles.sectionToggle}
          onClick={onToggleAdvanced}
          aria-expanded={showAdvanced}
        >
          {showAdvanced ? 'Hide advanced setup' : 'Advanced setup'}
        </button>
        <button
          type="button"
          className={styles.sectionToggle}
          onClick={() => setShowMoreOptions(!showMoreOptions)}
          aria-expanded={showMoreOptions}
        >
          {showMoreOptions ? 'Hide more options' : 'More options'}
        </button>
      </div>

      {showAdvanced && (
        <section className={styles.advancedSection} aria-labelledby="advanced-config">
          <h3 id="advanced-config" className={styles.groupTitle}>
            Door setup
          </h3>
          <p className={styles.hint}>
            Doors, cars, and goats stay in sync. Changing doors or cars updates goats
            automatically.
          </p>
          {generalError && (
            <p className={styles.fieldError} role="alert">
              {generalError}
            </p>
          )}
          <div className={styles.grid}>
            <Field
              id="doors"
              label="Doors"
              error={getFieldError(validation, 'totalDoors')}
            >
              <input
                id="doors"
                type="number"
                min={2}
                value={config.totalDoors}
                onChange={(e) => update('totalDoors', Number(e.target.value))}
                className={inputErrorClass('totalDoors')}
                aria-invalid={Boolean(getFieldError(validation, 'totalDoors'))}
              />
            </Field>
            <Field
              id="cars"
              label="Cars"
              error={getFieldError(validation, 'carCount')}
            >
              <input
                id="cars"
                type="number"
                min={1}
                value={config.carCount}
                onChange={(e) => update('carCount', Number(e.target.value))}
                className={inputErrorClass('carCount')}
                aria-invalid={Boolean(getFieldError(validation, 'carCount'))}
              />
            </Field>
            <Field
              id="goats"
              label="Goats"
              error={getFieldError(validation, 'goatCount')}
            >
              <input
                id="goats"
                type="number"
                min={1}
                value={config.goatCount}
                onChange={(e) => update('goatCount', Number(e.target.value))}
                className={inputErrorClass('goatCount')}
                aria-invalid={Boolean(getFieldError(validation, 'goatCount'))}
              />
            </Field>
            <Field
              id="reveals"
              label="Host reveals"
              error={getFieldError(validation, 'revealCount')}
            >
              <input
                id="reveals"
                type="number"
                min={0}
                value={config.revealCount}
                onChange={(e) => update('revealCount', Number(e.target.value))}
                className={inputErrorClass('revealCount')}
                aria-invalid={Boolean(getFieldError(validation, 'revealCount'))}
              />
            </Field>
          </div>
        </section>
      )}

      {showMoreOptions && (
        <section className={styles.moreSection} aria-labelledby="more-options">
          <h3 id="more-options" className={styles.groupTitle}>
            More options
          </h3>
          <Field
            id="seed"
            label="Random seed (optional)"
            hint="Use the same seed to reproduce identical simulation results."
          >
            <input
              id="seed"
              type="text"
              value={seed}
              onChange={(e) => onSeedChange(e.target.value)}
              placeholder="e.g. classroom-demo"
              aria-describedby="seed-hint"
            />
          </Field>
        </section>
      )}

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
