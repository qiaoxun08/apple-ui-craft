# Verification Protocol

## Evidence matrix

| Surface | Required evidence |
|---|---|
| Desktop | Light and dark screenshots, keyboard traversal, pointer states |
| Tablet | Reflow, touch targets, navigation and dock behavior |
| Mobile | Narrow viewport, dynamic type, safe areas, thumb reach |
| WebKit | Overlay material and background sampling |
| Chromium | Transform, compositing, focus, and performance behavior |
| Reduced motion | Functional equivalent without large movement |
| Async states | Loading, stale, offline, error, recovery, and retry |

## Visual review

Inspect the implementation at representative breakpoints and zoom levels.
Look for:

- optical alignment drift;
- accidental divider duplication;
- clipped text, shadows, or rounded corners;
- material contrast failures;
- controls that move when hovered or filled;
- dock, modal, keyboard, and safe-area collisions;
- state labels that appear to promise completion too early.

## Performance review

Measure or reason about:

- layout thrash;
- oversized layers and blur regions;
- `transition: all`;
- per-frame allocation;
- continuously running work while hidden;
- animation of layout properties where transforms are sufficient;
- GPU-heavy effects on lower-powered hardware.

## Security and privacy review

UI work must not leak or imply private information through labels, examples,
screenshots, logs, exports, URLs, or state. Privileged actions should fail
closed and communicate completion only after the underlying operation succeeds.
