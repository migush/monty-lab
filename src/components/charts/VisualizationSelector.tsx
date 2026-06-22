import type { SimulationVisualization, VisualizationOption } from './visualization-types';
import styles from './VisualizationSelector.module.css';

interface VisualizationSelectorProps {
  value: SimulationVisualization;
  options: VisualizationOption[];
  onChange: (value: SimulationVisualization) => void;
}

export function VisualizationSelector({
  value,
  options,
  onChange,
}: VisualizationSelectorProps) {
  return (
    <div className={styles.wrapper}>
      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Visualisation</legend>
        <div className={styles.options} role="radiogroup" aria-label="Choose visualisation type">
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={value === option.id}
              className={[
                styles.option,
                value === option.id ? styles.optionActive : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => onChange(option.id)}
            >
              <span className={styles.optionLabel}>{option.label}</span>
              <span className={styles.optionDesc}>{option.description}</span>
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
