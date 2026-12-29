import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';

type Slide = {
  id: number;
  x: number;
  y: number;
  origin: number;
  travel: number;
  onThumb: boolean;
  dragging: boolean;
};

export function TactileSlider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  const thumb = useRef<HTMLSpanElement>(null);
  const gesture = useRef<Slide | null>(null);
  const [pressed, setPressed] = useState(false);

  function begin(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || gesture.current || !thumb.current) return;
    const rail = event.currentTarget.getBoundingClientRect();
    const knob = thumb.current.getBoundingClientRect();
    // The thumb travels between the two insets, not across the full rail.
    const inset = parseFloat(getComputedStyle(thumb.current).left);
    const travel = rail.width - knob.width - 2 * inset;
    if (travel <= 0) return;
    const onThumb = event.clientX >= knob.left && event.clientX <= knob.right;
    gesture.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY, travel, onThumb,
      origin: onThumb ? event.clientX - travel * value / 100 : rail.left + inset + knob.width / 2,
      dragging: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setPressed(true);
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerId !== gesture.current?.id) return;
    gesture.current = null;
    setPressed(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function update(event: PointerEvent<HTMLDivElement>) {
    const slide = gesture.current;
    if (!slide || event.pointerId !== slide.id) return;
    if (!slide.dragging) {
      const dx = Math.abs(event.clientX - slide.x);
      const dy = Math.abs(event.clientY - slide.y);
      if (Math.max(dx, dy) < (event.pointerType === 'mouse' ? 2 : 6)) {
        if (event.type !== 'pointerup' || slide.onThumb) return;
      } else if (dy > dx) {
        finish(event);
        return;
      }
      slide.dragging = true;
    }
    const percent = (event.clientX - slide.origin) * 100 / slide.travel;
    onChange(Math.round(Math.max(0, Math.min(100, percent))));
  }

  return (
    <div className="tactile-control">
      <div className="tactile-control-label">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div
        className="tactile-slider"
        role="slider"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        tabIndex={0}
        data-pressed={pressed || undefined}
        style={{ '--tactile-progress': `${value}%`, '--tactile-ratio': value / 100 } as CSSProperties}
        onPointerDown={begin}
        onPointerMove={update}
        onPointerUp={event => {
          update(event);
          finish(event);
        }}
        onPointerCancel={finish}
        onLostPointerCapture={finish}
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
        <span ref={thumb} className="tactile-slider-thumb" aria-hidden="true" />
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
      onPointerDown={event => {
        if (event.button === 0 && event.isPrimary) setPressed(true);
      }}
      onPointerLeave={() => setPressed(false)}
      onLostPointerCapture={() => setPressed(false)}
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
