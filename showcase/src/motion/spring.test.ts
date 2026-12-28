import { describe, expect, it } from 'vitest';
import { createSpring, springPresets } from './spring';

function settle(spring: ReturnType<typeof createSpring>, target: number, frames = 240) {
  let snapshot = spring.snapshot(target);
  for (let frame = 0; frame < frames && !snapshot.settled; frame += 1) {
    snapshot = spring.advance(1 / 60, target);
  }
  return snapshot;
}

describe('damped spring', () => {
  it('settles at the requested target', () => {
    const spring = createSpring(0, springPresets.standard);
    const snapshot = settle(spring, 100);
    expect(snapshot.settled).toBe(true);
    expect(snapshot.position).toBeCloseTo(100, 6);
    expect(snapshot.velocity).toBe(0);
  });

  it('retargets from current position and velocity without restarting', () => {
    const spring = createSpring(0, springPresets.standard);
    spring.advance(0.12, 80);
    const beforeRetarget = spring.snapshot(80).position;
    spring.advance(1 / 60, 10);
    const afterRetarget = spring.snapshot(10).position;
    expect(afterRetarget).not.toBe(0);
    expect(Math.abs(afterRetarget - beforeRetarget)).toBeLessThan(10);
  });

  it('is deterministic for identical frame sequences', () => {
    const first = createSpring(0, springPresets.micro);
    const second = createSpring(0, springPresets.micro);
    for (let frame = 0; frame < 36; frame += 1) {
      first.advance(1 / 60, 42);
      second.advance(1 / 60, 42);
    }
    expect(first.snapshot(42)).toEqual(second.snapshot(42));
  });

  it('ignores invalid and zero-length frame deltas safely', () => {
    const spring = createSpring(12, springPresets.emphasis);
    expect(spring.advance(0, 80).position).toBe(12);
    expect(spring.advance(-1, 80).position).toBe(12);
    expect(spring.advance(Number.NaN, 80).position).toBe(12);
  });
});
