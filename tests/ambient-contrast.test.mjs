/* ui-craft-audit-disable */
import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';

function rgb(hex) {
  const value = hex.replace('#', '');
  return [0, 2, 4].map(offset => Number.parseInt(value.slice(offset, offset + 2), 16));
}

function luminance(hex) {
  return rgb(hex)
    .map(channel => channel / 255)
    .map(channel => channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
    .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
}

function contrast(first, second) {
  const values = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

describe('Theme x Ambient contrast', () => {
  it('keeps every ambient ink readable on its Light and Dark base', async () => {
    const contract = JSON.parse(await readFile('tokens/ui-craft.tokens.json', 'utf8'));
    for (const theme of ['light', 'dark']) {
      for (const preset of ['dawn', 'aurora', 'graphite']) {
        const recipe = contract.themes[theme].ambient[preset];
        expect(contrast(recipe.ink, recipe.base), `${theme}/${preset} base`).toBeGreaterThanOrEqual(4.5);
        expect(contrast(recipe.ink, recipe.deep), `${theme}/${preset} deep`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it('keeps semantic primary text readable on the active surface', async () => {
    const contract = JSON.parse(await readFile('tokens/ui-craft.tokens.json', 'utf8'));
    for (const theme of ['light', 'dark']) {
      const colors = contract.themes[theme].color;
      expect(contrast(colors['text-primary'], colors.surface), theme).toBeGreaterThanOrEqual(4.5);
    }
  });
});
