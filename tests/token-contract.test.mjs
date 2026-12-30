/* ui-craft-audit-disable */
import { readFile } from 'node:fs/promises';
import { buildTypes, flatten, resolveOutputPath, validateContract } from '../scripts/build-tokens.mjs';
import { resolveAssetPath } from '../scripts/verify-readme-assets.mjs';
import { spawnSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';

describe('UI Craft token contract', () => {
  it('defines both themes and the required hard constraints', async () => {
    const contract = JSON.parse(await readFile('tokens/ui-craft.tokens.json', 'utf8'));
    expect(contract.meta.version).toBe('1.0.0');
    expect(Object.keys(contract.themes).sort()).toEqual(['dark', 'light']);
    expect(contract.shared.space).toHaveProperty('11', '64px');
    expect(contract.shared.radius).toHaveProperty('pill', '999px');
    expect(contract.shared.radius['concentric-outer']).toBe('32px');
    expect(contract.shared.radius['nest-padding-outer']).toBe('12px');
    expect(contract.shared.radius['concentric-mid']).toBe('20px');
    expect(contract.shared.radius['nest-padding-inner']).toBe('8px');
    expect(contract.shared.radius['concentric-inner']).toBe('12px');
    expect(contract.shared.control['track-height']).toBe('32px');
    expect(contract.shared.control['thumb-size']).toBe('24px');
    expect(contract.shared.control['thumb-inset']).toBe('4px');
    expect(contract.shared.control['toggle-width']).toBe('64px');
    expect(contract.shared.control['travel']).toBe('32px');
    expect(contract.shared.typography['display-hero-size']).toBe('68px');
    expect(contract.shared.typography['display-hero-line-en']).toBe('0.98');
    expect(contract.shared.typography['display-hero-tracking-en']).toBe('-0.035em');
    expect(contract.shared.typography['display-hero-line-zh']).toBe('1.15');
    expect(contract.shared.typography['display-hero-tracking-zh']).toBe('-0.015em');
    expect(contract.shared.typography['body-line-zh']).toBe('1.68');
    expect(contract.shared.typography['word-break-zh']).toBe('normal');
    expect(contract.shared.spring).toHaveProperty('fixed-step', '0.0083333333');
    expect(() => validateContract(contract)).not.toThrow();
  });

  it('rejects duplicate, unsafe, and escaping token paths', () => {
    expect(() => flatten({ foo_bar: '1px', fooBar: '2px' })).toThrow(/Duplicate generated token/);
    expect(() => flatten({ safe: 'red; } body { display:none' })).toThrow(/Unsafe CSS token value/);
    expect(() => resolveOutputPath('../escape.css')).toThrow(/Parent traversal/);
    expect(resolveOutputPath('tokens/generated/ui-craft.css')).toMatch(/tokens[\\/]generated[\\/]ui-craft\.css$/);
    expect(resolveOutputPath('tokens/generated/uncreated-preview.css')).toMatch(/tokens[\\/]generated[\\/]uncreated-preview\.css$/);
    expect(() => resolveAssetPath('../outside.png')).toThrow(/Parent traversal/);
    expect(resolveAssetPath('assets/readme/hero-desktop-en.png')).toMatch(/assets[\\/]readme[\\/]hero-desktop-en\.png$/);
  });

  it('includes dark-only paths in the generated type contract', () => {
    const types = buildTypes({
      meta: { name: 'test', version: '1.0.0' },
      shared: { common: { value: '1px' } },
      themes: {
        light: { lightOnly: { value: '2px' } },
        dark: { darkOnly: { value: '3px' } },
      },
    });
    expect(types).toContain("'common.value'");
    expect(types).toContain("'lightOnly.value'");
    expect(types).toContain("'darkOnly.value'");
  });

  it('keeps generated token outputs synchronized', () => {
    const result = spawnSync(process.execPath, ['scripts/build-tokens.mjs', '--check'], { encoding: 'utf8' });
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('Token outputs match');
  });
});
