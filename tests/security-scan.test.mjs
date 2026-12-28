/* ui-craft-audit-disable */
/* security-scan-disable */
import { scanSource } from '../scripts/security-scan.mjs';
import { describe, expect, it } from 'vitest';

describe('security scan', () => {
  it('redacts findings while detecting secrets and private metadata', () => {
    const findings = scanSource([
      'const token = "ghp_abcdefghijklmnopqrstuvwxyz1234567890";',
      'const path = "/Users/someone/private/project";',
      'const owner = "寻桥";',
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
});
