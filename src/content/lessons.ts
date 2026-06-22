import type { GamePhase } from '../domain/config';

export const explanationCopy = {
  probability:
    'Probability is a way to describe chance. If something has a probability of 1 out of 3, it means we expect it to happen about once every three similar tries.',
  firstChoice:
    'At the start, every door has the same chance. With 3 doors and 1 car, your first choice has a 1 in 3 chance of being the car.',
  otherDoors:
    'The doors you did not choose together have the remaining chance. In the classic game, your door has 1 in 3, and the other two doors together have 2 in 3.',
  hostKnowledge:
    "The host is not guessing. The host knows where the car is and must open a goat door. That makes the host's action useful information.",
  whyNotFiftyFifty:
    'It feels like 50/50 because two doors are closed. But your first choice did not become better just because the host opened a goat. The host deliberately removed a losing door from the other side.',
  whySwitchingWorks:
    'Switching wins when your first choice was wrong. In the classic game, your first choice is wrong 2 out of 3 times. That is why switching wins about 2 out of 3 times.',
  stayCanWin:
    'Staying can win in a single round. But over many rounds, staying wins less often than switching in the classic game.',
  switchingNotMagic:
    'Switching is not magic. It does not guarantee a win. It gives you a better chance.',
  simulation:
    'A simulation repeats the game many times. One game can be surprising, but many games reveal the pattern more clearly.',
  theoryVsSimulation:
    'Theory tells us what should happen in the long run. Simulation lets us watch that pattern appear through repeated games.',
  conditionalProbability:
    'Conditional probability means: how likely is something now that we know something else happened?',
  formulaIntro:
    'You do not need the formula to understand the idea. The formula is just a compact way to write the same reasoning.',
} as const;

export function getPhaseExplanation(phase: GamePhase): {
  title: string;
  body: string;
  callout?: string;
} {
  switch (phase) {
    case 'ready':
    case 'initial-choice':
      return {
        title: 'Your first choice',
        body: explanationCopy.firstChoice,
      };
    case 'host-reveal':
      return {
        title: 'The host reveals a goat',
        body: explanationCopy.hostKnowledge,
        callout: explanationCopy.otherDoors,
      };
    case 'stay-or-switch':
    case 'switch-target-choice':
      return {
        title: 'Stay or switch?',
        body: explanationCopy.whySwitchingWorks,
        callout: explanationCopy.whyNotFiftyFifty,
      };
    case 'final-reveal':
    case 'explanation':
      return {
        title: 'What happened',
        body: explanationCopy.stayCanWin,
        callout: explanationCopy.switchingNotMagic,
      };
    default:
      return {
        title: 'Welcome',
        body: explanationCopy.probability,
      };
  }
}

export function getSimulationExplanation(): {
  title: string;
  body: string;
  callout?: string;
} {
  return {
    title: 'Simulation vs theory',
    body: explanationCopy.simulation,
    callout: explanationCopy.theoryVsSimulation,
  };
}
