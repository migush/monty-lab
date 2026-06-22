import type {
  Door,
  GameConfig,
  GameRound,
  PlayerDecision,
  Prize,
} from './config';
import { validateConfig } from './validation';
import {
  createDefaultRandom,
  createSeededRandom,
  pickRandom,
  pickRandomSubset,
  shuffle,
  type RandomSource,
} from './random';

let roundCounter = 0;

function nextRoundId(): string {
  roundCounter += 1;
  return `round-${roundCounter}`;
}

export function createRandomSource(seed?: string): RandomSource {
  return seed ? createSeededRandom(seed) : createDefaultRandom();
}

function buildPrizes(config: GameConfig, random: RandomSource): Prize[] {
  const prizes: Prize[] = [
    ...Array.from({ length: config.carCount }, () => 'car' as const),
    ...Array.from({ length: config.goatCount }, () => 'goat' as const),
  ];
  return shuffle(prizes, random);
}

export function createRound(config: GameConfig, randomOrSeed?: RandomSource | string): GameRound {
  const validation = validateConfig(config);
  if (!validation.valid) {
    throw new Error(validation.errors[0]?.message ?? 'Invalid configuration');
  }

  const random =
    typeof randomOrSeed === 'string' || randomOrSeed === undefined
      ? createRandomSource(typeof randomOrSeed === 'string' ? randomOrSeed : undefined)
      : randomOrSeed;
  const prizes = buildPrizes(config, random);

  const doors: Door[] = prizes.map((prize, index) => ({
    id: index,
    prize,
    state: 'closed',
  }));

  return {
    id: nextRoundId(),
    config,
    doors,
    hostRevealedDoorIds: [],
    phase: 'initial-choice',
  };
}

export function selectInitialDoor(round: GameRound, doorId: number): GameRound {
  if (round.phase !== 'initial-choice') {
    throw new Error('Cannot select a door in the current phase');
  }
  if (!round.doors.some((d) => d.id === doorId)) {
    throw new Error('Invalid door selection');
  }

  const doors = round.doors.map((door) => ({
    ...door,
    state: door.id === doorId ? ('selected' as const) : door.state,
  }));

  return {
    ...round,
    doors,
    initialChoiceDoorId: doorId,
    phase: 'host-reveal',
  };
}

export function getValidHostRevealDoors(round: GameRound): number[] {
  if (round.initialChoiceDoorId === undefined) {
    throw new Error('Initial choice required before host reveal');
  }

  return round.doors
    .filter(
      (door) =>
        door.id !== round.initialChoiceDoorId &&
        door.prize === 'goat' &&
        door.state !== 'revealed',
    )
    .map((door) => door.id);
}

export function revealHostDoors(round: GameRound, random: RandomSource): GameRound {
  if (round.phase !== 'host-reveal') {
    throw new Error('Host reveal is not allowed in the current phase');
  }

  const validDoors = getValidHostRevealDoors(round);
  if (validDoors.length < round.config.revealCount) {
    throw new Error('Not enough valid goat doors to reveal');
  }

  const revealedIds = pickRandomSubset(validDoors, round.config.revealCount, random);

  const doors = round.doors.map((door) => {
    if (revealedIds.includes(door.id)) {
      return { ...door, state: 'revealed' as const };
    }
    return door;
  });

  return {
    ...round,
    doors,
    hostRevealedDoorIds: revealedIds,
    phase: 'stay-or-switch',
  };
}

export function getSwitchTargets(round: GameRound): number[] {
  if (round.initialChoiceDoorId === undefined) {
    return [];
  }

  return round.doors
    .filter(
      (door) =>
        door.id !== round.initialChoiceDoorId &&
        door.state !== 'revealed' &&
        door.state !== 'final',
    )
    .map((door) => door.id);
}

function resolveFinalDoor(
  round: GameRound,
  decision: PlayerDecision,
  switchTargetDoorId?: number,
): number {
  if (round.initialChoiceDoorId === undefined) {
    throw new Error('Initial choice required');
  }

  if (decision === 'stay') {
    return round.initialChoiceDoorId;
  }

  const targets = getSwitchTargets(round);
  if (targets.length === 0) {
    throw new Error('No valid switch targets');
  }

  if (targets.length === 1) {
    return targets[0]!;
  }

  if (switchTargetDoorId === undefined) {
    throw new Error('Switch target required when multiple doors remain');
  }

  if (!targets.includes(switchTargetDoorId)) {
    throw new Error('Invalid switch target');
  }

  return switchTargetDoorId;
}

function applyFinalReveal(
  round: GameRound,
  finalDoorId: number,
  decision: PlayerDecision,
): GameRound {
  const doors = round.doors.map((door) => {
    if (door.id === round.initialChoiceDoorId && decision === 'stay') {
      return { ...door, state: 'final' as const };
    }
    if (door.id === round.initialChoiceDoorId && decision === 'switch') {
      return { ...door, state: 'closed' as const };
    }
    if (door.id === finalDoorId) {
      return { ...door, state: 'final' as const };
    }
    return door;
  });

  const finalDoor = doors.find((d) => d.id === finalDoorId);
  const result = finalDoor?.prize === 'car' ? 'win' : 'loss';

  return {
    ...round,
    doors,
    finalChoiceDoorId: finalDoorId,
    decision,
    result,
    phase: 'final-reveal',
  };
}

export function resolveStay(round: GameRound): GameRound {
  if (round.phase !== 'stay-or-switch') {
    throw new Error('Cannot stay in the current phase');
  }
  const finalDoorId = resolveFinalDoor(round, 'stay');
  return applyFinalReveal(round, finalDoorId, 'stay');
}

export function beginSwitch(round: GameRound): GameRound {
  if (round.phase !== 'stay-or-switch') {
    throw new Error('Cannot switch in the current phase');
  }

  const targets = getSwitchTargets(round);
  if (targets.length === 1) {
    return applyFinalReveal(round, targets[0]!, 'switch');
  }

  return { ...round, phase: 'switch-target-choice' };
}

export function resolveSwitch(round: GameRound, switchTargetDoorId: number): GameRound {
  if (round.phase !== 'switch-target-choice' && round.phase !== 'stay-or-switch') {
    throw new Error('Cannot resolve switch in the current phase');
  }

  const finalDoorId = resolveFinalDoor(round, 'switch', switchTargetDoorId);
  return applyFinalReveal(round, finalDoorId, 'switch');
}

export function moveToExplanation(round: GameRound): GameRound {
  return { ...round, phase: 'explanation' };
}

export function pickRandomInitialDoor(round: GameRound, random: RandomSource): number {
  return pickRandom(
    round.doors.map((d) => d.id),
    random,
  );
}

export function pickRandomSwitchTarget(round: GameRound, random: RandomSource): number {
  const targets = getSwitchTargets(round);
  return pickRandom(targets, random);
}
