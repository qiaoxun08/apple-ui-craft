# Verification Protocol

## Required Matrix

- Light and dark themes.
- Desktop, tablet, and `360px` mobile.
- Keyboard traversal and focus restoration.
- Pointer hover and touch input.
- Reduced motion, reduced transparency, increased contrast, and forced colors.
- Loading, empty, error, stale, offline, destructive, and recovery states.

## Tooling

```bash
npm run tokens:check
npm test
npm run audit:core
npm run audit:showcase
npm run audit:before
npm run security -- .
```

For a project outside this repository:

```bash
node scripts/ui-craft-audit.mjs <project-root> \
  --config tokens/ui-craft.tokens.json \
  --format json \
  --report reports/ui-craft-audit.json
```

## Evidence

- Visual evidence MUST record viewport, theme, preference mode, and scenario.
- Motion evidence MUST use fixed, reproducible timing.
- A static screenshot MUST NOT be the only proof for motion or performance.
- Real-device evidence MUST be distinguished from simulated viewport evidence.
