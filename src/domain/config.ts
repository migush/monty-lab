export type Prize = 'car' | 'goat';

export type DoorState = 'closed' | 'selected' | 'revealed' | 'final';

export type HostPolicy = 'fair-random-goat';

export type GamePhase =
  | 'ready'
  | 'initial-choice'
  | 'host-reveal'
  | 'stay-or-switch'
  | 'switch-target-choice'
  | 'final-reveal'
  | 'explanation';

export type PlayerDecision = 'stay' | 'switch';

export type RoundResult = 'win' | 'loss';

export interface Door {
  id: number;
  prize: Prize;
  state: DoorState;
}

export interface GameConfig {
  totalDoors: number;
  carCount: number;
  goatCount: number;
  revealCount: number;
  hostPolicy: HostPolicy;
}

export interface GameRound {
  id: string;
  config: GameConfig;
  doors: Door[];
  initialChoiceDoorId?: number;
  hostRevealedDoorIds: number[];
  finalChoiceDoorId?: number;
  decision?: PlayerDecision;
  result?: RoundResult;
  phase: GamePhase;
}

export const classicConfig: GameConfig = {
  totalDoors: 3,
  carCount: 1,
  goatCount: 2,
  revealCount: 1,
  hostPolicy: 'fair-random-goat',
};

export type SimulationStrategy = 'always-stay' | 'always-switch' | 'random';

export interface SimulationPoint {
  trial: number;
  wins: number;
  empiricalWinProbability: number;
}

export interface StrategyResult {
  strategy: SimulationStrategy;
  wins: number;
  losses: number;
  empiricalWinProbability: number;
  timeline: SimulationPoint[];
}

export interface SimulationResult {
  config: GameConfig;
  trials: number;
  strategyResults: StrategyResult[];
  theoreticalStayProbability: number;
  theoreticalSwitchProbability: number;
}
