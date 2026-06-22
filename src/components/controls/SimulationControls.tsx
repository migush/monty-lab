import styles from './SimulationControls.module.css';

interface SimulationControlsProps {
  isRunning: boolean;
  isPaused: boolean;
  progress: number;
  canRun: boolean;
  onRun: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
  onExportCsv: () => void;
  onExportJson: () => void;
  onCopyLink: () => void;
}

export function SimulationControls({
  isRunning,
  isPaused,
  progress,
  canRun,
  onRun,
  onPause,
  onResume,
  onReset,
  onExportCsv,
  onExportJson,
  onCopyLink,
}: SimulationControlsProps) {
  return (
    <div className={styles.controls}>
      <div className={styles.buttons}>
        {!isRunning ? (
          <button type="button" onClick={onRun} disabled={!canRun} className={styles.primary}>
            Run simulation
          </button>
        ) : isPaused ? (
          <button type="button" onClick={onResume} className={styles.primary}>
            Resume
          </button>
        ) : (
          <button type="button" onClick={onPause} className={styles.secondary}>
            Pause
          </button>
        )}
        <button type="button" onClick={onReset} className={styles.secondary}>
          Reset
        </button>
      </div>

      {isRunning && (
        <div className={styles.progress} role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
          <div className={styles.progressBar} style={{ width: `${progress * 100}%` }} />
          <span className={styles.progressText}>{Math.round(progress * 100)}%</span>
        </div>
      )}

      <div className={styles.export}>
        <button type="button" onClick={onExportCsv}>Export CSV</button>
        <button type="button" onClick={onExportJson}>Export JSON</button>
        <button type="button" onClick={onCopyLink}>Copy share link</button>
      </div>
    </div>
  );
}
