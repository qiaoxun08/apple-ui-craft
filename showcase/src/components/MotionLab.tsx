import { useState } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import { springPresets, type SpringPreset } from '../motion/spring';
import { useSpringValue } from '../motion/useSpringValue';
import type { MotionMode } from '../types';

export function MotionLab({ motion }: { motion: MotionMode }) {
  const { t } = useI18n();
  const [preset, setPreset] = useState<SpringPreset>('standard');
  const [targetIndex, setTargetIndex] = useState(1);
  const config = springPresets[preset];
  const position = useSpringValue(
    targetIndex * 42,
    config,
    motion === 'reduced',
    motion === 'slow' ? 0.25 : 1,
  );
  const presetLabels: Array<{ value: SpringPreset; label: string; use: string }> = [
    { value: 'micro', label: t.micro, use: t.pressedFeedback },
    { value: 'standard', label: t.standard, use: t.navigationContinuity },
    { value: 'emphasis', label: t.emphasis, use: t.meaningfulTransitions },
  ];
  const targetLabels = [t.near, t.center, t.far];

  return (
    <section className="section-shell motion-section" aria-labelledby="motion-title">
      <div className="motion-copy">
        <p className="eyebrow">{t.motionLabEyebrow}</p>
        <h2 id="motion-title">{t.motionLabTitle}</h2>
        <p>{t.motionLabSummary}</p>
        <div className="preset-list" aria-label={t.springPresets}>
          {presetLabels.map(item => (
            <button key={item.value} type="button" aria-pressed={preset === item.value} onClick={() => setPreset(item.value)}>
              <strong>{item.label}</strong><small>{item.use}</small>
            </button>
          ))}
        </div>
        <dl className="spring-values">
          <div><dt>{t.stiffness}</dt><dd>{config.stiffness}</dd></div>
          <div><dt>{t.damping}</dt><dd>{config.damping}</dd></div>
          <div><dt>{t.mass}</dt><dd>{config.mass}</dd></div>
          <div><dt>{t.mode}</dt><dd>{motion === 'reduced' ? t.reducedMotion : motion === 'slow' ? '0.25x' : '1x'}</dd></div>
        </dl>
      </div>

      <div className="spring-stage material material-main" data-token-demo="spring material">
        <div className="spring-stage-heading">
          <span>{t.interruptibleTarget}</span><strong>{targetLabels[targetIndex]}</strong>
        </div>
        <div className="spring-rail">
          <span className="spring-target target-left" />
          <span className="spring-target target-center" />
          <span className="spring-target target-right" />
          <span className="spring-puck" style={{ transform: `translateX(calc((100cqi - var(--uc-space-10)) * ${position / 100}))` }} />
        </div>
        <div className="spring-actions">
          {targetLabels.map((label, index) => (
            <button key={label} type="button" aria-pressed={targetIndex === index} onClick={() => setTargetIndex(index)}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
