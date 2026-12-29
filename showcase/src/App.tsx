import { useEffect, useMemo, useState } from 'react';
import auditSummary from './generated/audit-summary.json';
import { Comparator } from './comparator/Comparator';
import { FloatingControls } from './components/FloatingControls';
import { MaterialLab } from './components/MaterialLab';
import { MotionLab } from './components/MotionLab';
import { ProductHero } from './components/ProductHero';
import { StateMatrix } from './components/StateMatrix';
import { I18nProvider, useI18n, type Language } from './i18n/I18nProvider';
import type { AmbientMode, InspectMode, MotionMode, ThemeMode } from './types';

function initialMode<T extends string>(key: string, allowed: T[], fallback: T): T {
  const value = new URLSearchParams(window.location.search).get(key) as T | null;
  return value && allowed.includes(value) ? value : fallback;
}

function initialLanguage(): Language {
  return initialMode('lang', ['en', 'zh'], navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en');
}

function syncQuery(values: Record<string, string>) {
  const url = new URL(window.location.href);
  Object.entries(values).forEach(([key, value]) => url.searchParams.set(key, value));
  window.history.replaceState({}, '', url);
}

function AppShell({
  language,
  onLanguageChange,
}: {
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  const { t } = useI18n();
  const [theme, setTheme] = useState<ThemeMode>(() => initialMode('theme', ['light', 'dark'], 'light'));
  const [ambient, setAmbient] = useState<AmbientMode>(() => initialMode('ambient', ['dawn', 'aurora', 'graphite'], 'dawn'));
  const [motion, setMotion] = useState<MotionMode>(() => initialMode('motion', ['full', 'slow', 'reduced'], 'full'));
  const [inspect, setInspect] = useState<InspectMode>(() => initialMode('inspect', ['off', 'grid', 'tokens'], 'off'));
  const [controlsOpen, setControlsOpen] = useState(false);
  const captureMode = new URLSearchParams(window.location.search).get('capture') === '1';
  const [homeNav] = useState(() => {
    const isLocalBundle =
      (location.hostname === '127.0.0.1' || location.hostname === 'localhost') &&
      location.port === '4191';
    const homeBase = isLocalBundle ? 'http://127.0.0.1:3010' : 'https://xunqiao.xyz';
    const params = new URLSearchParams(location.search);
    const fromParam = params.get('from');
    return {
      homeHref: `${homeBase}${fromParam === 'projects' ? '/projects' : '/'}`,
      cameFromXunqiao: params.get('back') === '1' && (fromParam === 'home' || fromParam === 'projects'),
      entryHistoryLength: window.history.length,
    };
  });

  // A shared URL should return to the directory, even in an existing tab.
  useEffect(() => {
    const url = new URL(location.href);
    if (!url.searchParams.has('back')) return;
    url.searchParams.delete('back');
    window.history.replaceState(window.history.state, '', url);
  }, []);

  function handleHomeClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (homeNav.cameFromXunqiao && window.history.length === homeNav.entryHistoryLength && window.history.length > 1) {
      event.preventDefault();
      window.history.back();
    }
  }

  // Fragment navigation can happen before React mounts the requested section.
  useEffect(() => {
    const id = location.hash.slice(1);
    if (!id) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.documentTitle;
    document.querySelector('meta[name=\"description\"]')?.setAttribute('content', t.heroSummary);
    document.documentElement.dataset.uiCraftTheme = theme;
    document.documentElement.dataset.uiCraftAmbient = ambient;
    document.documentElement.dataset.uiCraftMotion = motion;
    document.documentElement.dataset.uiCraftInspect = inspect;
    document.documentElement.dataset.uiCraftCapture = captureMode ? 'true' : 'false';
    syncQuery({ lang: language, theme, ambient, motion, inspect });
  }, [ambient, captureMode, inspect, language, motion, t.documentTitle, t.heroSummary, theme]);

  return (
    <div className="showcase-page">
      <a className="skip-link" href="#proof">{t.navProof}</a>
      <header className="site-header">
        <a className="site-brand" href="#top" aria-label={t.footerBrand}>
          <span className="site-brand-mark" aria-hidden="true" />
          <strong>{t.footerBrand}</strong>
        </a>
        <nav aria-label={t.footerBrand}>
          <a href="#proof">{t.navProof}</a>
          <a href="#materials">{t.navMaterials}</a>
          <a href="#contract">{t.navSettings}</a>
          <a href="#motion-title">{t.navMotion}</a>
        </nav>
        <div className="header-actions">
          <a className="header-home-link" href={homeNav.homeHref} onClick={handleHomeClick}>{t.homeLink}</a>
          <a className="header-link" href="https://github.com/qiaoxun08/apple-ui-craft-skill">{t.github}</a>
          <FloatingControls
            theme={theme}
            ambient={ambient}
            motion={motion}
            inspect={inspect}
            language={language}
            open={controlsOpen}
            onOpenChange={setControlsOpen}
            onThemeChange={setTheme}
            onAmbientChange={setAmbient}
            onMotionChange={setMotion}
            onInspectChange={setInspect}
            onLanguageChange={onLanguageChange}
          />
        </div>
      </header>

      <main id="top">
        <ProductHero />
        <Comparator motion={motion} capture={captureMode} />
        <MaterialLab />
        <StateMatrix />
        <MotionLab motion={motion} />
      </main>

      <footer className="site-footer">
        <div><strong>{t.footerBrand}</strong><span>{t.footerNote}</span></div>
        <p>{auditSummary.headline}</p>
        <div className="footer-links">
          <a href={homeNav.homeHref} onClick={handleHomeClick}>{t.homeLink}</a>
          <a href="https://github.com/qiaoxun08/apple-ui-craft-skill">{t.license}</a>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const provider = useMemo(() => ({ language }), [language]);
  return (
    <I18nProvider language={provider.language}>
      <AppShell language={language} onLanguageChange={setLanguage} />
    </I18nProvider>
  );
}
