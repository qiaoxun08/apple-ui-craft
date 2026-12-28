# Apple UI Craft
> **Apple 级 UI：让每一个像素、状态和动效都有理由。**
>
> 专业级 UI 设计工程 Skill：光学对齐、材质层级、触觉状态、空间动效、完整状态、真实设备验收和产品隐私边界。

[![CI](https://github.com/qiaoxun08/apple-ui-craft/actions/workflows/ci.yml/badge.svg)](https://github.com/qiaoxun08/apple-ui-craft/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

面向高可信产品的高级 UI 设计工程 Skill，强调光学对齐、精致材质、触觉状态、空间动效、完整状态设计、可访问性与性能渲染质量。

它提供可迁移的界面工艺方法，不复制任何专有平台的图标、声音、精确动效曲线、私有设计 Token、截图或系统素材。

## 为什么值得下载

- 首屏直接证明产品价值，而不是堆砌营销文案。
- 交互会暴露核心机制，方便理解和二次开发。
- 仓库可运行、可测试、可响应式适配，也方便安全改造。

![Apple UI Craft hero](assets/apple-ui-hero.svg)

## 能力范围

- 光学对齐、空间节奏和视觉重心
- 表面层级与有功能意义的材质
- Hover、Focus、Pressed、Selected、Disabled、Loading、Error、Recovery 等完整状态
- 可中断动效和空间连续性
- 字体层级、本地化和动态字号
- 触控、指针、键盘和辅助技术交互
- Reduced Motion、焦点可见、缩放与重排
- 渲染性能和视觉稳定性

## 安装

```bash
git clone <本仓库地址> ~/.agents/skills/premium-ui-craft
```

如需随项目分发，可放到 `.agents/skills/premium-ui-craft/`。

## 文档结构

| 文件 | 作用 |
|---|---|
| `SKILL.md` | 核心 UI 工艺原则与审查方法 |
| `reference/state-matrix.md` | 完整交互状态矩阵 |
| `reference/motion-language.md` | 动效语义和 Reduced Motion |
| `reference/visual-system.md` | 光学对齐、材质、字体和渲染 |
| `reference/review-scorecard.md` | 高级质量验收表 |
| `examples.md` | 应用模式和反模式 |
| `scripts/ui-craft-audit.mjs` | 轻量 UI 工艺审计 |
| `OPTIMIZATION_LOG.md` | 三次深度优化记录 |

![UI state matrix](assets/ui-state-matrix.svg)

![Motion language](assets/motion-lab.gif)

## 质量标准

这套 Skill 的目标是让 Agent 不只处理 Happy Path：状态、输入方式、视口、可访问模式和渲染边界都属于界面的一部分。

## 系统完整性

Skill 同样覆盖请求语义、权限 fail-closed、隐私边界、渐进增强、空间连续性和验收证据完整性。高级 UI 质量不仅体现在 Happy Path，也体现在失败、恢复和异步完成时是否可信。

## License

MIT。
