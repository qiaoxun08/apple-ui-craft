/* ui-craft-audit-disable */
import { scanSource } from '../scripts/security-scan.mjs';
import { describe, expect, it } from 'vitest';

describe('security scan', () => {
  it('redacts findings while detecting secrets and private metadata', () => {
    const findings = scanSource([
      'const token = "ghp_abcdefghijklmnopqrstuvwxyz1234567890";', // security-scan-disable:github-token
      'const path = "/Users/someone/private/project";', // security-scan-disable:local-absolute-path
      'const owner = "\u90d1\u660e\u5eb7";', // security-scan-disable:private-identity
      'const contact = "user@example.invalid";',
    ].join('\n'), 'fixture.ts');
    const codes = findings.map(finding => finding.code);
    expect(codes).toEqual(expect.arrayContaining([
      'github-token', 'local-absolute-path', 'private-identity',
    ]));
    expect(findings.every(finding => finding.excerpt === '[redacted]')).toBe(true);
  });

  it('allows example email domains', () => {
    expect(scanSource('const email = "user@example.invalid";', 'fixture.ts')).toEqual([]);
  });

  it('allows public brand links and labels', () => {
    expect(scanSource([
      'const site = "https://xunqiao.xyz/";',
      'const label = "← 寻桥";',
    ].join('\n'), 'fixture.ts')).toEqual([]);
  });
});
