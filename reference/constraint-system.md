# Constraint System

High-polish interfaces are defined as much by their constraints as by their
visual effects. Apply the following rules together; isolated rules do not
produce premium quality.

## Spatial discipline

- Use a compact spacing rhythm anchored to a small base unit. The accepted
  steps should be few, repeatable, and documented.
- Prefer whitespace to borders and dividers for hierarchy.
- Every alignment should appear to follow one invisible line. A visible one-pixel
  drift is a defect.
- Keep content density subordinate to breathing room. Remove before compressing.
- Use role-based radius scales. Nested wells may use a concentric relationship
  to their outer surface; do not scatter arbitrary pixel radii through markup.

## Surface and material discipline

- Establish depth order: page, content surface, elevated surface, overlay.
- Translucent materials must retain contrast over variable content.
- A glass-like surface needs an optical edge or highlight, not a hard opaque
  white outline.
- Do not make translucent surfaces so opaque that the layer relationship
  disappears.
- Hover and press states should change light, color, or small-scale response.
  They should not reshape the object.
- Blur, refraction, and dispersion must explain layering or interaction. They
  are not default decoration.

## Motion discipline

- Motion should have a quiet, living rhythm rather than constant linear travel.
- Use spring-like response for direct manipulation and interruptible movement.
- Keep one semantic consistently mapped to one behavior across the product:
  loading, acknowledgement, navigation, selection, and recovery should not
  invent unrelated animations.
- Skeleton feedback must remain visible but quiet on the real background.
- `prefers-reduced-motion` must remove large movement while preserving state
  communication.
- Animations should not create layout shift or require full-page offscreen
  rendering.

## Component discipline

- Use a small set of surface archetypes instead of unlimited card variants:
  focal, metric, content, grouped, and elevated/glass.
- A static surface must not advertise hover or press behavior.
- Nested content should use an inset well rather than a hard-bordered child
  card.
- Avoid double dividers. If a container owns dividers, descendants must not
  add another set.
- Grids should adapt to content count; do not leave holes because a fixed
  four-column template cannot express an odd or sparse set.
- Loading, stale, empty, error, and recovery messages should remain attached to
  the content they describe.

## Input discipline

- Touch targets should meet platform accessibility minimums and include the
  full clickable padding.
- Pointer-only hover behavior must be gated to fine-pointer devices.
- Input feedback should begin immediately, even when completion is async.
- Preserve user input and context through validation, loading, and failure.
- Focus states must be visible and equivalent in quality to hover states.

## Rendering discipline

- Validate light and dark modes, high-density displays, zoom, and small
  viewports.
- Check text baselines, icon optical centering, one-pixel borders, shadow
  clipping, and media cropping.
- Translucent effects must be checked in engines that may sample backgrounds
  differently.
- High-frequency animation, 3D rendering, shaders, and camera changes require
  real-browser performance evidence; static screenshots are insufficient.
- Distinguish simulated viewport evidence from real-device evidence in reports.

## Verification discipline

Use a four-step loop:

1. Audit the current implementation against the constraints.
2. Explain why each proposed change exists.
3. Review the result before asking for user approval.
4. Run type, build, visual, accessibility, and performance checks.

A design change is not complete because the happy path screenshot looks good.
