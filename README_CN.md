[![Apple UI Craft Skill](assets/cover.png)](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=zh)

[**在线拖动分屏对比 ↗**](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=zh#proof) · [安装技能](#安装技能) · [运行检查](#运行检查) · [English](README.md)

**把界面规范交给编程助手，再用本地命令检查它写出的代码。** 从 44px 的点击区域到保存失败后的重试，设计变量、交互示例和检查规则都可以单独使用。

<p align="center">
  <a href="https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=zh"><img src="assets/controls-zh.gif" width="590" alt="拖动专注滑块，切换低电量开关和深色模式"></a>
</p>

## 先试这三个细节

| 打开演示 | 试一试 |
| --- | --- |
| [分屏对比](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=zh#proof) | 选择「协作」，切到「分屏」，拖动滑块。观察布局变化时，第一眼还能不能找到主要操作。 |
| [深色模式](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=zh&theme=dark#contract) | 按 Tab 经过按钮和输入框，检查焦点轮廓，再看日期填错、上传中断时，页面如何提示下一步。 |
| [慢放动效](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=zh&motion=slow#motion-title) | 选择「强调」，点「远」，在滑块到达前点「近」。再用[减少动态效果](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=zh&motion=reduced#motion-title)试一次。 |

## 安装技能

以 [Codex](https://developers.openai.com/codex/skills/) 为例，把完整仓库放进单独的技能目录，保留 [SKILL.md](SKILL.md)、设计变量和检查脚本的相对位置。

```bash
mkdir -p "$HOME/.agents/skills"
git clone --depth 1 https://github.com/qiaoxun08/apple-ui-craft-skill.git "$HOME/.agents/skills/apple-ui-craft-skill"
```

Claude Code 用户可把目标目录换成 `$HOME/.claude/skills/apple-ui-craft-skill`。Cursor 用户可在项目内使用 `.cursor/skills/apple-ui-craft-skill`。记得先创建对应的父目录。

**可以直接交给助手的第一条任务**

> 使用 apple-ui-craft-skill 检查设置页的保存流程。保留文案和接口。标明键盘焦点去向，提交中防止重复点击，保存失败时保留输入并提供重试。使用随附的设计变量，运行检查脚本，列出仍需在浏览器里确认的细节。

## 运行检查

按上面的 Codex 路径安装后，在带有 `src` 的项目根目录执行。检查脚本只需要 Node.js 20+。

```bash
node "$HOME/.agents/skills/apple-ui-craft-skill/scripts/ui-craft-audit.mjs" ./src
```

[命令行工具](reference/audit-cli.md)会标出移除焦点轮廓、未限制悬停效果、直接写死颜色、动效缺少降级等问题。发现错误时返回非零退出码。加上 `--format json` 可用于 CI，分享报告前请检查本机路径。

**复现仓库里的对比结果**，在另一个工作目录用 npm 10+ 执行以下命令。

```bash
git clone https://github.com/qiaoxun08/apple-ui-craft-skill.git
cd apple-ui-craft-skill
npm run audit:compare
```

| 检查对象 | 错误 | 警告 |
| --- | ---: | ---: |
| [特意保留问题的对照样例](showcase/src/comparator/before-fixtures) | 24 | 1 |
| [排除对照样例后的展示项目](showcase/src) | 0 | 0 |

[查看结果文件](showcase/src/generated/audit-summary.json) · [查看统计脚本](scripts/audit-showcase.mjs)

这组数字只描述仓库内的两个检查范围。交付自己的页面前，还需要在浏览器里验证键盘导航、缩放、对比度和失败恢复。

<details>
<summary>展开查看分屏、控件状态与移动端预览</summary>

[![动效实验室展示弹簧在不同目标之间移动](assets/readme/motion-lab-zh.gif)](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=zh&motion=slow#motion-title)

[![同一工作台的分屏对比](assets/readme/comparison-zh.png)](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=zh#proof)

[![按钮状态、表单校验与错误恢复](assets/readme/state-matrix-zh.png)](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=zh#contract)

[桌面首屏](assets/readme/hero-desktop-zh.png) · [查看手机首屏](assets/readme/mobile-hero-zh.png)

</details>

## 单独使用设计变量

先加载[生成的 CSS](tokens/generated/ui-craft.css)。这个保存按钮的最小高度为 44px，左右内边距各 16px，圆角为 10px，键盘聚焦时显示轮廓。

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

要调整这些尺寸，修改[变量源文件](tokens/ui-craft.tokens.json)，再运行 `npm run tokens:build`。也可以直接阅读[设计规则](docs/token-contract.md)、[交互状态清单](reference/state-matrix.md)和[弹簧实现](showcase/src/motion/spring.ts)。

## 在本地运行展示项目

在仓库根目录依次运行 `npm ci` 和 `npm run dev`，打开 Vite 打印的地址。`npm run check` 会执行测试、审计和生产构建。`npm run assets:verify` 可核对[截图与动图清单](docs/reproducible-evidence.md)。

如果规则漏掉了你遇到的界面问题，欢迎带上脱敏的最小示例[提交 Issue](https://github.com/qiaoxun08/apple-ui-craft-skill/issues)。如果这套检查帮你发现了问题，也欢迎点个 Star。

本项目独立开发，与 Apple 无隶属关系。[设计来源](docs/clean-room.md) · [第三方声明](THIRD_PARTY_NOTICES.md)

[架构](ARCHITECTURE.md) · [贡献指南](CONTRIBUTING.md) · [安全反馈](SECURITY.md) · [更新记录](CHANGELOG.md) · [MIT](LICENSE)

[![CI](https://github.com/qiaoxun08/apple-ui-craft-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/qiaoxun08/apple-ui-craft-skill/actions/workflows/ci.yml) [![MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
