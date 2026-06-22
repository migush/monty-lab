# Browser-Only Architecture Specification

## Architectural constraint

The software must be a static browser application.

There is no backend. There is no database.

All business logic must run in the browser.

## Recommended high-level architecture

```text
src/
├── app/
│   ├── App.tsx
│   ├── routes.tsx
│   └── providers.tsx
├── domain/
│   ├── config.ts
│   ├── game.ts
│   ├── probability.ts
│   ├── simulation.ts
│   ├── random.ts
│   └── validation.ts
├── workers/
│   └── simulation.worker.ts
├── components/
│   ├── door-board/
│   ├── controls/
│   ├── charts/
│   ├── education/
│   └── layout/
├── state/
│   ├── game-store.ts
│   ├── simulation-store.ts
│   └── preferences-store.ts
├── storage/
│   ├── local-storage.ts
│   ├── url-state.ts
│   └── export.ts
├── content/
│   └── lessons.ts
├── styles/
└── tests/
```

## Domain layer

The domain layer must be framework-independent.

It should contain pure TypeScript functions for:

- Validating configurations
- Creating randomized games
- Applying player choices
- Selecting host reveal doors
- Resolving stay/switch outcomes
- Calculating theoretical probabilities
- Running simulations

No React code should exist in the domain layer.

## UI layer

The UI layer should render:

- Game board
- Controls
- Educational explanations
- Charts
- Tables
- Accessibility announcements

The UI should call domain functions but not contain probability logic directly.

## State management

Use simple local state unless complexity requires a store.

Acceptable approaches:

- React state and reducers
- Zustand or equivalent lightweight client-side store
- State machines if helpful for game flow

The state must remain fully client-side.

## Web Worker strategy

For MVP, simulations may run in batches on the main thread if the UI remains responsive.

For larger simulations, use a Web Worker.

The worker may receive:

```ts
interface SimulationWorkerInput {
  config: GameConfig;
  trials: number;
  strategies: SimulationStrategy[];
  seed?: string;
}
```

The worker may return:

```ts
interface SimulationWorkerOutput {
  progress: number;
  partial?: SimulationResult;
  final?: SimulationResult;
}
```

The worker must not use network calls.

## URL state

The app should encode shareable configuration into query parameters.

Example:

```text
?mode=simulation&doors=10&cars=1&goats=9&reveals=8&trials=1000
```

Rules:

- Parse parameters safely.
- Validate before applying.
- Fall back to defaults if invalid.
- Never crash because of malformed URL state.

## Local storage

Use `localStorage` only for harmless preferences.

Do not save hidden door states, user identity, or personal data.

## Export

CSV/JSON export must be generated in browser memory using Blob downloads.

## Deployment

The app must build to static files.

The build output should be deployable to:

- GitHub Pages
- Netlify
- Vercel static hosting
- Cloudflare Pages
- Any static file server
