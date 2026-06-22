# Accessibility Requirements

## Accessibility target

The app must target WCAG 2.2 AA quality.

## Keyboard support

The user must be able to:

- Select doors using keyboard
- Activate all buttons using keyboard
- Navigate configuration controls using keyboard
- Run, pause, and reset simulations using keyboard
- Open and close educational panels using keyboard

Focus order must be logical.

Visible focus states are required.

## Screen-reader support

The app must provide meaningful labels and status updates.

Examples:

```text
Door 1, closed, not selected.
Door 2, selected by you.
Host opened Door 3. It contains a goat.
You chose to switch to Door 1.
You won. Door 1 contained a car.
```

Use ARIA live regions for game events.

## Colour and contrast

- Colour must not be the only way to communicate state.
- Use icons, labels, and text together with colour.
- Text and controls must have sufficient contrast.

## Motion

The app must support reduced motion.

If reduced motion is enabled:

- Avoid door-flip animations
- Avoid animated chart transitions
- Use instant state changes
- Preserve all educational information

## Charts

Every chart must have:

- Title
- Axis labels where applicable
- Text summary
- Accessible data table or equivalent

Example summary:

```text
After 1,000 trials, staying won 333 times and switching won 667 times.
```

## Mathematical notation

Every formula must have a plain-language explanation.

Do not require the learner to understand symbolic notation to proceed.

## Touch targets

Interactive elements must be comfortable on mobile.

Doors and buttons must be large enough for touch input.

## Error handling

Configuration errors must be:

- Specific
- Friendly
- Recoverable
- Announced accessibly

Bad example:

```text
Invalid input.
```

Good example:

```text
The host cannot reveal 5 goats because only 4 safe goat doors are available in this setup.
```
