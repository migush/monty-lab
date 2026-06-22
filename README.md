# Monty Lab

A browser-only, gamified Monty Hall simulation that teaches probability through play, experimentation, and visual explanation.

**No backend. No database. No server-side logic.** Everything runs in your browser.

## Features

- **Play mode** — Interactive classic 3-door Monty Hall game with stay/switch decisions
- **Simulation mode** — Automated trials comparing stay vs switch strategies
- **Educational explanations** — Plain-language guidance with optional formulas
- **Generalized configurations** — Custom doors, cars, goats, and host reveal counts
- **Shareable URLs** — Encode simulation settings in query parameters
- **Export** — Download results as CSV or JSON (client-side only)

## Prerequisites

- Node.js 18+
- npm 9+

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production static build |
| `npm run preview` | Preview production build |
| `npm test` | Run unit tests (Vitest) |
| `npm run test:e2e` | Run end-to-end tests (Playwright) |

## Project structure

```text
src/
├── domain/       # Pure game logic, probability, simulation (no React)
├── app/          # Routes and pages
├── components/   # UI components
├── state/        # Client-side stores
├── storage/      # URL state, localStorage, export
├── content/      # Educational copy
└── tests/        # Unit tests
```

## Specifications

See `specs/` and `tasks/` for full product and implementation requirements.

## Deployment

Build static files with `npm run build` and deploy the `dist/` folder to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages).
