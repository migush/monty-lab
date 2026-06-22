# UX and Interaction Requirements

## UX principles

The app must feel like a game first and a maths lesson second.

It must use:

- Plain language
- Progressive disclosure
- Visual explanations
- Short interactions
- Immediate feedback
- Clear next steps
- Friendly error messages
- Mobile-first layout

## Main screens

### 1. Home / Mode selection

Purpose:

Let the user choose how to start.

Options:

- Play the classic game
- Run a simulation
- Learn why switching works
- Try advanced setup

Default recommended action:

```text
Start with classic 3-door game
```

### 2. Player vs Computer screen

Required areas:

- Door board
- Host message panel
- Action buttons
- Probability explanation panel
- Round result panel
- Optional score/streak panel

Main phases:

1. Choose a door
2. Host reveals goat door/s
3. Stay or switch
4. Final reveal
5. Explanation

### 3. Zero-player simulation screen

Required areas:

- Configuration controls
- Strategy controls
- Start/pause/reset buttons
- Simulation progress
- Result cards
- Win-rate chart
- Convergence chart
- Trial table
- Explanation panel

### 4. Learn screen

Required lessons:

- The game
- Your first choice
- The host gives information
- Why switching works
- Conditional probability
- Generalized Monty Hall

## Door board interaction

Doors must be:

- Large enough to click/tap
- Numbered clearly
- Keyboard focusable
- Screen-reader labelled
- Visually distinct by state

Door states:

- Closed
- Hover/focus
- Selected by player
- Revealed goat
- Final selected door
- Winning car reveal
- Losing goat reveal

## Action buttons

Buttons must be direct and clear:

- Choose Door
- Stay
- Switch
- Run Simulation
- Pause
- Resume
- Reset
- Explain This
- Show More Maths
- Hide Maths
- Export CSV
- Copy Share Link

## Explanation panel

The explanation panel must update with the current phase.

Examples:

Initial choice:

```text
Your first door has a 1 in 3 chance of hiding the car. The two doors you did not choose together have a 2 in 3 chance.
```

After host reveal:

```text
The host knew where the goats were and deliberately opened a goat door. That did not make your first choice better. It concentrated the other doors' chance onto the remaining unopened door.
```

After losing by staying:

```text
Staying can win sometimes, but in the classic game it wins about 1 out of 3 games. Switching wins about 2 out of 3 games.
```

After winning by staying:

```text
You won this round by staying. That can happen. But over many games, staying still wins less often than switching.
```

## Advanced configuration UX

Advanced controls must not overwhelm beginners.

Default view:

- Show classic mode first.
- Hide advanced controls behind “Advanced setup”.

Advanced setup must include:

- Doors
- Cars
- Goats
- Host reveals
- Host policy label

Invalid settings must be explained immediately.

Example:

```text
The host cannot reveal that many goats. If your first choice is a goat, the host needs enough other goat doors to open.
```

## Mobile layout

On small screens, stack sections:

1. Game board
2. Primary action buttons
3. Host/explanation message
4. Probability visual
5. Advanced controls
6. Charts/tables

Avoid horizontal scrolling.

## Visual tone

Use a playful game-show style without clutter.

Suggested visual metaphors:

- Doors
- Spotlight
- Host card
- Prize reveal
- Goat/car icons
- Probability buckets
- Result badges

Avoid:

- Excessive animation
- Loud visual effects
- Distracting leaderboards
- Formula-first screens
