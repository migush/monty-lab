# Educational Content Requirements

## Education goal

The learner should understand the Monty Hall problem through intuition, repeated play, visual simulation, and only then formulas.

The app must assume no prior knowledge of probability or statistics.

## Explanation levels

Every major concept should have three explanation levels:

1. **Simple** — plain language, no formulas
2. **Visual** — diagrams, bars, trees, grids
3. **Maths** — formulas and notation

The app should show Simple first.

## Lesson 1: What is the game?

Teach:

- There are doors.
- Some doors hide cars.
- Some doors hide goats.
- The player chooses a door.
- The host opens goat doors.
- The player can stay or switch.

Plain-language text:

```text
You are on a game show. Behind the doors are prizes. Cars are wins. Goats are losses. First, you choose one door. Then the host opens a door that definitely has a goat. Now you decide: stay with your first choice, or switch to another closed door.
```

## Lesson 2: Your first choice

Teach:

- Probability is a way to describe chance.
- With 3 doors and 1 car, each door starts with a 1 in 3 chance.
- The two doors not chosen together have a 2 in 3 chance.

Plain-language text:

```text
At the start, you do not know where the car is. Each door is equally likely. If there are 3 doors and 1 car, your first choice has a 1 in 3 chance. The other two doors together have a 2 in 3 chance.
```

Required visual:

- Selected door: 1/3 bar
- Other doors group: 2/3 bar

## Lesson 3: The host is not random

Teach:

- The host knows where the car is.
- The host must open a goat door.
- The host’s action gives information.

Plain-language text:

```text
The host is not guessing. The host knows what is behind every door. When the host opens a goat door, that is useful information. The host removed a losing option from the doors you did not choose.
```

Required visual:

- Door group before reveal
- Goat door removed
- Probability concentrated on remaining closed door/s

## Lesson 4: Why switching works

Teach:

- Switching wins when the first choice was wrong.
- In the classic game, the first choice is wrong 2/3 of the time.
- Therefore switching wins 2/3 of the time.

Plain-language text:

```text
Switching feels strange because only two doors are left. But your first door did not become more likely just because the host opened a goat. Your first door still came from a 1 in 3 choice. The other side started with 2 in 3, and the host helped remove a goat from that side.
```

Required visual:

- Three-case visual proof:
  - Car behind Door 1
  - Car behind Door 2
  - Car behind Door 3
- Show that staying wins once and switching wins twice.

## Lesson 5: What is conditional probability?

Teach the idea before notation.

Plain-language text:

```text
Conditional probability means: how likely is something now that we know something else happened?
```

Then introduce:

```text
P(car behind Door 2 | host opened Door 3)
```

Explain:

```text
The vertical bar means “given that”.
```

Avoid starting with Bayes’ theorem in the beginner path.

## Lesson 6: Simulation vs theory

Teach:

- Simulation is repeated experiment.
- Theory is the expected probability from maths.
- Small simulations can be noisy.
- Large simulations usually get closer to theory.

Plain-language text:

```text
A single game can surprise you. Ten games can still be uneven. But when you play hundreds or thousands of games, the pattern becomes clearer. Simulation helps us see what the maths predicts.
```

## Lesson 7: Generalized Monty Hall

Teach:

- More doors can make switching even stronger.
- More cars changes the probabilities.
- The number of goats the host reveals matters.
- The host rules must be explicit.

Plain-language text:

```text
When there are more doors, your first choice may be even less likely to be a car. If the host removes many goat doors, the remaining unopened doors become more interesting. But we must define the host rules carefully, because the probabilities depend on what the host is allowed to do.
```

## Required misconception handling

The app must directly address these misconceptions:

### Misconception: “Two doors are left, so it is 50/50.”

Correction:

```text
That would be true if the host opened a door randomly. But the host knew where the goat was and deliberately revealed it. The host’s action gives information.
```

### Misconception: “Switching guarantees a win.”

Correction:

```text
Switching does not guarantee a win. It improves your chance. In the classic game, switching wins about 2 out of 3 times.
```

### Misconception: “If staying won once, staying is better.”

Correction:

```text
A single round does not prove which strategy is better. We need many rounds or the theoretical probability.
```
