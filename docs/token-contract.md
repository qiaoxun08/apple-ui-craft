# Token Contract

`tokens/ui-craft.tokens.json` is the public, executable visual contract for the
Skill and Showcase.

## Why It Is a Contract

- Values are exact rather than descriptive.
- Light and dark themes define the same semantic roles.
- CSS and TypeScript outputs are generated and checked in CI.
- The audit CLI detects component-level literals that bypass the contract.
- Exceptions must be explicit, reviewable, and tied to accessibility or
  platform constraints.

## Groups

- **Space:** the complete layout rhythm.
- **Radius:** control, surface, panel, and pill roles.
- **Border:** default border and visible focus geometry.
- **Size:** target sizes and content widths.
- **Typography:** family, size, line height, and tracking roles.
- **Motion:** exact durations and original easing curves.
- **Spring:** independent oscillator parameters and deterministic solver
  thresholds.
- **Layout:** supported viewport breakpoints.
- **State:** disabled and interaction overlay opacity.
- **Themes:** semantic color, material, elevation, and three Light/Dark ambient recipes.
- **Geometry:** concentric radii and the padding values that preserve
  `R_outer = R_inner + padding`.
- **Localization:** English and `:lang(zh)` display/body typography.
- **Performance:** static noise Data URI and frozen capture behavior.

## Generation

```bash
npm run tokens:build
npm run tokens:check
```

Generated CSS and declarations live in `tokens/generated/`. Do not edit them
manually.
