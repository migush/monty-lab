# MVP Acceptance Criteria

The MVP is complete when all criteria below are satisfied.

## Browser-only criteria

- The app runs entirely in the browser.
- The app can be built as static files.
- No backend exists.
- No database exists.
- No authentication exists.
- No server-side API exists.
- No server-side analytics exists.

## Player mode criteria

- User can play the classic Monty Hall game.
- User can choose an initial door.
- Host reveals only goat doors.
- Host never reveals the selected door.
- User can stay.
- User can switch.
- Final outcome is revealed.
- App explains the result.

## Simulation mode criteria

- User can run automated simulations.
- User can compare stay vs switch.
- User can configure doors, cars, goats, and reveal count.
- Invalid configurations are blocked.
- Results include empirical and theoretical probabilities.
- Classic simulation converges close to 1/3 stay and 2/3 switch over large trials.

## Educational criteria

- User can understand the classic result without formulas.
- Conditional probability is explained in plain language.
- The app addresses the 50/50 misconception.
- The app explains why the host’s knowledge matters.
- Formulas are available but not forced first.

## UX criteria

- Works on desktop.
- Works on mobile.
- Main actions are clear.
- Advanced controls are not shown too early.
- Error messages are friendly and specific.

## Accessibility criteria

- Keyboard-only flow works.
- Doors have accessible labels.
- Host reveal is announced accessibly.
- Colour is not the only state indicator.
- Reduced motion is supported.
- Charts include text summaries.

## Testing criteria

- Unit tests cover domain logic.
- Unit tests cover probability formulas.
- Tests prove host never reveals a car.
- Tests prove invalid configs are rejected.
- E2E tests cover the main player and simulation flows.
- Static build passes.
