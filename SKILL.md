---
name: premium-ui-craft
description: >-
  Creates Apple-level polish without cloning Apple: optical alignment, refined
  materials, tactile states, spatial motion, complete UI state design,
  accessibility, and performance-aware rendering. Use for premium mobile and
  desktop interfaces, product websites, design systems, interactive demos, and
  high-trust application UI.
---

# Premium UI Craft

Use this skill when visual quality must feel intentional at every scale. The
goal is not imitation of a named platform; it is the disciplined execution of
precision, hierarchy, feedback, continuity, and restraint.

## Product-quality principles

1. **Optical alignment beats mathematical alignment.**
   Correct perceived centering, icon balance, text baselines, and edge rhythm.

2. **Surfaces should establish hierarchy.**
   Distinguish content, containers, elevated controls, and overlays through
   spacing and contrast before using blur or shadow.

3. **Materials must have a reason.**
   Translucency, depth, highlights, and texture should communicate layering or
   physical response. Avoid decorative glass.

4. **Every state is part of the interface.**
   Design default, hover, focus, pressed, selected, disabled, loading, empty,
   error, success, stale, offline, and recovery states.

5. **Motion communicates continuity.**
   Preserve object identity between states. Use interruptible, weighted motion
   for direct manipulation and restrained transitions for navigation.

6. **Input should feel immediate.**
   Respond within one frame where possible. Separate visual acknowledgement
   from asynchronous completion.

7. **Typography is spatial.**
   Control line length, rhythm, hierarchy, truncation, localization, and dynamic
   type. Do not reduce legibility to preserve a composition.

8. **Touch and pointer ergonomics are different.**
   Size targets for the input method, account for thumb reach, and avoid hover-
   only functionality.

9. **Accessibility is visual quality.**
   Support contrast, focus visibility, reduced motion, keyboard navigation,
   screen-reader semantics, zoom, and reflow.

10. **Performance is visible polish.**
    Avoid layout thrash, oversized layers, excessive blur, expensive shadows,
    and animation that changes layout every frame.

## High-polish constraints

Use a disciplined spacing rhythm, role-based shape scale, deliberate surface
depth, semantic motion, complete states, and cross-engine verification. Premium
quality comes from the consistency of these constraints, not from adding more
effects.

The detailed constraint and verification system is in:

- `reference/constraint-system.md`
- `reference/verification-protocol.md`

## Interface system

Define these families explicitly:

- **Content:** headings, body, labels, captions, data.
- **Controls:** buttons, fields, menus, sliders, toggles, segmented controls.
- **Feedback:** validation, progress, success, warning, destructive actions.
- **Navigation:** hierarchy, back behavior, active state, orientation.
- **Surfaces:** page, card, sheet, menu, dialog, toast, overlay.
- **Motion:** enter, exit, reorder, confirmation, interruption, recovery.

## System integrity

A premium interface must remain trustworthy when data is cached, requests fail,
permissions change, content is private, or navigation crosses pages. Preserve
raw data boundaries, fail closed for privileged actions, keep write retries
conservative, and verify async completion before presenting success.

See `reference/system-integration.md` for the full integration contract.

## Design review

Review the interface in this order:

1. comprehension;
2. hierarchy;
3. alignment;
4. interaction states;
5. motion continuity;
6. accessibility;
7. responsiveness;
8. rendering quality;
9. content clarity;
10. performance risk.

Do not declare a design finished because the happy path looks polished.

## Originality boundary

This skill transfers craft principles but does not reproduce proprietary design
systems, icons, sounds, materials, exact metrics, motion curves, copy, or
component names.

Derive a new visual language from the product’s audience, content, and
behavior.
