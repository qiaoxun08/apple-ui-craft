# Premium UI Craft

[![CI](https://github.com/qiaoxun08/premium-ui-craft/actions/workflows/ci.yml/badge.svg)](https://github.com/qiaoxun08/premium-ui-craft/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> 中文简介：面向高可信产品的高级 UI 设计工程 Skill，强调光学对齐、精致材质、触觉状态、空间动效、完整状态设计、可访问性与性能渲染质量。

An open-source Codex Agent Skill for achieving premium interface quality without cloning a proprietary platform.

## What it improves

- Optical alignment and spatial rhythm
- Surface hierarchy and functional materials
- Hover, focus, pressed, selected, disabled, loading, error, and recovery states
- Interruptible motion and spatial continuity
- Typography, localization, and dynamic type
- Touch, pointer, keyboard, and assistive interaction
- Reduced motion, focus visibility, zoom, and reflow
- Rendering performance and visual stability

## Install

```bash
git clone <this-repository> ~/.agents/skills/premium-ui-craft
```

For project-scoped use, clone it into `.agents/skills/premium-ui-craft/`.

## Audit

```bash
npm install
npm test
npm run audit -- .
```

## Boundary

This repository contains generalized craft principles. It does not include proprietary icons, sounds, exact motion curves, private design tokens, screenshots, or platform assets.

## Documentation map

| File | Purpose |
|---|---|
| `SKILL.md` | Core craft principles and review method |
| `reference/state-matrix.md` | Required interaction states |
| `reference/motion-language.md` | Motion semantics and reduced-motion behavior |
| `reference/visual-system.md` | Optical alignment, materials, typography, and rendering |
| `reference/review-scorecard.md` | Evidence-based premium sign-off |
| `examples.md` | Application patterns and anti-patterns |
| `scripts/ui-craft-audit.mjs` | Lightweight automated craft audit |
| `OPTIMIZATION_LOG.md` | Three-pass optimization record |

## Quality bar

The skill is designed to help agents move beyond the happy path: every state, input method, viewport, accessibility mode, and rendering edge case is part of the interface.

## System integrity

The skill also covers request semantics, permission fail-closed behavior, privacy boundaries, progressive enhancement, spatial continuity, and evidence integrity. Premium UI quality includes what happens during failure and recovery—not only the polished default state.

## License

MIT.
