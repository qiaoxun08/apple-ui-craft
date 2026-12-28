# Apple UI Craft Skill

[![CI](https://github.com/qiaoxun08/apple-ui-craft-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/qiaoxun08/apple-ui-craft-skill/actions/workflows/ci.yml)
[![Agent Skill](https://img.shields.io/badge/Agent-Skill-7C3AED)](SKILL.md)
[![在线演示](https://img.shields.io/badge/Live-Demo-2F6BFF)](https://qiaoxun08.github.io/apple-ui-craft-skill/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> **看得见的精准，跑得起来的规则。**
>
> 一个设计工程 Skill：包含可执行 Token 合同、完整状态系统、原创动效模型，
> 以及能够证明最终效果的产品级 Showcase。

[![Apple UI Craft Skill Showcase](assets/readme/hero-desktop-zh.png)](https://qiaoxun08.github.io/apple-ui-craft-skill/)

## 1. 成品证明

首屏呈现的是完整产品界面，而不是开发者调试台。Showcase 使用虚构数据，
集中展示信息层级、材质、输入反馈、异常恢复和空间动效。

- **交互对比：** 三类真实任务模式支持 Before / Split / After 切换。
- **量化结果：** Before 触发 `25` 项违规，After 为 `0` 项。
- **完整状态：** 覆盖焦点、按压、禁用、加载、校验、错误、过期和恢复。
- **包容性：** 支持键盘、鼠标、触控、明暗主题、减少动态、对比度和强制颜色降级。

[![交互式前后对比](assets/readme/comparison-zh.png)](https://qiaoxun08.github.io/apple-ui-craft-skill/#proof)

## 2. 核心差异

多数设计指南止步于形容词。Apple UI Craft Skill 把这些要求绑定到精确数值和自动验证：

- `tokens/ui-craft.tokens.json` 定义间距、圆角、排版、材质、动效和弹簧参数。
- `scripts/ui-craft-audit.mjs` 检查焦点、悬停门控、减少动态、Token 绕过和不安全过渡。
- `showcase/src/motion/spring.ts` 基于标准阻尼谐振子独立实现确定性弹簧。
- `scripts/security-scan.mjs` 防止密钥和私有元数据进入公开仓库。

完整数值表与设计理由见 [`docs/token-contract.md`](docs/token-contract.md)。

## 3. Agent Skill 快速开始

安装到你正在使用的 Agent：

```bash
git clone https://github.com/qiaoxun08/apple-ui-craft-skill.git

# Claude Code
mkdir -p ~/.claude/skills
cp -R apple-ui-craft-skill ~/.claude/skills/apple-ui-craft-skill

# Cursor，放在项目内
mkdir -p .cursor/skills
cp -R apple-ui-craft-skill .cursor/skills/apple-ui-craft-skill

# Codex
mkdir -p ~/.codex/skills
cp -R apple-ui-craft-skill ~/.codex/skills/apple-ui-craft-skill
```

随后要求 Agent 使用 `apple-ui-craft-skill` 完成 UI 实现或审查。Skill 会要求它
消费 Token 合同，并以零错误审计作为交付门禁。

## 4. Showcase 快速开始

需要 Node.js 20+ 和 npm 10+。

```bash
npm install
npm run dev
```

打开 Vite 输出的本地地址。执行完整门禁：

```bash
npm run check
```

## 5. 状态与动效

设计质量最容易在默认状态之外暴露。Showcase 在保持布局、焦点和上下文稳定的同时，
让所有反馈形成统一语言。

[![完整状态矩阵](assets/readme/state-matrix-zh.png)](https://qiaoxun08.github.io/apple-ui-craft-skill/#contract)

Motion Lab 使用固定步长、与帧率无关的弹簧模型，支持连续打断重定向，
并提供明确的减少动态模式。

[![Motion Lab](assets/readme/motion-lab-zh.gif)](https://qiaoxun08.github.io/apple-ui-craft-skill/#motion-title)

## 6. 自证闭环

公开规则直接用于构建和审计证明项目：

1. 在 `tokens/` 中定义合同。
2. `showcase/` 直接使用生成的 CSS 与 TypeScript Token。
3. 正式门禁只排除 `comparator/before-fixtures/`。
4. 对这些故意违规的 Before Fixture 单独执行基线审计。
5. 公开展示实测 Before → After 结果。

Before Fixture 被独立隔离，因此正式 Showcase 路径始终保持零错误、零警告。

## 7. 可复现证据

```bash
npm run assets:capture
npm run assets:verify
```

脚本从生产构建生成截图和 GIF，记录尺寸与哈希，并校验当前 Token 合同哈希。
完整流程见 [`docs/reproducible-evidence.md`](docs/reproducible-evidence.md)。

## 8. 架构与边界

- `SKILL.md` 与 `reference/` 定义规范化的设计工程体系。
- `tokens/` 是所有可执行约束的唯一事实来源。
- `scripts/` 包含生成器、审计、安全扫描和证据工具。
- `showcase/` 是产品级效果证明工程。
- `docs/clean-room.md` 定义 MIT Clean-Room 和原创边界。

这是独立方法论，与 Apple 无隶属关系，也不复制任何专有设计系统、素材或源代码。

## 9. 许可证

MIT。详见 [`LICENSE`](LICENSE)、[`SECURITY.md`](SECURITY.md) 和
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)。
