# Apple UI Craft
> **Apple 级 UI：让每一个像素、状态和动效都有理由。**
>
> 专业级 UI 设计工程 Skill：光学对齐、材质层级、触觉状态、空间动效、完整状态、真实设备验收和产品隐私边界。
>
> A professional UI engineering skill for optical precision, material hierarchy, tactile states, spatial motion, complete states, and real-device verification.

[![CI](https://github.com/qiaoxun08/apple-ui-craft/actions/workflows/ci.yml/badge.svg)](https://github.com/qiaoxun08/apple-ui-craft/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

![Apple UI Craft hero](assets/apple-ui-hero.svg)

An open-source Codex Agent Skill for achieving premium interface quality without cloning a proprietary platform.

## Why teams download it

- The first viewport proves the idea instead of describing it.
- The interaction exposes the mechanism instead of hiding it behind marketing copy.
- The repository is usable, testable, responsive, and safe to adapt.

![UI state matrix](assets/ui-state-matrix.svg)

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

## Independent methodology

This is an independent design-engineering skill inspired by the standard of premium platform UI. It is not affiliated with, endorsed by, or a reproduction of Apple.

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

![Motion language](assets/motion-lab.gif)

## Quality bar

The skill is designed to help agents move beyond the happy path: every state, input method, viewport, accessibility mode, and rendering edge case is part of the interface.

## System integrity

The skill also covers request semantics, permission fail-closed behavior, privacy boundaries, progressive enhancement, spatial continuity, and evidence integrity. Premium UI quality includes what happens during failure and recovery—not only the polished default state.

## License

MIT.
