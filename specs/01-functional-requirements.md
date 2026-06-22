# Functional Requirements

## FR-001: Browser-only operation

The app must run entirely in the browser.

There must be no:

- Backend
- Database
- Server-side API
- Authentication
- User account
- Server-side analytics
- Remote persistence

## FR-002: Classic default game

The default game must be the classic Monty Hall problem:

```text
Doors: 3
Cars: 1
Goats: 2
Host reveals: 1 goat door
```

## FR-003: Player vs Computer mode

The app must allow the player to:

1. Start a round.
2. Select an initial door.
3. Watch the host reveal goat doors.
4. Choose whether to stay or switch.
5. Choose a switch target if multiple switch targets exist.
6. Reveal the final outcome.
7. See feedback and explanation.
8. Start another round.

## FR-004: Zero-player simulation mode

The app must allow the user to run automated simulations.

The user must be able to configure:

- Total doors
- Cars
- Goats
- Host reveal count
- Strategy
- Number of trials
- Simulation speed
- Optional seed

Supported strategies:

- Always stay
- Always switch
- Random stay/switch
- Compare stay vs switch side by side

## FR-005: Generalized configuration

The app must support generalized Monty Hall scenarios.

Definitions:

```text
D = total doors
C = number of cars
G = number of goats
R = number of goat doors revealed by the host
```

Constraints:

```text
D = C + G
C >= 1
G >= 1
R >= 0
R <= G - 1
```

The app must prevent invalid configurations and explain why they are invalid.

## FR-006: Host behaviour

The host must:

- Know where cars and goats are
- Never open the player’s selected door
- Never reveal a car
- Reveal only goat doors
- Reveal exactly `R` goat doors
- Use fair/random selection among valid goat doors by default

## FR-007: Stay outcome

If the user stays, the final door is the original selected door.

The user wins if the original selected door hides a car.

## FR-008: Switch outcome

If the user switches:

- The final door must be an unopened, unchosen door.
- If one valid switch target remains, the app may switch automatically after confirmation.
- If multiple valid switch targets remain, the player must choose the switch target.

The user wins if the final selected door hides a car.

## FR-009: Probability calculations

The app must calculate and display theoretical probabilities.

Stay probability:

```text
P(stay wins) = C / D
```

Switch probability, assuming uniform switching to one remaining unopened, unchosen door:

```text
P(switch wins) = C(D - 1) / [D(D - 1 - R)]
```

## FR-010: Educational explanations

The app must explain:

- What probability means
- What a sample space is
- What conditional probability means
- Why the host’s knowledge matters
- Why two remaining doors are not automatically 50/50
- Why switching wins 2/3 in the classic problem
- How simulation relates to theory
- Why small simulations can be noisy
- Why large simulations stabilize

## FR-011: Visualizations

The app must include:

- Door board
- Probability bars
- Stay vs switch comparison
- Running win-rate chart
- Simulation convergence chart
- Trial outcome table
- Decision tree or equivalent visual proof
- 100-game grid or equivalent frequency visual

## FR-012: Shareable configurations

The app should support shareable configurations using URL query parameters.

Example:

```text
?doors=10&cars=1&goats=9&reveals=8&mode=simulation
```

All URL parameters must be validated before use.

## FR-013: Local preferences

The app may save lightweight preferences in `localStorage`, such as:

- Theme
- Reduced motion preference
- Last selected mode
- Last valid configuration
- Preferred explanation level

The app must not store personal data.

## FR-014: Export

The app should allow exporting simulation results as:

- CSV
- JSON

Export must be user-initiated and generated in the browser.
