# Apple UI Craft

[![CI](https://github.com/qiaoxun08/apple-ui-craft/actions/workflows/ci.yml/badge.svg)](https://github.com/qiaoxun08/apple-ui-craft/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> **Apple 级 UI：让每一个像素、状态和动效都有理由。**
>
> 专业级 UI 设计工程 Skill：光学对齐、材质层级、触觉状态、空间动效、完整状态与真实设备验收。
>
> Pixels with intent. A professional UI engineering skill for optical precision, material hierarchy, tactile states, spatial motion, complete states, and real-device verification.

## 为什么值得下载

- It focuses on why a pixel is where it is.
- It covers the complete interaction state matrix.
- It treats motion as a semantic system.
- It includes cross-engine and real-device verification.
- It protects privacy and product trust while making the UI feel premium.

## 快速开始

```bash
git clone https://github.com/qiaoxun08/apple-ui-craft.git
# place it in your skills directory
```

## 工作方式

1. Audit the current interface against spatial and material constraints.
2. Define the state and motion contract.
3. Refine optical alignment, typography, surfaces, and input feedback.
4. Verify light/dark, zoom, reduced motion, keyboard, WebKit, Chromium, and device behavior.
5. Document the evidence and ship with confidence.

## 项目内容

| Area | What you get |
|---|---|
| Contract | Exact spacing, radius, typography, material, motion, and spring tokens |
| Craft | Optical alignment, spacing rhythm, surface hierarchy, materials |
| States | Hover, focus, pressed, selected, disabled, loading, error, recovery |
| Motion | Spring, continuity, interruption, reduced motion, spatial transitions |
| Systems | Request semantics, permissions fail-closed, privacy boundaries |
| Verification | Scorecard, cross-engine review, reproducible evidence, executable UI audit |

## 最小使用方式

```bash
npm install
npm run tokens:check
npm test
npm run audit:core
npm run audit:showcase
npm run audit:before
npm run security -- .
```

## 隐私与边界

This is an independent design-engineering methodology inspired by premium platform UI. It is not affiliated with Apple and contains no proprietary Apple assets.

## 文档

- `README.md` — English introduction
- `LICENSE` — MIT
- `CONTRIBUTING.md` — 贡献边界
- `SECURITY.md` — 安全反馈
- `ARCHITECTURE.md` — 项目结构与边界
- `docs/token-contract.md` — 可执行 Token 合同
- `docs/clean-room.md` — 原创与许可证边界
- `reference/audit-cli.md` — UI 审计 CLI 合同
- `CONTRIBUTING.md` — 贡献边界
- `SECURITY.md` — 安全反馈
- `CODE_OF_CONDUCT.md` — 社区准则
- `CHANGELOG.md` — 版本记录

## License

MIT。
