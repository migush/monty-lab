# Product Brief

## Product name

Working title: **Monty Lab**

## Purpose

Create a browser-only, gamified Monty Hall simulation that helps learners understand probability through play, experimentation, and visual explanation.

The application must make the Monty Hall problem intuitive before introducing formulas.

## Primary product goals

1. Let users play the classic Monty Hall game interactively.
2. Let users run automated zero-player simulations.
3. Let users configure generalized Monty Hall scenarios.
4. Teach probability and conditional probability from zero prior knowledge.
5. Show why switching is better in the classic problem.
6. Work completely in the browser with no backend and no database.

## Target users

- Students learning probability for the first time
- Teachers demonstrating probability in class
- Parents helping children understand maths visually
- Curious adults who know the puzzle but do not understand the answer
- Advanced learners exploring generalized variants

## Product modes

### Mode 1: Player vs Computer

The user plays against the computer host.

Flow:

1. User chooses a door.
2. Host reveals one or more goat doors.
3. User chooses to stay or switch.
4. App reveals the result.
5. App explains what happened.

### Mode 2: Zero-player Simulation

The app plays many games automatically.

The user configures:

- Number of doors
- Number of cars
- Number of goats
- Number of goat doors revealed by the host
- Strategy
- Number of trials
- Simulation speed
- Optional random seed

The app visualizes:

- Stay win rate
- Switch win rate
- Theoretical probability
- Empirical probability
- Convergence over time
- Trial history

## MVP success definition

The MVP is successful when a first-time user can:

1. Play the classic 3-door Monty Hall game.
2. Understand that switching wins more often.
3. Run a 1,000-trial simulation and see results close to 1/3 vs 2/3.
4. Change the number of doors, cars, goats, and revealed goats.
5. Read a beginner-friendly explanation of conditional probability.
6. Use the app on mobile and desktop.
7. Use the app without any backend, database, login, or account.
