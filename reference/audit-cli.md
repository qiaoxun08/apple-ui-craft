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

## Add a report to a review

```bash
node scripts/ui-craft-audit.mjs showcase/src/comparator/before-fixtures/before-command.css \
  --format markdown --report reports/review.md --fail-on never
```

Compare [the source](../showcase/src/comparator/before-fixtures/before-command.css)
with [its generated review](../docs/sample-audit.md). Markdown includes paths
relative to the scanned folder or a single filename. Review filenames before
sharing. JSON also includes the absolute root and contract path.

| Option | Exit code 1 |
| --- | --- |
| `--fail-on error` (default) | At least one error |
| `--fail-on warn` | Any error or warning |
| `--fail-on never` | Findings are advisory |

Usage and input failures return 2 in every mode. Use `--quiet` with `--report`
to write just the file. A check for missing fallbacks only sees one file at
a time. Inspect shared styles and try the control with a keyboard.

## Checks

- focus removal and visibility;
- reduced-motion coverage;
- pointer-gated hover behavior;
- broad or layout-based transitions;
- material fallbacks;
- color, radius, duration, and easing token literals.
- literal spacing values and invalid concentric-radius contracts.

JSON reports include file, line, rule code, severity, contract version, and
summary counts. The formal gate fails on errors by default.
