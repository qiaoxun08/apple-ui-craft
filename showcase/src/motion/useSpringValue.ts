import { useEffect, useMemo, useRef, useState } from 'react';
import { createSpring, type SpringConfig } from './spring';

export function useSpringValue(
  target: number,
  config: SpringConfig,
  immediate = false,
  speedScale = 1,
) {
  const [value, setValue] = useState(target);
  const spring = useMemo(
    () => createSpring(target, config),
    [config.damping, config.fixedStep, config.mass, config.maxSubsteps, config.positionThreshold, config.stiffness, config.velocityThreshold],
  );
  const targetRef = useRef(target);
  targetRef.current = target;

  useEffect(() => {
    if (immediate) {
      spring.reset(target);
      setValue(target);
      return;
    }

    let animationFrame = 0;
    let previousTime = performance.now();

    const animate = (time: number) => {
      const deltaSeconds = Math.min(((time - previousTime) / 1000) * speedScale, 0.05);
      previousTime = time;
      const snapshot = spring.advance(deltaSeconds, targetRef.current);
      setValue(snapshot.position);
      if (!snapshot.settled) animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [immediate, speedScale, spring, target]);

  return value;
}
