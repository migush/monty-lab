# Implementation Roadmap

Use this roadmap for incremental Cursor-based development.

Do not implement everything at once.

Each task should produce working, tested software.

## Task 1: Project setup

Create a static browser-only frontend project.

Recommended:

- Vite
- React
- TypeScript
- Vitest
- Playwright

Acceptance criteria:

- App runs locally.
- Static build succeeds.
- Test command works.
- No backend is created.
- README contains local development instructions.

## Task 2: Domain model and validation

Implement:

- `GameConfig`
- `Door`
- `GameRound`
- Configuration validation
- Classic default configuration

Acceptance criteria:

- Valid classic config passes.
- Invalid configs fail with friendly messages.
- Unit tests cover validation edge cases.

## Task 3: Probability functions

Implement pure functions:

- `calculateStayProbability(config)`
- `calculateSwitchProbability(config)`
- Formatting helpers for percentages and fractions

Acceptance criteria:

- Classic case returns 1/3 and 2/3.
- 10-door classic-like case returns 1/10 and 9/10.
- Unit tests cover formulas.

## Task 4: Game engine

Implement pure game engine functions:

- Generate shuffled doors
- Place cars/goats
- Select initial door
- Reveal host goat doors
- Resolve stay
- Resolve switch

Acceptance criteria:

- Host never reveals a car.
- Host never reveals selected door.
- Stay/switch outcomes are correct.
- Seeded randomness is deterministic if seed is provided.

## Task 5: Player vs Computer UI

Build the interactive game screen.

Acceptance criteria:

- User can select a door.
- Host reveals goat door/s.
- User can stay or switch.
- Final result is shown.
- Explanation updates after each phase.
- Keyboard navigation works.

## Task 6: Educational explanation panel

Add beginner-friendly explanations.

Acceptance criteria:

- Explanation changes by phase.
- Simple explanation appears first.
- “Show more maths” reveals formulas.
- Formula text has plain-language explanation.

## Task 7: Zero-player simulation engine

Implement simulation logic.

Acceptance criteria:

- Runs N trials.
- Supports always-stay, always-switch, random, and compare mode.
- Produces aggregate results.
- Produces timeline points for charts.
- Unit tests verify approximate convergence.

## Task 8: Simulation UI

Build simulation screen.

Acceptance criteria:

- User can configure valid settings.
- User can run, pause, reset simulation.
- Results update visibly.
- Invalid settings are blocked and explained.
- Stay vs switch comparison is clear.

## Task 9: Charts and visualizations

Add visual learning aids.

Acceptance criteria:

- Probability bars are shown.
- Win-rate chart is shown.
- Convergence chart is shown.
- Trial table or summary is shown.
- Charts include accessible text summaries.

## Task 10: URL state and local preferences

Implement:

- URL query parameter parsing
- Share link generation
- Optional localStorage preferences

Acceptance criteria:

- Valid URL config loads correctly.
- Invalid URL config falls back safely.
- Share link copies current config.
- No personal data is stored.

## Task 11: Export

Implement browser-only export.

Acceptance criteria:

- User can export simulation as CSV.
- User can export simulation as JSON.
- Export happens fully in browser.

## Task 12: Accessibility pass

Improve accessibility across the app.

Acceptance criteria:

- Keyboard-only flow works.
- Doors have accessible labels.
- Game events are announced.
- Reduced motion is supported.
- Automated accessibility checks pass for key screens.

## Task 13: Polish and MVP acceptance

Final polish.

Acceptance criteria:

- Mobile layout works.
- Desktop layout works.
- All MVP acceptance criteria pass.
- Static build works.
- No backend or database exists.
