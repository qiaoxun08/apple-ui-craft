# Motion Language

Use only values from `../tokens/ui-craft.tokens.json`.

## Semantics

- Acknowledge: `micro`, immediate transform or opacity feedback.
- Navigate: `quick` or `standard`, preserve object identity.
- Reorder: `standard`, use transform-based movement.
- Emphasize: `deliberate`, reserve for meaningful state changes.
- Narrative: `600ms`, only when motion is part of the content experience.

## Spring Contract

- Use the documented stiffness, damping, mass, fixed step, and settle
  thresholds.
- Simulators MUST use a standard damped harmonic oscillator model.
- Repeated input MUST retarget from the current position and velocity.
- The solver MUST settle deterministically and MUST NOT depend on frame rate.

## Reduced Motion

- Remove large translation, scaling, parallax, and continuous movement.
- Preserve state through immediate placement, short opacity feedback, or both.
- Never remove feedback entirely.

## Performance

- Prefer transform and opacity.
- Do not animate layout properties when a stable transform or container-query
  calculation is possible.
- Avoid continuous work while hidden.
- Do not create oversized compositing layers for small controls.
- Capture mode (`?capture=1`) and reduced motion MUST freeze ambient drift to
  deterministic static frames.
- Slider thumbs use transform-based travel; toggles use a stretched lens and a
  single commit on release; dock scale remains continuous and interruptible.
