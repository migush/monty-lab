import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSimulationStore } from '../../state/simulation-store';
import { usePreferencesStore } from '../../state/preferences-store';
import { SimulationConfigForm } from '../../components/controls/SimulationConfigForm';
import { SimulationControls } from '../../components/controls/SimulationControls';
import { SimulationVisualizationPanel } from '../../components/charts/SimulationVisualizationPanel';
import { TrialTable } from '../../components/charts/TrialTable';
import { getSimulationExplanation } from '../../content/lessons';
import { validateConfig } from '../../domain/validation';
import { parseUrlState, buildShareUrl } from '../../storage/url-state';
import { exportSimulationCsv, exportSimulationJson } from '../../storage/export';
import type { SimulationMode } from '../../state/simulation-store';
import styles from './SimulationPage.module.css';

export function SimulationPage() {
  const [searchParams] = useSearchParams();
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [copyMessage, setCopyMessage] = useState('');

  const {
    config,
    trials,
    seed,
    mode,
    result,
    isRunning,
    isPaused,
    progress,
    error,
    setConfig,
    setTrials,
    setSeed,
    setMode,
    reset,
    run,
    pause,
    resume,
  } = useSimulationStore();

  const setLastMode = usePreferencesStore((s) => s.setLastMode);
  const simulationVisualization = usePreferencesStore((s) => s.simulationVisualization);
  const setSimulationVisualization = usePreferencesStore((s) => s.setSimulationVisualization);

  useEffect(() => {
    setLastMode('simulation');
    const urlState = parseUrlState(searchParams.toString());
    if (urlState.mode === 'simulation') {
      setConfig(urlState.config);
      setTrials(urlState.trials);
      if (urlState.seed) setSeed(urlState.seed);
      if (urlState.config.totalDoors !== 3) setShowAdvanced(true);
    }
  }, [searchParams, setConfig, setTrials, setSeed, setLastMode]);

  const validation = validateConfig(config);
  const simExplanation = getSimulationExplanation();

  const handleCopyLink = async () => {
    const url = buildShareUrl({
      mode: 'simulation',
      config,
      trials,
      seed: seed || undefined,
    });
    await navigator.clipboard.writeText(url);
    setCopyMessage('Link copied!');
    setTimeout(() => setCopyMessage(''), 2000);
  };

  return (
    <div className={styles.page}>
      <h1>Run a Simulation</h1>
      <p className={styles.intro}>
        Watch thousands of games play out automatically. Compare staying versus switching.
        Choose different visualisations to explore the results.
      </p>

      <div className={styles.layout}>
        <div className={styles.sidebar}>
          <SimulationConfigForm
            config={config}
            trials={trials}
            seed={seed}
            mode={mode}
            showAdvanced={showAdvanced}
            onConfigChange={setConfig}
            onTrialsChange={setTrials}
            onSeedChange={setSeed}
            onModeChange={(m) => setMode(m as SimulationMode)}
            onToggleAdvanced={() => setShowAdvanced(!showAdvanced)}
            error={error}
          />
          <SimulationControls
            isRunning={isRunning}
            isPaused={isPaused}
            progress={progress}
            canRun={validation.valid && !isRunning}
            onRun={run}
            onPause={pause}
            onResume={resume}
            onReset={reset}
            onExportCsv={() => result && exportSimulationCsv(result)}
            onExportJson={() => result && exportSimulationJson(result)}
            onCopyLink={handleCopyLink}
          />
          {copyMessage && <p role="status">{copyMessage}</p>}
        </div>

        <div className={styles.results}>
          {result ? (
            <>
              <SimulationVisualizationPanel
                result={result}
                visualization={simulationVisualization}
                onVisualizationChange={setSimulationVisualization}
              />
              <TrialTable results={result.strategyResults} />
            </>
          ) : (
            <div className={styles.placeholder}>
              <p>Configure settings and run a simulation to see results.</p>
              <p className={styles.placeholderHint}>
                After running, you can switch between probability bars, convergence lines,
                game grids, donut charts, and more.
              </p>
            </div>
          )}

          <aside className={styles.explanation}>
            <h2>{simExplanation.title}</h2>
            <p>{simExplanation.body}</p>
            {simExplanation.callout && <p className={styles.callout}>{simExplanation.callout}</p>}
          </aside>
        </div>
      </div>
    </div>
  );
}
