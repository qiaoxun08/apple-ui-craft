import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';

export function TactileSlider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [pressed, setPressed] = useState(false);

  const updateFromPointer = (event: PointerEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail) return;
    const bounds = rail.getBoundingClientRect();
    const next = Math.round(Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)) * 100);
    onChange(next);
  };

  return (
    <div className="tactile-control">
      <div className="tactile-control-label">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div
        ref={railRef}
        className="tactile-slider"
        role="slider"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        tabIndex={0}
        data-pressed={pressed || undefined}
        style={{ '--tactile-progress': `${value}%`, '--tactile-ratio': value / 100 } as CSSProperties}
        onPointerDown={event => {
          if (event.button !== 0 || !event.isPrimary) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          setPressed(true);
          updateFromPointer(event);
        }}
        onPointerMove={event => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) updateFromPointer(event);
        }}
        onPointerUp={event => {
          event.currentTarget.releasePointerCapture(event.pointerId);
          setPressed(false);
        }}
        onPointerCancel={() => setPressed(false)}
        onKeyDown={event => {
          const nextByKey: Record<string, number> = {
            ArrowLeft: value - 5,
            ArrowDown: value - 5,
            ArrowRight: value + 5,
            ArrowUp: value + 5,
            PageDown: value - 10,
            PageUp: value + 10,
            Home: 0,
            End: 100,
          };
          if (Object.hasOwn(nextByKey, event.key)) {
            event.preventDefault();
            onChange(Math.max(0, Math.min(100, nextByKey[event.key])));
          }
        }}
      >
        <span className="tactile-slider-fill" aria-hidden="true" />
        <span className="tactile-slider-thumb" aria-hidden="true" />
      </div>
    </div>
  );
}

export function TactileToggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      type="button"
      className="tactile-toggle"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      data-checked={checked || undefined}
      data-pressed={pressed || undefined}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onClick={() => onChange(!checked)}
    >
      <span className="tactile-toggle-label">{label}</span>
      <span className="tactile-toggle-track" aria-hidden="true">
        <span className="tactile-toggle-lens" />
      </span>
    </button>
  );
}
