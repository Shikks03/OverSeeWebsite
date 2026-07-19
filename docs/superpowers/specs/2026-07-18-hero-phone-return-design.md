# Hero Phone Return Design

## Goal

Ensure the persistent desktop phone returns to the Hero slot on the right after a user scrolls down into the pipeline and then back to the top.

## Approach

The Hero ScrollTrigger will control all three placement properties for its duration: horizontal position, vertical document position, and scale. Keeping `x` explicitly bound to the Hero slot prevents a downstream pipeline tween from retaining the center-screen value during reverse scrolling.

## Regression coverage

The Playwright verification driver will scroll from the Hero into the pipeline, return to the top, and assert that the fixed phone's rendered center aligns with the Hero slot's rendered center within a small sub-pixel-tolerant margin.

## Scope

Only `PersistentPhone.tsx` and the existing runtime verification driver change. Mobile and reduced-motion behavior are unchanged.
