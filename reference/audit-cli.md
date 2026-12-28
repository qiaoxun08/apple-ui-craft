# Audit CLI

`../scripts/ui-craft-audit.mjs` is part of the Skill product, not an optional
repository utility.

```bash
node scripts/ui-craft-audit.mjs <project-root> \
  --config tokens/ui-craft.tokens.json \
  --format human
```

Use `--exclude-prefix` to isolate intentional fixtures. Run the fixtures as a
separate baseline audit so their violations remain visible and measurable.

The CLI reports:

- focus removal and visibility;
- reduced-motion coverage;
- pointer-gated hover behavior;
- broad or layout-based transitions;
- material fallbacks;
- color, radius, duration, and easing token literals.
- literal spacing values and invalid concentric-radius contracts.

JSON reports include file, line, rule code, severity, contract version, and
summary counts. The formal gate fails on errors by default.
