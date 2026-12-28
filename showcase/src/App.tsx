import { useEffect, useState } from 'react';
import auditSummary from './generated/audit-summary.json';
import { Comparator } from './comparator/Comparator';
import { FloatingControls } from './components/FloatingControls';
import { MotionLab } from './components/MotionLab';
import { ProductHero } from './components/ProductHero';
import { StateMatrix } from './components/StateMatrix';
import type { InspectMode, MotionMode, ThemeMode } from './types';

function initialMode<T extends string>(key: string, allowed: T[], fallback: T): T {
  const value = new URLSearchParams(window.location.search).get(key) as T | null;
  return value && allowed.includes(value) ? value : fallback;
}

function syncQuery(values: Record<string, string>) {
  const url = new URL(window.location.href);
  Object.entries(values).forEach(([key, value]) => url.searchParams.set(key, value));
  window.history.replaceState({}, '', url);
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => initialMode('theme', ['light', 'dark'], 'light'));
  const [motion, setMotion] = useState<MotionMode>(() => initialMode('motion', ['full', 'slow', 'reduced'], 'full'));
  const [inspect, setInspect] = useState<InspectMode>(() => initialMode('inspect', ['off', 'grid', 'tokens'], 'off'));
  const [controlsOpen, setControlsOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.uiCraftTheme = theme;
    document.documentElement.dataset.uiCraftMotion = motion;
    document.documentElement.dataset.uiCraftInspect = inspect;
    syncQuery({ theme, motion, inspect });
  }, [inspect, motion, theme]);

  return (
    <div className="showcase-page">
      <a className="skip-link" href="#proof">Skip to the proof</a>
      <header className="site-header">
        <a className="site-brand" href="#top" aria-label="Apple UI Craft home">
          <span className="site-brand-mark" aria-hidden="true" />
          <strong>Apple UI Craft</strong>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#proof">Proof</a>
          <a href="#contract">States</a>
          <a href="#motion-title">Motion</a>
        </nav>
        <a className="header-link" href="https://github.com/qiaoxun08/apple-ui-craft">GitHub</a>
      </header>

      <main id="top">
        <ProductHero />
        <Comparator />
        <StateMatrix />
        <MotionLab motion={motion} />

        <section className="closing-section section-shell">
          <p className="eyebrow">Rules, proof, automation</p>
          <h2>Design quality becomes a system<br />when every decision leaves evidence.</h2>
          <div className="closing-proof">
            <article><span>01</span><strong>Token contract</strong><p>Exact spatial, material, state, and motion values.</p></article>
            <article><span>02</span><strong>Product proof</strong><p>Real interaction quality under complete states.</p></article>
            <article><span>03</span><strong>Executable audit</strong><p>Before-and-after violations measured by the shipped CLI.</p></article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div><strong>Apple UI Craft</strong><span>Independent design engineering.</span></div>
        <p>{auditSummary.headline}</p>
        <a href="https://github.com/qiaoxun08/apple-ui-craft">MIT License</a>
      </footer>

      <FloatingControls
        theme={theme}
        motion={motion}
        inspect={inspect}
        open={controlsOpen}
        onOpenChange={setControlsOpen}
        onThemeChange={setTheme}
        onMotionChange={setMotion}
        onInspectChange={setInspect}
      />
    </div>
  );
}
