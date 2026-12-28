# Architecture

## Skill Core

- `SKILL.md` defines the normative workflow.
- `reference/` translates the workflow into focused implementation contracts.
- `tokens/ui-craft.tokens.json` is the single source of truth for visual
  constraints.
- `scripts/build-tokens.mjs` generates CSS and TypeScript outputs.
- `scripts/ui-craft-audit.mjs` enforces UI constraints.
- `scripts/security-scan.mjs` enforces public-release hygiene.
- `scripts/capture-readme-assets.mjs` and `scripts/verify-readme-assets.mjs`
  generate and validate reproducible visual evidence.
- `showcase/src/i18n/` owns the complete English and Chinese message catalog.
- The Showcase implements a five-part narrative: interactive Hero, comparison,
  material lab, precision settings, and floating motion dock.

## Showcase Boundary

`showcase/` is a proof project. It consumes generated tokens and demonstrates
the Skill contract through a product-first interface. Intentional Before
fixtures live under `showcase/src/comparator/before-fixtures/` and are audited
separately from the formal zero-error path.

## Verification Loop

The intended dogfooding loop is:

1. Define rules and tokens.
2. Build the showcase from those rules.
3. Audit the showcase with the shipped CLI.
4. Generate reproducible evidence.
5. Publish clear before-and-after audit counts.

## Distribution Boundary

This is an independent design-engineering methodology. It contains original
rules, original code, synthetic examples, and license-compatible assets only.
