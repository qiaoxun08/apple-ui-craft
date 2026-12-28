/* ui-craft-audit-disable */
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';

describe('UI Craft token contract', () => {
  it('defines both themes and the required hard constraints', async () => {
    const contract = JSON.parse(await readFile('tokens/ui-craft.tokens.json', 'utf8'));
    expect(contract.meta.version).toBe('1.0.0');
    expect(Object.keys(contract.themes).sort()).toEqual(['dark', 'light']);
    expect(contract.shared.space).toHaveProperty('11', '64px');
    expect(contract.shared.radius).toHaveProperty('pill', '999px');
    expect(contract.shared.spring).toHaveProperty('fixed-step', '0.0083333333');
  });

  it('keeps generated token outputs synchronized', () => {
    const result = spawnSync(process.execPath, ['scripts/build-tokens.mjs', '--check'], { encoding: 'utf8' });
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('Token outputs match');
  });
});
