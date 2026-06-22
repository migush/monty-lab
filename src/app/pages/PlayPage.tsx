import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useGameStore } from '../../state/game-store';
import { usePreferencesStore } from '../../state/preferences-store';
import { DoorBoard } from '../../components/door-board/DoorBoard';
import { HostMessage } from '../../components/education/HostMessage';
import { ExplanationPanel } from '../../components/education/ExplanationPanel';
import { LiveRegion } from '../../components/accessibility/LiveRegion';
import { StaySwitchComparison } from '../../components/charts/ProbabilityBar';
import { calculateStayProbability, calculateSwitchProbability } from '../../domain/probability';
import styles from './PlayPage.module.css';

export function PlayPage() {
  const {
    round,
    config,
    history,
    startRound,
    selectDoor,
    stay,
    beginSwitchFlow,
    switchToDoor,
    showExplanation,
  } = useGameStore();

  const explanationLevel = usePreferencesStore((s) => s.explanationLevel);
  const setExplanationLevel = usePreferencesStore((s) => s.setExplanationLevel);
  const setLastMode = usePreferencesStore((s) => s.setLastMode);

  useEffect(() => {
    setLastMode('play');
    if (!round) startRound();
  }, [round, startRound, setLastMode]);

  const showMath = explanationLevel === 'detailed';
  const phase = round?.phase ?? 'initial-choice';

  const liveMessage = round?.result
    ? `You ${round.result === 'win' ? 'won' : 'lost'}. You chose to ${round.decision}.`
    : phase === 'stay-or-switch'
      ? 'Choose to stay or switch.'
      : '';

  return (
    <div className={styles.page}>
      <h1>Play the Classic Game</h1>

      <LiveRegion message={liveMessage} />

      <div className={styles.layout}>
        <section className={styles.game}>
          {round && (
            <>
              <DoorBoard
                doors={round.doors}
                phase={phase}
                onSelectDoor={selectDoor}
                onSwitchTarget={switchToDoor}
                disabled={phase === 'final-reveal' || phase === 'explanation'}
                showPrizes={phase === 'final-reveal' || phase === 'explanation'}
              />
              <HostMessage phase={phase} revealedDoorIds={round.hostRevealedDoorIds} />

              <div className={styles.actions}>
                {phase === 'initial-choice' && (
                  <p className={styles.hint}>Select a door to continue.</p>
                )}
                {(phase === 'stay-or-switch') && (
                  <>
                    <button type="button" onClick={stay} className={styles.primary}>
                      Stay
                    </button>
                    <button type="button" onClick={beginSwitchFlow} className={styles.primary}>
                      Switch
                    </button>
                  </>
                )}
                {phase === 'switch-target-choice' && (
                  <p className={styles.hint}>Pick which door to switch to.</p>
                )}
                {(phase === 'final-reveal' || phase === 'explanation') && round.result && (
                  <div className={styles.result} role="status">
                    <strong>
                      {round.result === 'win' ? 'You won!' : 'You lost.'}
                    </strong>
                    <p>
                      You chose to {round.decision}. Door {(round.finalChoiceDoorId ?? 0) + 1}{' '}
                      {round.result === 'win' ? 'had the car.' : 'had a goat.'}
                    </p>
                    {phase === 'final-reveal' && (
                      <button type="button" onClick={showExplanation}>
                        See explanation
                      </button>
                    )}
                    <button type="button" onClick={startRound} className={styles.primary}>
                      Play again
                    </button>
                  </div>
                )}
              </div>

              <StaySwitchComparison
                stayValue={calculateStayProbability(config)}
                switchValue={calculateSwitchProbability(config)}
                theoreticalStay={calculateStayProbability(config)}
                theoreticalSwitch={calculateSwitchProbability(config)}
              />
            </>
          )}
        </section>

        <ExplanationPanel
          phase={phase}
          config={config}
          showMath={showMath}
          onToggleMath={() =>
            setExplanationLevel(showMath ? 'simple' : 'detailed')
          }
        />
      </div>

      {history.length > 0 && (
        <section className={styles.history} aria-label="Round history">
          <h2>Recent rounds</h2>
          <ul>
            {history.slice(-5).reverse().map((h, i) => (
              <li key={i}>
                {h.decision} — {h.result}
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className={styles.back}>
        <Link to="/simulation">Try a simulation →</Link>
      </p>
    </div>
  );
}
