import type { InspectMode, MotionMode, ThemeMode } from '../types';

type FloatingControlsProps = {
  theme: ThemeMode;
  motion: MotionMode;
  inspect: InspectMode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onThemeChange: (theme: ThemeMode) => void;
  onMotionChange: (motion: MotionMode) => void;
  onInspectChange: (inspect: InspectMode) => void;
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
    <div className="inspector-choice" aria-label={label}>
      <span className="inspector-label">{label}</span>
      <div className="segmented-control">
        {options.map(option => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function FloatingControls({
  theme,
  motion,
  inspect,
  open,
  onOpenChange,
  onThemeChange,
  onMotionChange,
  onInspectChange,
}: FloatingControlsProps) {
  return (
    <aside className="floating-inspector" data-open={open || undefined}>
      <button
        type="button"
        className="inspector-toggle"
        aria-expanded={open}
        onClick={() => onOpenChange(!open)}
      >
        Controls
      </button>
      <div className="inspector-pill">
        <Choice
          label="Theme"
          value={theme}
          options={[
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
          ]}
          onChange={onThemeChange}
        />
        <Choice
          label="Motion"
          value={motion}
          options={[
            { value: 'full', label: '1x' },
            { value: 'slow', label: '0.25x' },
            { value: 'reduced', label: 'Reduced' },
          ]}
          onChange={onMotionChange}
        />
        <Choice
          label="Inspect"
          value={inspect}
          options={[
            { value: 'off', label: 'Off' },
            { value: 'grid', label: 'Grid' },
            { value: 'tokens', label: 'Tokens' },
          ]}
          onChange={onInspectChange}
        />
      </div>
    </aside>
  );
}
