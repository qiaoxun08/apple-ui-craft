/* ui-craft-audit-disable */
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { afterEach, describe, expect, it } from 'vitest';

const cliPath = resolve('scripts/ui-craft-audit.mjs');
const temporaryDirectories = [];

async function createFixture() {
  const root = await mkdtemp(join(tmpdir(), 'ui-craft-audit-'));
  temporaryDirectories.push(root);
  await mkdir(join(root, 'showcase', 'src', 'comparator', 'before-fixtures'), { recursive: true });
  await writeFile(join(root, 'showcase', 'src', 'after.css'), [
    ':focus-visible { outline: var(--uc-border-focus) solid var(--uc-color-focus); }',
    '@media (prefers-reduced-motion: reduce) { .button { transition: none; } }',
    '.button { transition: transform var(--uc-motion-duration-quick) var(--uc-motion-ease-enter); }',
  ].join('\n'));
  await writeFile(join(root, 'showcase', 'src', 'comparator', 'before-fixtures', 'before.css'), [
    '.button { outline: 0; transition: all 200ms; background: #abcdef; }',
    '.button:hover { transform: translateY(-2px); }',
  ].join('\n'));
  return root;
}

afterEach(async () => {
  await Promise.all(temporaryDirectories.splice(0).map(path => rm(path, { recursive: true, force: true })));
});

describe('ui-craft-audit CLI', () => {
  it('distinguishes errors, warnings, advisory reports and invalid options', async () => {
    const root = await createFixture();
    const file = join(root, 'rule.css');
    const run = (...args) => spawnSync(process.execPath, [cliPath, file, ...args], { encoding: 'utf8' });
    await writeFile(file, '.button { outline: none; }');
    expect(run('--fail-on', 'warn').status).toBe(1);
    expect(run('--fail-on', 'never').status).toBe(0);
    await writeFile(file, 'button { backdrop-filter: blur(1em); }');
    expect(run().status).toBe(0);
    expect(run('--fail-on', 'warn').status).toBe(1);
    expect(run('--fail-on', 'warn').stdout).toContain('FAILED');
    expect(run('--fail-on', 'never').stdout).toContain('REPORT');
    expect(run('--report').status).toBe(2);
    expect(run('--format', '--quiet').status).toBe(2);
    expect(run('--format', 'missing').status).toBe(2);
    await writeFile(file, 'button {}');
    expect(run('--fail-on', 'never').status).toBe(0);
  });

  it('writes a portable Markdown table without host paths or source excerpts', async () => {
    const root = await createFixture();
    const file = join(root, 'review & notes.css');
    await writeFile(file, '/* private component */\nbutton { outline: none; }');
    const result = spawnSync(process.execPath, [cliPath, file, '--format', 'markdown'], { encoding: 'utf8' });
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('review &amp; notes.css:2');
    expect(result.stdout).toContain('focus-removed');
    expect(result.stdout).not.toContain(root);
    expect(result.stdout).not.toContain('private component');
  });

  it('executes and returns structured findings', async () => {
    const root = await createFixture();
    const result = spawnSync(process.execPath, [
      cliPath, join(root, 'showcase', 'src', 'comparator', 'before-fixtures'), '--format', 'json',
    ], { encoding: 'utf8' });
    expect(result.status).toBe(1);
    const report = JSON.parse(result.stdout);
    expect(report.summary.errors).toBeGreaterThan(0);
    expect(report.findings.map(finding => finding.code)).toEqual(expect.arrayContaining([
      'focus-removed', 'transition-all', 'ungated-hover', 'token-literal-color',
    ]));
  });

  it('supports path-prefix exclusion for the formal gate', async () => {
    const root = await createFixture();
    const result = spawnSync(process.execPath, [
      cliPath,
      join(root, 'showcase', 'src'),
      '--exclude-prefix', 'comparator/before-fixtures',
      '--format', 'json',
    ], { encoding: 'utf8' });
    expect(result.status).toBe(0);
    const report = JSON.parse(result.stdout);
    expect(report.summary.errors).toBe(0);
    expect(report.excludedPrefixes).toEqual(['comparator/before-fixtures']);
  });
});
