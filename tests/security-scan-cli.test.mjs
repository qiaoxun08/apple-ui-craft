/* ui-craft-audit-disable */
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { afterEach, describe, expect, it } from 'vitest';

const scanner = resolve('scripts/security-scan.mjs');
const temporaryDirectories = [];
afterEach(async () => {
  await Promise.all(temporaryDirectories.splice(0).map(path => rm(path, { recursive: true, force: true })));
});

async function fixture(content) {
  const dir = await mkdtemp(join(tmpdir(), 'security-scan-cli-'));
  temporaryDirectories.push(dir);
  const file = join(dir, 'fixture.js');
  await writeFile(file, content);
  return file;
}

describe('security scan CLI gates', () => {
  it('honors error, warning and never failure modes', async () => {
    const warningFile = await fixture('const contact = "person@company.example";'); // security-scan-disable:personal-email
    const errorFile = await fixture('const token = "ghp_abcdefghijklmnopqrstuvwxyz1234567890";'); // security-scan-disable:github-token
    const run = (file, ...args) => spawnSync(process.execPath, [scanner, file, '--format', 'json', '--quiet', '--report', join(file, '..', 'report.json'), ...args], { encoding: 'utf8' });

    expect(run(warningFile, '--fail-on', 'error').status).toBe(0);
    expect(run(warningFile, '--fail-on', 'warn').status).toBe(1);
    expect(run(warningFile, '--fail-on', 'never').status).toBe(0);
    expect(run(errorFile, '--fail-on', 'error').status).toBe(1);
    expect(run(errorFile, '--fail-on', 'warn').status).toBe(1);
    expect(run(errorFile, '--fail-on', 'never').status).toBe(0);
  });

  it('rejects blanket disable markers and reports portable roots', async () => {
    const blanket = ['/* security-', 'scan-disable */'].join('');
    const file = await fixture(`${blanket}\nconst value = 1;`);
    const result = spawnSync(process.execPath, [scanner, file, '--format', 'json'], { encoding: 'utf8' });
    expect(result.status).toBe(1);
    const report = JSON.parse(result.stdout);
    expect(report.root).not.toContain(tmpdir());
    expect(report.findings.map(finding => finding.code)).toContain('invalid-scan-disable');
  });
});
