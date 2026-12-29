import { useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import type { CompareMode, MotionMode } from '../types';
import { clamp, coverage, keyboardValue, scrollFraction, type Anchor } from './revealProgress';

type Props = {
  children: ReactNode;
  before: ReactNode;
  after: ReactNode;
  motion: MotionMode;
  capture: boolean;
};

type Gesture = {
  id: number;
  x: number;
  y: number;
  left: number;
  width: number;
  gripAnchor: Anchor | null;
  dragging: boolean;
};

const presets: Record<CompareMode, number> = { before: 0, split: 0.5, after: 1 };

export function Reveal({ children, before, after, motion, capture }: Props) {
  const { t } = useI18n();
  const [reduce, setReduce] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const manualOnly = reduce || motion === 'reduced' || capture;
  const runway = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const control = useRef<HTMLDivElement>(null);
  const grip = useRef<HTMLSpanElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const animation = useRef(0);
  const scroll = useRef(0);
  const anchor = useRef<Anchor | null>(null);
  const [value, setValue] = useState(0.5);

  useLayoutEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduce(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useLayoutEffect(() => {
    const track = runway.current!;
    const panel = pin.current!;
    let frame = 0;
    let start = 0;
    let distance = 0;
    let height = 0;

    let resized = true;
    let initialized = false;
    let visible = true;
    const slider = control.current!;
    function stopGesture() {
      const current = gesture.current;
      gesture.current = null;
      slider.removeAttribute('data-dragging');
      if (current && slider.hasPointerCapture(current.id)) slider.releasePointerCapture(current.id);
    }

    function readScroll() {
      frame = 0;
      const top = track.getBoundingClientRect().top;
      const progress = scrollFraction(top, start, distance, height);
      if (gesture.current?.dragging) return;
      const leftViewport = top > window.innerHeight || top + height + distance < 0;
      const reset = leftViewport && anchor.current !== null;
      if (reset) anchor.current = null;
      if (resized && anchor.current) anchor.current.scroll = progress;
      resized = false;
      if (initialized && !reset && progress === scroll.current) return;
      initialized = true;
      scroll.current = progress;
      cancelAnimationFrame(animation.current);
      setValue(coverage(progress, anchor.current));
    }

    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(readScroll);
    }

    function measure() {
      height = panel.offsetHeight;
      const canPin = height + 108 <= window.innerHeight;
      start = canPin ? Math.max(82, (window.innerHeight - height) / 2 + 12) : (window.innerHeight - height) / 2;
      track.toggleAttribute('data-pinned', canPin);
      panel.style.top = canPin ? start + 'px' : 'auto';
      distance = track.offsetHeight - height;
      resized = true;
      schedule();
    }

    const observer = new ResizeObserver(measure);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else if (!gesture.current) {
        anchor.current = null;
        initialized = false;
        cancelAnimationFrame(animation.current);
      }
    }, { rootMargin: '120px 0px' });
    window.addEventListener('blur', stopGesture);
    if (manualOnly) {
      track.removeAttribute('data-pinned');
      panel.style.top = 'auto';
      setValue(anchor.current?.value ?? 0.5);
    } else {
      visibility.observe(track);
      observer.observe(panel);
      window.addEventListener('resize', measure);
      window.addEventListener('scroll', schedule, { passive: true });
      measure();
    }
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(animation.current);
      observer.disconnect();
      visibility.disconnect();
      window.removeEventListener('blur', stopGesture);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', schedule);
      stopGesture();
    };
  }, [manualOnly]);

  function move(next: number) {
    anchor.current = { scroll: scroll.current, value: next };
    setValue(next);
  }

  function select(target: number) {
    cancelAnimationFrame(animation.current);
    if (manualOnly || target === value) return move(target);
    const start = performance.now();
    const duration = motion === 'slow' ? 960 : 240;
    function tick(now: number) {
      const progress = clamp((now - start) / duration);
      move(progress === 1 ? target : target + (value - target) * (1 - progress) ** 3);
      if (progress < 1) animation.current = requestAnimationFrame(tick);
    }
    animation.current = requestAnimationFrame(tick);
  }

  function begin(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || gesture.current) return;
    cancelAnimationFrame(animation.current);
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const handle = grip.current!.getBoundingClientRect();
    const onHandle = event.clientX >= handle.left && event.clientX <= handle.right &&
      event.clientY >= handle.top && event.clientY <= handle.bottom;
    gesture.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY, left, width,
      gripAnchor: onHandle ? { scroll: clamp((event.clientX - left) / width), value } : null,
      dragging: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const touch = gesture.current;
    if (touch?.id !== event.pointerId) return;
    if (!touch.dragging) {
      const dx = Math.abs(event.clientX - touch.x);
      const dy = Math.abs(event.clientY - touch.y);
      if (Math.max(dx, dy) < (event.pointerType === 'mouse' ? 2 : 6)) return;
      if (dy > dx) return release(event);
      touch.dragging = true;
      event.currentTarget.setAttribute('data-dragging', '');
    }
    // Keep the thumb under the finger even when it rests against an edge.
    move(coverage(clamp((event.clientX - touch.left) / touch.width), touch.gripAnchor));
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    if (gesture.current?.id !== event.pointerId) return;
    gesture.current = null;
    event.currentTarget.removeAttribute('data-dragging');
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  const percent = value * 100;
  const mode: CompareMode = value === 0 ? 'before' : value === 1 ? 'after' : 'split';

  return (
    <div className="comparison-runway" ref={runway}>
      <div className="comparison-pin" ref={pin}>
        <div className="comparator-toolbar">
          {children}
          <div className="compare-modes" role="group" aria-label={t.comparatorTitle}>
            {(['before', 'split', 'after'] as const).map(key => (
              <button key={key} type="button" aria-pressed={mode === key} onClick={() => select(presets[key])}>
                {t[key]}
              </button>
            ))}
          </div>
        </div>

        <div className="comparison-stage" data-mode={mode}>
          {/* The sample screens illustrate the same content. Only the divider is interactive. */}
          <div className="original-layer" inert>{before}</div>
          <div className="after-layer" inert style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}>{after}</div>
          <div ref={control} className="split-control" role="slider" tabIndex={0}
            aria-label={t.compareSplit} aria-describedby="compare-hint"
            aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(percent)}
            aria-valuetext={`${t.after} ${Math.round(percent)}%`}
            onPointerDown={begin} onPointerMove={drag} onPointerCancel={release} onLostPointerCapture={release}
            onPointerUp={event => {
              const touch = gesture.current;
              if (touch?.id !== event.pointerId) return;
              if (touch.dragging) drag(event);
              else if (!touch.gripAnchor) select(clamp((event.clientX - touch.left) / touch.width));
              release(event);
            }}
            onKeyDown={event => {
              const next = keyboardValue(event.key, value);
              if (next === null) return;
              event.preventDefault();
              cancelAnimationFrame(animation.current);
              move(next);
            }}
          >
            <span aria-hidden="true" className="split-line" style={{ transform: `translateX(${percent}%)` }} />
            <span aria-hidden="true" className="split-knob" ref={grip}
              style={{ translate: `clamp(var(--uc-space-3), calc(${percent}cqw - 50%), calc(100cqw - 100% - var(--uc-space-3)))` }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5" />
              </svg>
            </span>
          </div>
        </div>
        <div className="comparison-caption">
          <span>{t.after}</span>
          <span id="compare-hint">{manualOnly ? t.comparatorManual : t.comparatorSummary}</span>
          <span>{t.before}</span>
        </div>
      </div>
    </div>
  );
}
