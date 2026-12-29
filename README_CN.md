[![Apple UI Craft Skill](assets/cover.png)](https://demo.xunqiao.xyz/apple-ui-craft-skill/?lang=zh)

[在线演示](https://demo.xunqiao.xyz/apple-ui-craft-skill/?lang=zh#proof)（[海外 / GitHub Pages 备用](https://qiaoxun08.github.io/apple-ui-craft-skill/?lang=zh#proof)）· [更多项目](https://xunqiao.xyz/projects) · [安装技能](#安装技能) · [查看审查报告](docs/sample-audit.md) · [运行检查](#运行检查) · [English](README.md)

按 Tab 时焦点消失了，触屏还在触发悬停效果？把 [Apple 风格 UI 规范](SKILL.md)交给编程助手，或单独用 [CSS 变量](tokens/generated/ui-craft.css)和[检查脚本](scripts/ui-craft-audit.mjs)找出问题。只装 Node.js 就能生成一份带行号的 Markdown 报告。

<p align="center">
  <a href="https://demo.xunqiao.xyz/apple-ui-craft-skill/?lang=zh"><img src="assets/controls-zh.gif" width="590" alt="拖动专注滑块，切换低电量开关和深色模式"></a>
</p>

图里的[控制面板](https://demo.xunqiao.xyz/apple-ui-craft-skill/?lang=zh)可以用键盘操作。按 Tab 选中滑块，方向键微调，Home 和 End 分别移到两端。

- 在[交互式对比](https://demo.xunqiao.xyz/apple-ui-craft-skill/?lang=zh#proof)里上下滚动，观察优化版逐步覆盖原版。也可以点按画面、拖动分界线，或用方向键微调。开启“减少动态效果”后保留手动操作。
- [深色模式](https://demo.xunqiao.xyz/apple-ui-craft-skill/?lang=zh&theme=dark#contract)里有键盘焦点和表单报错的例子。
- [动效实验室](https://demo.xunqiao.xyz/apple-ui-craft-skill/?lang=zh&motion=slow#motion-title)里点「远」，滑块还没停就点「近」。也可以打开[减少动态效果](https://demo.xunqiao.xyz/apple-ui-craft-skill/?lang=zh&motion=reduced#motion-title)再试一次。

## 安装技能

以 [Codex](https://developers.openai.com/codex/skills/) 为例，把完整仓库放进单独的技能目录，保留 [SKILL.md](SKILL.md)、设计变量和检查脚本的相对位置。

```bash
mkdir -p "$HOME/.agents/skills"
git clone --depth 1 https://github.com/qiaoxun08/apple-ui-craft-skill.git "$HOME/.agents/skills/apple-ui-craft-skill"
```

Claude Code 用户可把目标目录换成 `$HOME/.claude/skills/apple-ui-craft-skill`。Cursor 用户可在项目内使用 `.cursor/skills/apple-ui-craft-skill`。记得先创建对应的父目录。

示例指令

> 用 apple-ui-craft-skill 看一下设置页。保存时别让按钮重复提交，请求失败后保留我填的内容。文案和接口不用改。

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
node scripts/ui-craft-audit.mjs showcase/src/comparator/before-fixtures/before-command.css \
  --format markdown --report reports/review.md --fail-on never
```

打开 `reports/review.md`，对照[示例报告](docs/sample-audit.md)。第 15 行的 `outline: none` 移除了键盘焦点，先用 Tab 验证，再决定怎么修复。接入 CI 时去掉 `--fail-on never`，或使用 `--fail-on warn` 同时拦截警告和错误。

| 检查对象 | 错误 | 警告 |
| --- | ---: | ---: |
| [特意保留问题的对照样例](showcase/src/comparator/before-fixtures) | 24 | 1 |
| [排除对照样例后的展示项目](showcase/src) | 0 | 0 |

[查看结果文件](showcase/src/generated/audit-summary.json) · [查看统计脚本](scripts/audit-showcase.mjs)

这组数字只描述仓库内的两个检查范围。交付自己的页面前，还需要在浏览器里验证键盘导航、缩放、对比度和失败恢复。

<details>
<summary>展开查看分屏、控件状态与移动端预览</summary>

[![动效实验室展示弹簧在不同目标之间移动](assets/readme/motion-lab-zh.gif)](https://demo.xunqiao.xyz/apple-ui-craft-skill/?lang=zh&motion=slow#motion-title)

[![同一工作台的分屏对比](assets/readme/comparison-zh.png)](https://demo.xunqiao.xyz/apple-ui-craft-skill/?lang=zh#proof)

[![按钮状态、表单校验与错误恢复](assets/readme/state-matrix-zh.png)](https://demo.xunqiao.xyz/apple-ui-craft-skill/?lang=zh#contract)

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

如果脚本误报或漏报，可以附上脱敏后的代码片段[提个 Issue](https://github.com/qiaoxun08/apple-ui-craft-skill/issues)。

本项目独立开发，与 Apple 无隶属关系。[设计来源](docs/clean-room.md) · [第三方声明](THIRD_PARTY_NOTICES.md)

[架构](ARCHITECTURE.md) · [贡献指南](CONTRIBUTING.md) · [安全反馈](SECURITY.md) · [更新记录](CHANGELOG.md) · [MIT](LICENSE)

[![CI](https://github.com/qiaoxun08/apple-ui-craft-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/qiaoxun08/apple-ui-craft-skill/actions/workflows/ci.yml) [![MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
