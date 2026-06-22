# Cursor Prompts

Use these prompts one by one.

## Prompt 1: Plan only

```text
Read all specification files in this repository, especially .cursor/rules/spec-driven-development.mdc and specs/*.md.

Create a detailed implementation plan for the MVP. Do not write code yet.

Hard constraints:
- Browser-only
- No backend
- No database
- No server-side API
- No authentication
- No server-side analytics

The plan must split implementation into small testable tasks.
```

## Prompt 2: Setup project

```text
Implement Task 1 from tasks/00-implementation-roadmap.md.

Create a Vite + React + TypeScript project suitable for a static browser-only app. Add Vitest and Playwright configuration. Do not add any backend, database, authentication, or API server.

After implementation, explain what files were created and how to run the app and tests.
```

## Prompt 3: Domain validation

```text
Implement Task 2 from tasks/00-implementation-roadmap.md.

Create the domain model and configuration validation. Keep this logic framework-independent and covered by unit tests.

Follow specs/03-domain-model-and-math.md exactly.
```

## Prompt 4: Probability logic

```text
Implement Task 3 from tasks/00-implementation-roadmap.md.

Add pure probability functions for stay and switch probabilities. Add tests for the classic 3-door case and generalized examples.

Do not add UI logic in the domain layer.
```

## Prompt 5: Game engine

```text
Implement Task 4 from tasks/00-implementation-roadmap.md.

Create pure game engine functions for generating rounds, selecting doors, host reveal, stay resolution, and switch resolution.

The host must never reveal a car and must never reveal the player's selected door. Add tests proving this.
```

## Prompt 6: Player UI

```text
Implement Task 5 from tasks/00-implementation-roadmap.md.

Build the Player vs Computer UI. It must be keyboard-accessible and must explain each step in plain language.

Do not implement the zero-player simulation UI yet.
```

## Prompt 7: Simulation engine

```text
Implement Task 7 from tasks/00-implementation-roadmap.md.

Create the zero-player simulation engine. It must support always-stay, always-switch, random strategy, and compare mode. Add tests for convergence and deterministic seeded behaviour.
```

## Prompt 8: Simulation UI

```text
Implement Task 8 and Task 9 from tasks/00-implementation-roadmap.md.

Build the simulation screen with configuration controls, result summaries, probability bars, convergence chart, and accessible chart summaries.
```

## Prompt 9: Browser-only sharing/export

```text
Implement Task 10 and Task 11 from tasks/00-implementation-roadmap.md.

Add URL state, share link generation, local lightweight preferences, CSV export, and JSON export. Everything must happen in the browser.
```

## Prompt 10: Accessibility and final MVP pass

```text
Implement Task 12 and Task 13 from tasks/00-implementation-roadmap.md.

Perform an accessibility pass, mobile layout pass, and final MVP acceptance check. Ensure no backend, database, authentication, or server-side code was introduced.
```
