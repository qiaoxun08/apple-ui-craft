[![Apple UI Craft Skill](assets/cover.png)](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=en)

[**Try the split view ↗**](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=en#proof) · [Install the skill](#install-the-skill) · [Run the audit](#run-the-audit) · [简体中文](README_CN.md)

**Give your coding agent a UI spec it can test.** Start with a 44px touch target, a visible focus ring and a save flow that keeps edits on failure. Run the local audit against your own code.

<p align="center">
  <a href="https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=en"><img src="assets/controls-en.gif" width="590" alt="Changing focus, toggling low power and switching to dark mode"></a>
</p>

## Try three design decisions

| Open the demo | What to try |
| --- | --- |
| [Before / After](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=en#proof) | Choose **Trust**, switch to **Split** and drag the divider. Follow the primary action as the layout changes. |
| [Dark mode](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=en&theme=dark#contract) | Tab through buttons and fields. Compare the focus ring, an invalid date and an interrupted upload that keeps the draft. |
| [Slow motion](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=en&motion=slow#motion-title) | Choose **Emphasis**. Hit **Far**, then **Near** mid-flight. Repeat with [reduced motion](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=en&motion=reduced#motion-title). |

## Install the skill

For [Codex](https://developers.openai.com/codex/skills/), clone the complete skill into its own directory. Keep the [instructions](SKILL.md), tokens and audit script together.

```bash
mkdir -p "$HOME/.agents/skills"
git clone --depth 1 https://github.com/qiaoxun08/apple-ui-craft-skill.git "$HOME/.agents/skills/apple-ui-craft-skill"
```

For Claude Code, use `$HOME/.claude/skills/apple-ui-craft-skill` as the destination. For Cursor, use `.cursor/skills/apple-ui-craft-skill` inside the target project. Create the parent directory first.

**A first task to paste into your agent**

> Use apple-ui-craft-skill to review the save flow in my settings page. Keep the copy and API unchanged. Show where keyboard focus goes, prevent duplicate submits, preserve edits on failure and make retry obvious. Use the supplied tokens. Run the audit and list anything that still needs a browser check.

## Run the audit

With Node.js 20+ and the Codex install above, run this from a project that has a `src` directory.

```bash
node "$HOME/.agents/skills/apple-ui-craft-skill/scripts/ui-craft-audit.mjs" ./src
```

The [CLI](reference/audit-cli.md) flags patterns such as removed focus outlines, unrestricted hover effects, literal colors and motion without a reduced-motion fallback. Errors return a nonzero exit code. Add `--format json` for CI. Inspect reports for local paths before sharing.

**Reproduce the included comparison** in a separate working directory with npm 10+. The audit itself uses only Node.js.

```bash
git clone https://github.com/qiaoxun08/apple-ui-craft-skill.git
cd apple-ui-craft-skill
npm run audit:compare
```

| Audited source | Errors | Warnings |
| --- | ---: | ---: |
| [Deliberately flawed examples](showcase/src/comparator/before-fixtures) | 24 | 1 |
| [Showcase](showcase/src) excluding those examples | 0 | 0 |

[View the measured result](showcase/src/generated/audit-summary.json) · [Inspect the comparison script](scripts/audit-showcase.mjs)

These counts describe the bundled examples. Check keyboard navigation, zoom, contrast and recovery in a browser before signing off on your own UI.

<details>
<summary>See the split view and the state matrix</summary>

[![Motion Lab showing the spring moving between targets](assets/readme/motion-lab-en.gif)](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=en&motion=slow#motion-title)

[![Split comparison of the original and refined workspace](assets/readme/comparison-en.png)](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=en#proof)

[![Button, validation and recovery states](assets/readme/state-matrix-en.png)](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=en#contract)

[Desktop preview](assets/readme/hero-desktop-en.png) · [Mobile preview](assets/readme/mobile-hero-en.png)

</details>

## Use the tokens without an agent

Load the [generated CSS](tokens/generated/ui-craft.css) first. This save button gets a 44px minimum height, 16px horizontal padding, a 10px radius and a visible keyboard focus ring.

```css
.save {
  min-height: var(--uc-size-touch-target);
  padding-inline: var(--uc-space-5);
  border-radius: var(--uc-radius-control);
}

.save:focus-visible {
  outline: var(--uc-border-focus) solid var(--uc-color-focus);
  outline-offset: var(--uc-border-focus-offset);
}
```

To change the scale, edit the [token source](tokens/ui-craft.tokens.json) and run `npm run tokens:build`. See the [contract](docs/token-contract.md), [state checklist](reference/state-matrix.md) and [spring implementation](showcase/src/motion/spring.ts).

## Run the showcase locally

From the repository root, run `npm ci` and `npm run dev`. Open the URL printed by Vite. Run `npm run check` for tests, audits and a production build. Run `npm run assets:verify` to check the [screenshot and GIF manifest](docs/reproducible-evidence.md).

If a rule misses a real UI bug, [open an issue](https://github.com/qiaoxun08/apple-ui-craft-skill/issues) with a small, anonymized example. A star helps other developers find the skill.

Independent project, unaffiliated with Apple. [Design provenance](docs/clean-room.md) · [Third-party notices](THIRD_PARTY_NOTICES.md)

[Architecture](ARCHITECTURE.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md) · [MIT](LICENSE)

[![CI](https://github.com/qiaoxun08/apple-ui-craft-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/qiaoxun08/apple-ui-craft-skill/actions/workflows/ci.yml) [![MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
