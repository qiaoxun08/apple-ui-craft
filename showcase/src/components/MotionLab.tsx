import { useState } from 'react';
import { springPresets, type SpringPreset } from '../motion/spring';
import { useSpringValue } from '../motion/useSpringValue';
import type { MotionMode } from '../types';

const presetLabels: Array<{ value: SpringPreset; label: string; use: string }> = [
  { value: 'micro', label: 'Micro', use: 'Pressed feedback' },
  { value: 'standard', label: 'Standard', use: 'Navigation continuity' },
  { value: 'emphasis', label: 'Emphasis', use: 'Meaningful transitions' },
];

export function MotionLab({ motion }: { motion: MotionMode }) {
  const [preset, setPreset] = useState<SpringPreset>('standard');
  const [targetIndex, setTargetIndex] = useState(1);
  const config = springPresets[preset];
  const position = useSpringValue(
    targetIndex * 42,
    config,
    motion === 'reduced',
    motion === 'slow' ? 0.25 : 1,
  );

  return (
    <section className="section-shell motion-section" aria-labelledby="motion-title">
      <div className="motion-copy">
        <p className="eyebrow">Original spring model</p>
        <h2 id="motion-title">Weight without noise.</h2>
        <p>
          A deterministic damped oscillator gives direct manipulation a clear
          physical response while staying interruptible and frame-rate independent.
        </p>
        <div className="preset-list" aria-label="Spring presets">
          {presetLabels.map(item => (
            <button
              key={item.value}
              type="button"
              aria-pressed={preset === item.value}
              onClick={() => setPreset(item.value)}
            >
              <strong>{item.label}</strong><small>{item.use}</small>
            </button>
          ))}
        </div>
        <dl className="spring-values">
          <div><dt>Stiffness</dt><dd>{config.stiffness}</dd></div>
          <div><dt>Damping</dt><dd>{config.damping}</dd></div>
          <div><dt>Mass</dt><dd>{config.mass}</dd></div>
          <div><dt>Mode</dt><dd>{motion === 'reduced' ? 'Reduced' : motion === 'slow' ? '0.25x' : '1x'}</dd></div>
        </dl>
      </div>

      <div className="spring-stage" data-token-demo="spring movement">
        <div className="spring-stage-heading">
          <span>Interruptible target</span><strong>{['Near', 'Center', 'Far'][targetIndex]}</strong>
        </div>
        <div className="spring-rail">
          <span className="spring-target target-left" />
          <span className="spring-target target-center" />
          <span className="spring-target target-right" />
          <span
            className="spring-puck"
            style={{ transform: `translateX(calc((100cqi - var(--uc-space-10)) * ${position / 100}))` }}
          />
        </div>
        <div className="spring-actions">
          {['Near', 'Center', 'Far'].map((label, index) => (
            <button key={label} type="button" aria-pressed={targetIndex === index} onClick={() => setTargetIndex(index)}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
