import type { Door, GamePhase } from '../../domain/config';
import styles from './DoorBoard.module.css';

interface DoorBoardProps {
  doors: Door[];
  phase: GamePhase;
  onSelectDoor: (doorId: number) => void;
  onSwitchTarget: (doorId: number) => void;
  disabled?: boolean;
  showPrizes?: boolean;
}

function getDoorLabel(door: Door, phase: GamePhase): string {
  const num = door.id + 1;
  if (door.state === 'selected') return `Door ${num}, selected by you`;
  if (door.state === 'revealed') return `Door ${num}, opened by host, contains a goat`;
  if (door.state === 'final') return `Door ${num}, your final choice`;
  if (phase === 'switch-target-choice') return `Door ${num}, available to switch to`;
  return `Door ${num}, closed`;
}

export function DoorBoard({
  doors,
  phase,
  onSelectDoor,
  onSwitchTarget,
  disabled,
  showPrizes = false,
}: DoorBoardProps) {
  const canPickInitial = phase === 'initial-choice' && !disabled;
  const canPickSwitch = phase === 'switch-target-choice' && !disabled;

  return (
    <div
      className={styles.board}
      role="group"
      aria-label="Door board"
    >
      {doors.map((door) => {
        const isClickable =
          (canPickInitial && door.state === 'closed') ||
          (canPickSwitch &&
            door.state !== 'revealed' &&
            door.state !== 'selected' &&
            door.state !== 'final');

        const handleClick = () => {
          if (canPickInitial) onSelectDoor(door.id);
          if (canPickSwitch) onSwitchTarget(door.id);
        };

        return (
          <button
            key={door.id}
            type="button"
            className={[
              styles.door,
              styles[`state_${door.state}`],
              isClickable ? styles.clickable : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={handleClick}
            disabled={!isClickable}
            aria-label={getDoorLabel(door, phase)}
            aria-pressed={door.state === 'selected' || door.state === 'final'}
          >
            <span className={styles.number}>{door.id + 1}</span>
            <span className={styles.status} aria-hidden="true">
              {(door.state === 'revealed' || (showPrizes && door.prize === 'goat')) && '🐐'}
              {door.state === 'selected' && !showPrizes && '★'}
              {door.state === 'final' && showPrizes && door.prize === 'car' && '🚗'}
              {door.state === 'final' && showPrizes && door.prize === 'goat' && '🐐'}
              {door.state === 'final' && !showPrizes && '🚗?'}
              {door.state === 'closed' && !showPrizes && '🚪'}
              {door.state === 'closed' && showPrizes && door.prize === 'car' && '🚗'}
              {door.state === 'closed' && showPrizes && door.prize === 'goat' && '🐐'}
            </span>
            <span className={styles.stateText}>
              {showPrizes && door.prize === 'car'
                ? 'Car'
                : showPrizes && door.prize === 'goat'
                  ? 'Goat'
                  : door.state === 'revealed'
                    ? 'Goat'
                    : door.state === 'selected'
                      ? 'Your pick'
                      : door.state === 'final'
                        ? 'Final'
                        : 'Closed'}
            </span>
          </button>
        );
      })}
    </div>
  );
}
