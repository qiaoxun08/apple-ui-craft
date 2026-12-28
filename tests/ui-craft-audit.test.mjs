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

  it('flags broad transitions, ungated hover, arbitrary radii, and scrollbar compatibility gaps', () => {
    const source = [
      '.button:hover { transform: translateY(-1px); }',
      '.button { transition: all .2s; } style={{ borderRadius: "13px" }}',
      'html { scrollbar-width: thin; scrollbar-color: #ccc #eee; }',
    ].join('\n');
    const codes = auditSource(source).map((finding) => finding.code);
    expect(codes).toEqual(expect.arrayContaining([
      'transition-all',
      'pointer-gating',
      'arbitrary-radius',
      'scrollbar-compat',
    ]));
  });

  it('accepts a restrained accessible interaction style', () => {
    const source = [
      ':focus-visible { outline: 2px solid currentColor; }',
      '@media (prefers-reduced-motion: reduce) { * { transition: none; } }',
      '@supports (backdrop-filter: blur(10px)) { .surface { backdrop-filter: blur(10px); } }',
      '.button { border-radius: var(--radius-md); }',
    ].join('\n');
    expect(auditSource(source)).toEqual([]);
  });
});
