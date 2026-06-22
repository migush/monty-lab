# Domain Model and Mathematics Specification

## Core concepts

The simulation is based on doors hiding prizes.

A prize is either:

```ts
type Prize = 'car' | 'goat';
```

A door has:

```ts
interface Door {
  id: number;
  prize: Prize;
  state: 'closed' | 'selected' | 'revealed' | 'final';
}
```

## Game configuration

```ts
interface GameConfig {
  totalDoors: number;
  carCount: number;
  goatCount: number;
  revealCount: number;
  hostPolicy: HostPolicy;
}
```

Default:

```ts
const classicConfig: GameConfig = {
  totalDoors: 3,
  carCount: 1,
  goatCount: 2,
  revealCount: 1,
  hostPolicy: 'fair-random-goat'
};
```

## Validation

A configuration is valid when:

```text
D = C + G
C >= 1
G >= 1
R >= 0
R <= G - 1
```

Where:

```text
D = totalDoors
C = carCount
G = goatCount
R = revealCount
```

Reason for `R <= G - 1`:

If the player initially chooses a goat, the host must still have enough other goat doors to reveal. The host cannot reveal the selected door.

## Game round state

```ts
interface GameRound {
  id: string;
  config: GameConfig;
  doors: Door[];
  initialChoiceDoorId?: number;
  hostRevealedDoorIds: number[];
  finalChoiceDoorId?: number;
  decision?: 'stay' | 'switch';
  result?: 'win' | 'loss';
  phase:
    | 'ready'
    | 'initial-choice'
    | 'host-reveal'
    | 'stay-or-switch'
    | 'switch-target-choice'
    | 'final-reveal'
    | 'explanation';
}
```

## Host policy

MVP host policy:

```ts
type HostPolicy = 'fair-random-goat';
```

The fair-random-goat host:

1. Knows the hidden prizes.
2. Excludes the player’s selected door.
3. Finds all goat doors among the remaining doors.
4. Randomly selects `R` goat doors to reveal.
5. Never reveals a car.

## Probability formulas

### Stay probability

```text
P(stay wins) = C / D
```

Plain language:

Your chance of winning by staying is exactly the chance that your first pick was already a car.

### Switch probability

If the player switches uniformly to one of the remaining unopened, unchosen doors:

```text
P(switch wins) = C(D - 1) / [D(D - 1 - R)]
```

Where:

```text
D = total doors
C = cars
R = goat doors revealed by host
```

Classic example:

```text
D = 3
C = 1
R = 1

P(switch wins) = 1(3 - 1) / [3(3 - 1 - 1)]
               = 2 / 3
```

## Why switching works in the classic game

In the classic 3-door, 1-car setup:

- Your first pick is right 1/3 of the time.
- Your first pick is wrong 2/3 of the time.
- If your first pick is right, switching loses.
- If your first pick is wrong, switching wins.
- Therefore switching wins 2/3 of the time.

## Simulation result model

```ts
interface SimulationResult {
  config: GameConfig;
  trials: number;
  strategyResults: StrategyResult[];
  theoreticalStayProbability: number;
  theoreticalSwitchProbability: number;
}

interface StrategyResult {
  strategy: 'always-stay' | 'always-switch' | 'random';
  wins: number;
  losses: number;
  empiricalWinProbability: number;
  timeline: SimulationPoint[];
}

interface SimulationPoint {
  trial: number;
  wins: number;
  empiricalWinProbability: number;
}
```

## Deterministic randomness

The simulation should support a seed.

If the same seed and configuration are used, the same simulation result should be reproducible.

This is important for:

- Testing
- Debugging
- Classroom demonstrations
- Shareable examples
