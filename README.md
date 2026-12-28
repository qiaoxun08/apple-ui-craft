# Apple UI Craft Skill

[![CI](https://github.com/qiaoxun08/apple-ui-craft-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/qiaoxun08/apple-ui-craft-skill/actions/workflows/ci.yml)
[![Agent Skill](https://img.shields.io/badge/Agent-Skill-7C3AED)](SKILL.md)
[![Live Demo](https://img.shields.io/badge/Live-Demo-2F6BFF)](https://qiaoxun08.github.io/apple-ui-craft-skill/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> **Precision you can see. Rules you can run.**
>
> A design-engineering Skill with an executable Token contract, complete state
> system, original motion model, and a product-grade Showcase that proves the
> result.

[![Apple UI Craft Skill Showcase](assets/readme/hero-desktop-en.png)](https://qiaoxun08.github.io/apple-ui-craft-skill/)

## 1. Product Proof

The first screen is a finished interface, not a developer console. The
Showcase demonstrates hierarchy, materials, input feedback, state recovery, and
motion through a fictional workspace built entirely from synthetic content.

- **Interactive comparison:** Before / Split / After across three real task patterns.
- **Measured result:** Before `25` violations → After `0` violations.
- **Complete states:** focus, pressed, disabled, loading, validation, error, stale, and recovery.
- **Inclusive behavior:** keyboard, pointer, touch, light/dark, reduced motion, contrast, and forced-color fallbacks.

[![Interactive Before and After](assets/readme/comparison-en.png)](https://qiaoxun08.github.io/apple-ui-craft-skill/#proof)

## 2. Why It Is Different

Most design guidance stops at adjectives. Apple UI Craft Skill binds those ideas to
exact values and verifies the implementation:

- `tokens/ui-craft.tokens.json` defines spacing, radii, typography, materials, motion, and spring parameters.
- `scripts/ui-craft-audit.mjs` checks focus, hover gating, reduced motion, token bypasses, and unsafe transitions.
- `showcase/src/motion/spring.ts` implements a deterministic damped oscillator from first principles.
- `scripts/security-scan.mjs` protects the public repository from secrets and private metadata.

The full value table and rationale live in
[`docs/token-contract.md`](docs/token-contract.md).

## 3. Agent Skill Quick Start

Install the Skill in the agent you already use:

```bash
git clone https://github.com/qiaoxun08/apple-ui-craft-skill.git

# Claude Code
mkdir -p ~/.claude/skills
cp -R apple-ui-craft-skill ~/.claude/skills/apple-ui-craft-skill

# Cursor, inside your project
mkdir -p .cursor/skills
cp -R apple-ui-craft-skill .cursor/skills/apple-ui-craft-skill

# Codex
mkdir -p ~/.codex/skills
cp -R apple-ui-craft-skill ~/.codex/skills/apple-ui-craft-skill
```

Then ask the agent to use `apple-ui-craft-skill` for a UI implementation or review.
The Skill directs the agent to consume the Token contract and finish with a
zero-error audit.

## 4. Showcase Quick Start

Requires Node.js 20+ and npm 10+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Run the complete gate with:

```bash
npm run check
```

## 5. States and Motion

Premium quality is most visible outside the default state. The Showcase keeps
feedback coherent while preserving layout, focus, and user context.

[![Complete state matrix](assets/readme/state-matrix-en.png)](https://qiaoxun08.github.io/apple-ui-craft-skill/#contract)

The Motion Lab uses a fixed-step, frame-rate-independent spring model with
interruptible retargeting and explicit reduced-motion behavior.

[![Motion Lab](assets/readme/motion-lab-en.gif)](https://qiaoxun08.github.io/apple-ui-craft-skill/#motion-title)

## 6. Dogfooding Loop

The public rules are used to build and audit the proof project:

1. Define the contract in `tokens/`.
2. Build `showcase/` directly from generated CSS and TypeScript tokens.
3. Exclude only `comparator/before-fixtures/` from the formal gate.
4. Audit those intentional Before fixtures separately.
5. Publish the measured Before → After result.

The Before fixtures are isolated so the formal Showcase path remains at zero
errors and warnings.

## 7. Reproducible Evidence

```bash
npm run assets:capture
npm run assets:verify
```

The scripts generate screenshots and a GIF from the production build, record
dimensions and hashes, and verify the current Token contract hash. The capture
protocol is documented in
[`docs/reproducible-evidence.md`](docs/reproducible-evidence.md).

## 8. Architecture and Boundaries

- `SKILL.md` and `reference/` define the normative design-engineering system.
- `tokens/` is the single source of truth for executable constraints.
- `scripts/` contains the generators, audit, security scan, and evidence tools.
- `showcase/` is the product-grade proof project.
- `docs/clean-room.md` defines the MIT clean-room and originality boundary.

This is an independent methodology. It is not affiliated with Apple and does
not reproduce proprietary design systems, assets, or source code.

## 9. License

MIT. See [`LICENSE`](LICENSE), [`SECURITY.md`](SECURITY.md), and
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
