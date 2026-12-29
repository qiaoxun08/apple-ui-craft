import { useEffect, useRef } from 'react';
import { useI18n, type Language } from '../i18n/I18nProvider';
import type { AmbientMode, InspectMode, MotionMode, ThemeMode } from '../types';

type FloatingControlsProps = {
  theme: ThemeMode;
  ambient: AmbientMode;
  motion: MotionMode;
  inspect: InspectMode;
  language: Language;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onThemeChange: (theme: ThemeMode) => void;
  onAmbientChange: (ambient: AmbientMode) => void;
  onMotionChange: (motion: MotionMode) => void;
  onInspectChange: (inspect: InspectMode) => void;
  onLanguageChange: (language: Language) => void;
};

function Choice<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (value: T) => void;
}) {
  return (
    <div className="inspector-choice" role="group" aria-label={label}>
      <span className="inspector-label">{label}</span>
      <div className="segmented-control">
        {options.map(option => (
          <button key={option.value} type="button" aria-pressed={value === option.value} onClick={() => onChange(option.value)}>
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function FloatingControls(props: FloatingControlsProps) {
  const { t } = useI18n();
  const panel = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const { open, onOpenChange } = props;

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!panel.current?.contains(event.target as Node)) onOpenChange(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      onOpenChange(false);
      toggle.current?.focus();
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [open, onOpenChange]);

  return (
    <aside className="floating-inspector" ref={panel} data-open={open || undefined}>
      <button type="button" className="inspector-toggle" ref={toggle} aria-expanded={open}
        aria-controls="showcase-controls" onClick={() => onOpenChange(!open)}>
        {t.controlsButton}
      </button>
      <div className="inspector-pill" id="showcase-controls">
        <Choice
          label={t.languageControl}
          value={props.language}
          options={[{ value: 'zh', label: '中文' }, { value: 'en', label: 'EN' }]}
          onChange={props.onLanguageChange}
        />
        <Choice
          label={t.theme}
          value={props.theme}
          options={[{ value: 'light', label: t.light }, { value: 'dark', label: t.dark }]}
          onChange={props.onThemeChange}
        />
        <Choice
          label={t.ambientLabel}
          value={props.ambient}
          options={[
            { value: 'dawn', label: t.dawn },
            { value: 'aurora', label: t.aurora },
            { value: 'graphite', label: t.graphite },
          ]}
          onChange={props.onAmbientChange}
        />
        <Choice
          label={t.motionControl}
          value={props.motion}
          options={[
            { value: 'full', label: '1x' },
            { value: 'slow', label: '0.25x' },
            { value: 'reduced', label: t.reducedMotion },
          ]}
          onChange={props.onMotionChange}
        />
        <Choice
          label={t.inspect}
          value={props.inspect}
          options={[
            { value: 'off', label: t.off },
            { value: 'grid', label: t.grid },
            { value: 'tokens', label: t.tokens },
          ]}
          onChange={props.onInspectChange}
        />
      </div>
    </aside>
  );
}
