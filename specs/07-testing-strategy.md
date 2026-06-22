# Testing Strategy

## Testing goals

Testing must prove that:

1. The game logic is correct.
2. The probability formulas are correct.
3. The host never reveals a car.
4. Simulations produce expected long-run results.
5. The UI supports the required flows.
6. The app remains accessible.
7. Browser-only constraints are not violated.

## Unit tests

Use unit tests for pure domain logic.

Test files should cover:

- `config.ts`
- `validation.ts`
- `game.ts`
- `probability.ts`
- `simulation.ts`
- `random.ts`

## Required unit test cases

### Configuration validation

Test valid classic config:

```text
D=3, C=1, G=2, R=1
```

Test invalid cases:

- Zero cars
- Zero goats
- Doors not equal cars + goats
- Reveal count greater than safe goat count
- Negative values
- Non-integer values

### Host reveal

Test that the host:

- Never reveals the selected door
- Never reveals a car
- Reveals exactly R goats
- Handles many-door setups
- Handles seeded randomness deterministically

### Stay strategy

Test:

- Staying wins when initial selected door has a car
- Staying loses when initial selected door has a goat

### Switch strategy

Test:

- Switching selects only unopened, unchosen doors
- Switching can win or lose depending on final door
- Multiple switch targets are handled correctly

### Probability formulas

Classic:

```text
Stay = 1/3
Switch = 2/3
```

Other examples:

```text
D=10, C=1, G=9, R=8
Stay = 1/10
Switch = 9/10
```

```text
D=5, C=2, G=3, R=1
Stay = 2/5
Switch = 2(5-1) / [5(5-1-1)] = 8/15
```

## Simulation tests

For large trial counts, simulation should approximate theoretical results.

Use tolerance instead of exact equality.

Example:

```text
Classic config, 100,000 trials:
Stay should be close to 0.333
Switch should be close to 0.667
```

## Component tests

Test:

- Door selection
- Host reveal display
- Stay button flow
- Switch button flow
- Result display
- Explanation updates
- Invalid configuration messages

## End-to-end tests

Use Playwright.

Required flows:

1. User plays classic game by staying.
2. User plays classic game by switching.
3. User runs 1,000 simulations comparing stay vs switch.
4. User changes advanced configuration.
5. User opens educational explanation.
6. User exports CSV/JSON.
7. User loads state from URL parameters.

## Accessibility tests

Use automated checks plus manual assertions.

Test:

- Keyboard-only game flow
- ARIA labels for doors
- Live region updates
- Focus order
- Reduced motion setting
- Colour contrast where tool-supported

## Browser-only constraint tests

The codebase must not introduce backend dependencies.

Check that:

- No database client exists
- No server route files exist
- No API server code exists
- No network calls are required for gameplay or simulation
- App can run after static build

Network calls for loading static assets are acceptable.
