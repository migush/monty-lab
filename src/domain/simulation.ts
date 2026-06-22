import type {
  GameConfig,
  SimulationResult,
  SimulationStrategy,
  StrategyResult,
} from './config';
import {
  beginSwitch,
  createRandomSource,
  createRound,
  pickRandomInitialDoor,
  pickRandomSwitchTarget,
  resolveStay,
  resolveSwitch,
  revealHostDoors,
  selectInitialDoor,
} from './game';
import {
  calculateStayProbability,
  calculateSwitchProbability,
} from './probability';
import { validateConfig } from './validation';
import type { RandomSource } from './random';

export interface SimulationInput {
  config: GameConfig;
  trials: number;
  strategies: SimulationStrategy[];
  seed?: string;
  timelineInterval?: number;
}

function runSingleTrial(
  config: GameConfig,
  strategy: SimulationStrategy,
  random: RandomSource,
): boolean {
  let round = createRound(config, random);
  const initialDoor = pickRandomInitialDoor(round, random);
  round = selectInitialDoor(round, initialDoor);
  round = revealHostDoors(round, random);

  if (strategy === 'always-stay') {
    round = resolveStay(round);
  } else if (strategy === 'always-switch') {
    const targets = round.doors.filter(
      (d) =>
        d.id !== round.initialChoiceDoorId &&
        d.state !== 'revealed',
    );
    if (targets.length === 1) {
      round = resolveSwitch(round, targets[0]!.id);
    } else {
      round = beginSwitch(round);
      if (round.phase === 'switch-target-choice') {
        const target = pickRandomSwitchTarget(round, random);
        round = resolveSwitch(round, target);
      }
    }
  } else {
    const shouldSwitch = random.next() >= 0.5;
    if (shouldSwitch) {
      const targets = round.doors.filter(
        (d) =>
          d.id !== round.initialChoiceDoorId &&
          d.state !== 'revealed',
      );
      if (targets.length === 1) {
        round = resolveSwitch(round, targets[0]!.id);
      } else {
        round = beginSwitch(round);
        if (round.phase === 'switch-target-choice') {
          const target = pickRandomSwitchTarget(round, random);
          round = resolveSwitch(round, target);
        }
      }
    } else {
      round = resolveStay(round);
    }
  }

  return round.result === 'win';
}

function runStrategy(
  config: GameConfig,
  strategy: SimulationStrategy,
  trials: number,
  random: RandomSource,
  timelineInterval: number,
): StrategyResult {
  let wins = 0;
  const timeline: StrategyResult['timeline'] = [];

  for (let trial = 1; trial <= trials; trial++) {
    if (runSingleTrial(config, strategy, random)) {
      wins += 1;
    }

    if (trial % timelineInterval === 0 || trial === trials) {
      timeline.push({
        trial,
        wins,
        empiricalWinProbability: wins / trial,
      });
    }
  }

  return {
    strategy,
    wins,
    losses: trials - wins,
    empiricalWinProbability: wins / trials,
    timeline,
  };
}

export function runSimulation(input: SimulationInput): SimulationResult {
  const validation = validateConfig(input.config);
  if (!validation.valid) {
    throw new Error(validation.errors[0]?.message ?? 'Invalid configuration');
  }

  if (input.trials < 1) {
    throw new Error('Trials must be at least 1');
  }

  const timelineInterval = input.timelineInterval ?? Math.max(1, Math.floor(input.trials / 50));
  const random = createRandomSource(input.seed);

  const strategyResults = input.strategies.map((strategy) =>
    runStrategy(input.config, strategy, input.trials, random, timelineInterval),
  );

  return {
    config: input.config,
    trials: input.trials,
    strategyResults,
    theoreticalStayProbability: calculateStayProbability(input.config),
    theoreticalSwitchProbability: calculateSwitchProbability(input.config),
  };
}

export function getDefaultCompareStrategies(): SimulationStrategy[] {
  return ['always-stay', 'always-switch'];
}
