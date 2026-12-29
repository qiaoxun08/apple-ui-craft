# Contributing

Contributions should make Apple UI Craft more useful, measurable, original, and
safe to adapt.

## Development Boundary

- Keep Skill rules and executable tooling in the repository root.
- Keep visual proof code in `showcase/`.
- Treat `tokens/ui-craft.tokens.json` as the source of truth.
- Never edit generated token outputs manually.
- Do not copy Apache-2.0 code, proprietary design systems, real screenshots,
  private data, credentials, local paths, or private project markers.

## Required Checks

```bash
npm run tokens:check
npm test
npm run audit:core
npm run audit:showcase
npm run audit:before
npm run security -- .
npm run assets:verify
```

Behavior changes require focused tests. UI changes require both a passing
formal audit and reproducible visual evidence.

For the comparison, run `npm run build` and `npm run test:comparison`.
The browser test starts a local preview and uses Chrome or Playwright Chromium.
Set `BROWSER=webkit` to run it with Playwright WebKit instead.

## Before Opening a PR

- Explain the user-visible reason for the change.
- Record accessibility and responsive behavior.
- Keep dependencies minimal and license-compatible.
- Confirm generated files are synchronized.
- Confirm no secret, private identity, private domain, or machine-specific path
  is present.

## Review Standard

A good contribution improves product experience, documentation,
accessibility, performance, originality, or maintainability without weakening
the executable contract.
