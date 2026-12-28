# Motion Language

Motion should explain continuity, weight, hierarchy, or state.

## Principles

- Preserve object identity between states.
- Use interruptible motion for direct manipulation.
- Keep movement proportional to the semantic change.
- Avoid animating layout properties when transform can achieve the result.
- Respect `prefers-reduced-motion`.
- Provide pause or reset for continuous motion.

## Questions before animating

1. What information does this movement communicate?
2. What happens when it is interrupted?
3. Does it remain understandable without motion?
4. Does it preserve focus and reading order?
5. Does it create layout shift or rendering cost?

## Reduced-motion behavior

Replace large movement with a short opacity change or immediate state change.
Do not remove feedback entirely; preserve a visible state transition.
