# Results counter containment

## Goal

Keep the Results-section metric cards and the paragraph below them stationary while their numeric values count up.

## Design

Each counter display will reserve enough inline space for its final formatted value and will not wrap. The count-up continues to update only the text node within that reserved area.

This keeps the metric grid's dimensions stable throughout the animation, so no subsequent card or the supporting paragraph moves as the counter grows from zero to its final value.

## Scope

- Update only `src/sections/Results.tsx`.
- Preserve existing values, timing, easing, reduced-motion behavior, and responsive grid layout.
- Verify with the project build and a focused source-level regression test.
