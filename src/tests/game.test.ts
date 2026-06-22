import { describe, expect, it } from 'vitest';
import { classicConfig } from '../domain/config';
import {
  createRound,
  getSwitchTargets,
  getValidHostRevealDoors,
  revealHostDoors,
  resolveStay,
  resolveSwitch,
  selectInitialDoor,
  beginSwitch,
} from '../domain/game';
import { createSeededRandom } from '../domain/random';

describe('game engine', () => {
  it('never reveals the selected door or a car', () => {
    for (let seed = 0; seed < 20; seed++) {
      let round = createRound(classicConfig, `seed-${seed}`);
      round = selectInitialDoor(round, 0);
      const valid = getValidHostRevealDoors(round);
      expect(valid).not.toContain(0);
      expect(valid.every((id) => round.doors[id]?.prize === 'goat')).toBe(true);

      const random = createSeededRandom(`host-${seed}`);
      round = revealHostDoors(round, random);
      expect(round.hostRevealedDoorIds).toHaveLength(1);
      for (const id of round.hostRevealedDoorIds) {
        expect(round.doors[id]?.prize).toBe('goat');
        expect(id).not.toBe(0);
      }
    }
  });

  it('resolves stay correctly', () => {
    let round = createRound(classicConfig, 'stay-test');
    const carDoor = round.doors.find((d) => d.prize === 'car')!.id;
    round = selectInitialDoor(round, carDoor);
    round = revealHostDoors(round, createSeededRandom('stay-host'));
    round = resolveStay(round);
    expect(round.result).toBe('win');
    expect(round.finalChoiceDoorId).toBe(carDoor);
  });

  it('resolves switch to the only remaining door', () => {
    let round = createRound(classicConfig, 'switch-test');
    const goatDoor = round.doors.find((d) => d.prize === 'goat')!.id;
    round = selectInitialDoor(round, goatDoor);
    round = revealHostDoors(round, createSeededRandom('switch-host'));
    const targets = getSwitchTargets(round);
    expect(targets).toHaveLength(1);
    round = beginSwitch(round);
    if (round.phase === 'switch-target-choice') {
      round = resolveSwitch(round, targets[0]!);
    }
    expect(round.decision).toBe('switch');
    expect(round.result).toBe('win');
  });

  it('is deterministic with the same seed', () => {
    const roundA = createRound(classicConfig, 'deterministic');
    const roundB = createRound(classicConfig, 'deterministic');
    expect(roundA.doors.map((d) => d.prize)).toEqual(
      roundB.doors.map((d) => d.prize),
    );
  });
});
