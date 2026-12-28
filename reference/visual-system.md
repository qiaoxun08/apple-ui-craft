# Visual System

The token source of truth is `../tokens/ui-craft.tokens.json`.

## Typography

- Use the single public sans-serif stack.
- Roles MUST map to caption, label, body, title, or display tokens.
- Use the exact font sizes, line heights, and tracking values in the contract.
- Preserve localization expansion and dynamic type. Do not truncate essential
  information to preserve a composition.
- English hero display uses `68px / 0.98 / -0.035em`.
- `:lang(zh)` hero display MUST override line height to `1.15` and tracking to
  `-0.015em`; Chinese body copy uses `1.68` and `word-break: normal`.
- Numeric metrics use tabular figures.

## Color

- Use semantic tokens for canvas, surface, text, border, accent, status, and
  focus roles.
- Both light and dark themes MUST be reviewed as complete themes.
- Do not derive one-off component colors with opacity overlays when a semantic
  state token already exists.

## Materials

- Spacing and contrast create hierarchy first.
- Blur communicates layering only.
- A translucent surface MUST retain a solid fallback for browsers or user
  preferences that disable the effect.
- A material edge MUST remain visible in light, dark, increased-contrast, and
  forced-color modes.
- Dawn, Aurora, and Graphite each define Light and Dark recipes. Do not tune a
  preset for only one theme.
- Glass surfaces use `blur(28px) saturate(180%) brightness(1.03)` by default,
  with a narrow inset specular highlight and two ambient shadow layers.
- Noise MUST be a static tiled Data URI, never a per-frame SVG filter.

## Rendering Review

Inspect optical centering, baseline drift, focus rings, clipped shadows,
fractional borders, media cropping, small-size text, and high-density output.
Record visual exceptions with the viewport and user preference that exposes
them.
