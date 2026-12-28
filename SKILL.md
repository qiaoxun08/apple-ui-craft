---
name: apple-ui-craft-skill
description: >-
  Agent Skill for executable UI design engineering with precise tokens, complete
  states, tactile motion, resilient materials, and verified accessibility. Use
  when building or reviewing premium mobile and desktop UI, product sites,
  design systems, interactive demos, or AI-generated interfaces that need a
  measurable product-quality pass. Independent methodology; not affiliated with
  Apple.
disable-model-invocation: true
license: MIT
---

# Apple UI Craft Skill

## When to Use This Skill

Use this skill when a user asks for a premium UI, landing page, design system,
interactive product surface, visual QA, or an interface review that must move
beyond generic component assembly. It is especially useful when the result needs
to demonstrate hierarchy, optical materials, complete states, responsive
composition, motion continuity, and release-ready evidence.

Use this skill when interface quality must be intentional, measurable, and
reproducible. The goal is not imitation of a named platform. It is disciplined
execution of hierarchy, alignment, feedback, continuity, and restraint.

Normative terms in this skill:

- **MUST**: required for acceptance.
- **SHOULD**: required unless a recorded exception improves accessibility,
  robustness, or comprehension.
- **MAY**: optional implementation detail.

## Binding Contract

The executable source of truth is:

- `tokens/ui-craft.tokens.json` — semantic values and constraints.
- `tokens/generated/ui-craft.css` — generated CSS custom properties.
- `tokens/generated/ui-craft.d.ts` — generated token path types.
- `scripts/ui-craft-audit.mjs` — project audit CLI.

Do not replace these values with subjective estimates. A project MUST either
consume the generated tokens or record a public exception with its rationale.

Run the audit from the installed skill directory:

```bash
node scripts/ui-craft-audit.mjs <project-root> \
  --config tokens/ui-craft.tokens.json \
  --format human
```

For CI, generate a machine-readable report:

```bash
node scripts/ui-craft-audit.mjs <project-root> \
  --config tokens/ui-craft.tokens.json \
  --format json \
  --report reports/ui-craft-audit.json
```

The formal project gate MUST report zero errors. Warnings MUST be resolved or
documented before design sign-off.

## Execution Workflow

1. **Frame the task.** Identify the user, job, hierarchy, constraints, and
   definition of done before styling.
2. **Bind the contract.** Import `tokens/generated/ui-craft.css` and use
   semantic `--uc-*` variables.
3. **Design the state contract.** Specify default, hover, focus, pressed,
   selected, disabled, loading, empty, error, success, stale, offline, and
   recovery behavior before implementation.
4. **Build the spatial system.** Use the exact spacing, radius, typography,
   sizing, and elevation tokens.
5. **Add semantic motion.** Use only documented durations and easing, or the
   independent damped-spring parameters in the token contract.
6. **Audit and verify.** Run the CLI, type checks, tests, accessibility checks,
   responsive review, and rendering review.

## Spatial Rules

- Use only the documented spacing scale. Do not introduce arbitrary margins or
  padding to repair weak hierarchy.
- Use role-based radii: control, surface, panel, or pill.
- Meet the `44px` minimum target size for pointer and touch controls.
- Use a visible `2px` focus ring with `3px` offset.
- Preserve readable line length and localization expansion.

## Material Rules

- Establish depth through spacing, contrast, and surface color before blur.
- Blur MUST explain layering and MUST have a solid fallback.
- Use optical edge highlights instead of opaque decorative outlines.
- Keep translucent surfaces readable over variable content.
- Support reduced transparency, increased contrast, and forced colors.
- Use `Theme x Ambient` as a complete matrix. Every Dawn, Aurora, and Graphite
  preset MUST have calibrated Light and Dark recipes.
- Prefer a static tiled noise Data URI. Dynamic SVG filters and WebGL are not
  default material primitives.

## Concentric Geometry

Nested surfaces MUST satisfy `R_outer = R_inner + padding` at every level. Use
the registered `concentric-*` and `nest-padding-*` tokens. Arbitrary spacing or
radius literals are not permitted in Showcase implementation code.

## State Rules

- Design every state listed in `reference/state-matrix.md`.
- Hover behavior MUST be gated to `hover: hover` and `pointer: fine`.
- Focus visibility MUST equal or exceed hover feedback.
- Preserve input and context through validation, failure, and retry.
- Present success only after the underlying operation has completed.
- Keep loading, empty, error, and recovery feedback attached to the affected
  content.

## Motion Rules

- Acknowledge direct input immediately.
- Use transform and opacity for visual movement; do not animate layout
  properties when a stable transform is possible.
- Use one semantic-to-motion mapping across the product.
- Motion MUST remain interruptible and deterministic under repeated input.
- `prefers-reduced-motion` MUST remove large movement while preserving state
  communication.
- Spring implementations MUST use the public parameters and settle thresholds
  in `tokens/ui-craft.tokens.json`.

## Trust Rules

- Fail closed for privileged actions.
- Do not claim completion for stale, offline, or unverified writes.
- Keep raw data boundaries explicit.
- Never leak private information through examples, screenshots, URLs, logs, or
  exports.
- Distinguish simulated viewport evidence from real-device evidence.

## Localization

- `:lang(zh)` display typography MUST use `1.15` line height and `-0.015em`
  tracking; English display remains `0.98` and `-0.035em`.
- Chinese body copy MUST use `1.68` line height and `word-break: normal`.
- Visible interface strings MUST come from a bilingual message catalog.
- `?lang=zh` and `?lang=en` MUST produce complete, independently capturable
  experiences.

## Tactile Performance

- Direct controls MUST acknowledge pointer input immediately.
- Slider and toggle movement MUST use transform and stable tracks.
- Ambient drift MUST live on an isolated compositing layer.
- Capture mode and reduced motion MUST freeze ambient movement to a stable
  frame before screenshots or GIF frames are recorded.

## Design Review

Review in this order:

1. comprehension;
2. hierarchy;
3. optical alignment;
4. state completeness;
5. motion continuity;
6. accessibility;
7. responsive behavior;
8. rendering quality;
9. content clarity;
10. performance risk.

Score the review with `reference/review-scorecard.md`. Any dimension below 3
blocks premium sign-off.

## Definition of Done

- Token contract is imported and synchronized.
- Required states are implemented and tested.
- Keyboard, focus, zoom, reflow, and reduced motion pass.
- Light and dark themes pass contrast review.
- Hover is pointer-gated.
- The UI Craft audit reports zero errors.
- Visual evidence is reproducible and privacy-safe.
- Chinese optical typography and bilingual message coverage pass.
- Every `Theme x Ambient` combination retains readable text and material depth.

## Originality Boundary

This skill transfers design-engineering principles. It MUST NOT reproduce
proprietary design systems, icons, sounds, materials, exact product copy, or
component names. Derive an original visual language from the product's
audience, content, and behavior.
