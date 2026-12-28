# Constraint System

This document is normative. Exact values live in
`../tokens/ui-craft.tokens.json`; generated CSS lives in
`../tokens/generated/ui-craft.css`.

## Spatial Discipline

- Spacing MUST use the scale `0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px`.
- Radii MUST use `control`, `surface`, `panel`, or `pill`.
- Controls MUST meet the `44px` target-size token.
- Reading content SHOULD remain within `720px`; product layouts MUST NOT exceed
  the `1180px` page-width token without a recorded exception.
- Dividers are subordinate to whitespace. Do not stack borders and dividers to
  repair weak grouping.

## Concentric Radius Contract

The registered nesting sequence is:

```text
32px outer radius - 12px padding = 20px middle radius
20px middle radius - 8px padding = 12px inner radius
```

Every nested surface MUST satisfy `R_outer = R_inner + padding`. Spacing and
radius values outside `tokens/ui-craft.tokens.json` are invalid.

## Surface Discipline

- Establish depth in this order: canvas, surface, raised surface, overlay.
- Use the light and dark semantic color tokens as complete themes. Do not mix
  unreviewed literals into component code.
- Blur MUST use `subtle`, `material`, or `overlay`, with a solid fallback.
- Edge highlights MUST use the theme highlight and edge-shadow tokens.
- Nested wells MUST use `surface-muted`; do not create arbitrary card variants.

## Input Discipline

- The complete clickable control area MUST meet `44px`.
- Hover MUST be gated to `hover: hover` and `pointer: fine`.
- Focus MUST use a visible `2px` ring and `3px` offset.
- Pointer input MUST receive immediate acknowledgement.
- Keyboard behavior MUST preserve focus order and programmatic labels.

## Rendering Discipline

- Validate light and dark themes, `360px`, `640px`, `768px`, `1024px`,
  `1280px`, and `1440px`.
- Validate text baselines, optical centering, clipping, cropping, and shadows.
- Validate reduced motion, reduced transparency, increased contrast, and forced
  colors.
- Use real-browser evidence for motion and compositing; static screenshots are
  not sufficient for animation claims.

## Audit Gate

Run:

```bash
node ../scripts/ui-craft-audit.mjs <project-root> --config ../tokens/ui-craft.tokens.json
```

The formal code path MUST report zero errors. Warnings require resolution or a
written exception.
