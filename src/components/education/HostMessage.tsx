import type { GamePhase } from '../../domain/config';
import styles from './HostMessage.module.css';

interface HostMessageProps {
  phase: GamePhase;
  revealedDoorIds: number[];
}

export function HostMessage({ phase, revealedDoorIds }: HostMessageProps) {
  let message = 'Pick a door to begin.';

  if (phase === 'host-reveal') {
    message = 'The host is opening a goat door…';
  } else if (phase === 'stay-or-switch' || phase === 'switch-target-choice') {
    const doors = revealedDoorIds.map((id) => id + 1).join(', ');
    message = `The host opened door${revealedDoorIds.length > 1 ? 's' : ''} ${doors}. All revealed doors contain goats. Stay or switch?`;
  } else if (phase === 'final-reveal' || phase === 'explanation') {
    message = 'All doors are resolved. Check your result below.';
  }

  return (
    <div className={styles.message} role="note" aria-label="Host message">
      <strong>Host:</strong> {message}
    </div>
  );
}
