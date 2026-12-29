export type Anchor = { scroll: number; value: number };

export const clamp = (n: number) => Math.max(0, Math.min(n, 1));

// Split the remaining scroll distance at the last manual adjustment. In either
// direction the first pixel starts at the user's value, not the old scroll curve.
export function coverage(scroll: number, anchor: Anchor | null) {
  if (!anchor) return scroll;
  if (scroll === anchor.scroll) return anchor.value;
  if (scroll < anchor.scroll) return anchor.value * scroll / anchor.scroll;
  return anchor.value + (1 - anchor.value) * (scroll - anchor.scroll) / (1 - anchor.scroll);
}

export function scrollFraction(top: number, pinTop: number, travel: number, height: number) {
  // On low landscape screens let the whole example flow past the viewport.
  if (travel <= 0) return clamp((pinTop - top) / height + 0.5);
  const approach = Math.min(240, travel * 0.45);
  return clamp((pinTop + approach - top) / (travel * 0.92 + approach));
}

export function keyboardValue(key: string, value: number) {
  const percent = Math.round(value * 100);
  switch (key) {
    case 'Home': return 0;
    case 'End': return 1;
    case 'ArrowRight':
    case 'ArrowUp': return clamp((percent + 1) / 100);
    case 'ArrowLeft':
    case 'ArrowDown': return clamp((percent - 1) / 100);
    case 'PageUp': return clamp((percent + 10) / 100);
    case 'PageDown': return clamp((percent - 10) / 100);
    default: return null;
  }
}
