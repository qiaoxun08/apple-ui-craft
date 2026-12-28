export type SpringConfig = {
  stiffness: number;
  damping: number;
  mass: number;
  fixedStep: number;
  maxSubsteps: number;
  positionThreshold: number;
  velocityThreshold: number;
};

export type SpringSnapshot = {
  position: number;
  velocity: number;
  settled: boolean;
};

export const springPresets = {
  micro: {
    stiffness: 420,
    damping: 30,
    mass: 1,
    fixedStep: 0.0083333333,
    maxSubsteps: 4,
    positionThreshold: 0.001,
    velocityThreshold: 0.01,
  },
  standard: {
    stiffness: 320,
    damping: 26,
    mass: 1,
    fixedStep: 0.0083333333,
    maxSubsteps: 4,
    positionThreshold: 0.001,
    velocityThreshold: 0.01,
  },
  emphasis: {
    stiffness: 220,
    damping: 18,
    mass: 1,
    fixedStep: 0.0083333333,
    maxSubsteps: 4,
    positionThreshold: 0.001,
    velocityThreshold: 0.01,
  },
} satisfies Record<string, SpringConfig>;

export type SpringPreset = keyof typeof springPresets;

function validateConfig(config: SpringConfig) {
  if (config.stiffness <= 0) throw new RangeError('Spring stiffness must be positive.');
  if (config.damping < 0) throw new RangeError('Spring damping cannot be negative.');
  if (config.mass <= 0) throw new RangeError('Spring mass must be positive.');
  if (config.fixedStep <= 0) throw new RangeError('Spring fixed step must be positive.');
  if (!Number.isInteger(config.maxSubsteps) || config.maxSubsteps < 1) {
    throw new RangeError('Spring maxSubsteps must be a positive integer.');
  }
}

export function createSpring(initialPosition: number, config: SpringConfig) {
  validateConfig(config);
  let position = initialPosition;
  let velocity = 0;
  let accumulator = 0;

  function isSettled(target: number) {
    return Math.abs(target - position) <= config.positionThreshold
      && Math.abs(velocity) <= config.velocityThreshold;
  }

  function settle(target: number) {
    position = target;
    velocity = 0;
    accumulator = 0;
  }

  function integrateStep(target: number) {
    const displacement = position - target;
    const acceleration = (
      -config.stiffness * displacement - config.damping * velocity
    ) / config.mass;
    velocity += acceleration * config.fixedStep;
    position += velocity * config.fixedStep;
  }

  return {
    advance(deltaSeconds: number, target: number) {
      if (!Number.isFinite(deltaSeconds) || deltaSeconds < 0) return this.snapshot(target);
      if (isSettled(target)) {
        settle(target);
        return this.snapshot(target);
      }

      accumulator = Math.min(
        accumulator + deltaSeconds,
        config.fixedStep * config.maxSubsteps,
      );
      let substeps = 0;
      while (accumulator >= config.fixedStep && substeps < config.maxSubsteps) {
        integrateStep(target);
        accumulator -= config.fixedStep;
        substeps += 1;
      }
      if (isSettled(target)) settle(target);
      return this.snapshot(target);
    },
    reset(nextPosition: number) {
      position = nextPosition;
      settle(nextPosition);
    },
    snapshot(target: number): SpringSnapshot {
      return {
        position,
        velocity,
        settled: isSettled(target),
      };
    },
  };
}

export type Spring = ReturnType<typeof createSpring>;
