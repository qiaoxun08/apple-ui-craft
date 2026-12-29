import { describe, expect, it } from 'vitest';
import { coverage, keyboardValue, scrollFraction } from '../showcase/src/comparator/revealProgress.ts';

describe('comparison scroll and manual control', () => {
  it('starts while entering, completes before release, and reverses on the same path', () => {
    const positions = [900, 380, 140, -110, -320, -360, -900];
    const sample = top => scrollFraction(top, 140, 500, 640);
    const values = positions.map(sample);
    expect(values.slice(0, 2)).toEqual([0, 0]);
    expect(values[2]).toBeGreaterThan(0);
    expect(values.slice(-3)).toEqual([1, 1, 1]);
    expect(values).toEqual([...values].sort((a, b) => a - b));
    expect(positions.reverse().map(sample)).toEqual(values.reverse());
  });

  it('uses the natural passage of a taller panel on short screens', () => {
    expect([200, -100, -400].map(top => scrollFraction(top, -100, 0, 600))).toEqual([0, 0.5, 1]);
  });

  it('continues from the handoff in both directions without snapping back', () => {
    const anchor = { scroll: 0.25, value: 0.8 };
    expect(coverage(0.25, null)).toBe(0.25);
    expect(coverage(0.25, anchor)).toBe(0.8);
    expect(coverage(0.125, anchor)).toBeCloseTo(0.4);
    expect(coverage(0.625, anchor)).toBeCloseTo(0.9);
    for (const delta of [-0.001, 0.001]) {
      expect(coverage(0.25 + delta, anchor)).toBeCloseTo(0.8);
    }
  });

  it('handles manual positions at either edge without division by zero', () => {
    for (const scroll of [0, 0.1, 0.75, 1]) {
      for (const value of [0, 0.5, 1]) {
        const anchor = { scroll, value };
        expect(coverage(scroll, anchor)).toBe(value);
        expect(coverage(0, anchor)).toBe(scroll === 0 ? value : 0);
        expect(coverage(1, anchor)).toBe(scroll === 1 ? value : 1);
      }
    }
  });

  it('steps by the announced percentages and leaves unrelated keys alone', () => {
    expect(keyboardValue('ArrowLeft', 0.504)).toBe(0.49);
    expect(keyboardValue('ArrowUp', 0.99)).toBe(1);
    expect(keyboardValue('PageUp', 0.96)).toBe(1);
    expect(keyboardValue('PageDown', 0.06)).toBe(0);
    expect(keyboardValue('End', 0.55)).toBe(1);
    expect(keyboardValue('Home', 0.45)).toBe(0);
    expect(keyboardValue('Tab', 0.42)).toBeNull();
  });
});
