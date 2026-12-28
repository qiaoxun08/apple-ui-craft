import { describe, expect, it } from 'vitest';
import { auditSource } from '../scripts/ui-craft-audit.mjs';

describe('UI craft audit', () => {
  it('warns when core accessibility behavior is absent', () => {
    const findings = auditSource('.button { border-radius: 8px; }');
    expect(findings.map((finding) => finding.code)).toEqual(expect.arrayContaining([
      'focus-visibility',
      'reduced-motion',
    ]));
  });

  it('flags removed focus outlines without replacement', () => {
    const findings = auditSource('button { outline: none; }');
    expect(findings.map((finding) => finding.code)).toContain('focus-removed');
  });

  it('accepts a restrained accessible interaction style', () => {
    const source = [
      ':focus-visible { outline: 2px solid currentColor; }',
      '@media (prefers-reduced-motion: reduce) { * { transition: none; } }',
      '@supports (backdrop-filter: blur(10px)) { .surface { backdrop-filter: blur(10px); } }',
      '.button { border-radius: 8px; }',
    ].join('\n');
    expect(auditSource(source)).toEqual([]);
  });
});
