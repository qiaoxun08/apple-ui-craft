/* ui-craft-audit-disable */
import { describe, expect, it } from 'vitest';
import { auditSource } from '../scripts/ui-craft-audit.mjs';

describe('UI craft audit rules', () => {
  it('warns when interactive code lacks focus visibility', () => {
    const findings = auditSource('.dialog[role="dialog"] { border-radius: var(--uc-radius-panel); }', 'dialog.css');
    expect(findings.map(finding => finding.code)).toContain('focus-visibility');
  });

  it('requires reduced-motion behavior for animated styles', () => {
    const findings = auditSource('.button { transition: transform 180ms ease; }', 'button.css');
    expect(findings.map(finding => finding.code)).toContain('reduced-motion');
  });

  it('flags removed focus outlines without replacement', () => {
    const findings = auditSource('button { outline: none; }', 'button.css');
    expect(findings.map(finding => finding.code)).toContain('focus-removed');
  });

  it('flags broad transitions, ungated hover, layout motion, and token literals', () => {
    const source = [
      '.button:hover { transform: translateY(-1px); }',
      '.button { transition: all .2s; }',
      '.panel { transition: left 200ms cubic-bezier(.2, .8, .2, 1); }',
      'style={{ padding: "13px", borderRadius: "13px", backgroundColor: "#abcdef" }}',
    ].join('\n');
    const codes = auditSource(source, 'fixture.tsx').map(finding => finding.code);
    expect(codes).toEqual(expect.arrayContaining([
      'transition-all',
      'layout-transition',
      'ungated-hover',
      'token-literal-color',
      'token-literal-radius',
      'token-literal-spacing',
      'token-literal-duration',
      'token-literal-easing',
    ]));
  });

  it('rejects perspective rotations that skew text and product surfaces', () => {
    const findings = auditSource('.product { transform: perspective(1200px) rotateY(-3deg) rotateX(1deg); }', 'product.css');
    expect(findings.map(finding => finding.code)).toContain('three-d-text-transform');
  });

  it('accepts token-driven accessible interaction styling', () => {
    const source = [
      ':focus-visible { outline: var(--uc-border-focus) solid var(--uc-color-focus); }',
      '@media (prefers-reduced-motion: reduce) { .button { transition: none; } }',
      '@media (hover: hover) and (pointer: fine) { .button:hover { opacity: .92; } }',
      '@supports (backdrop-filter: blur(var(--uc-material-blur-material))) {',
      '  .surface { backdrop-filter: blur(var(--uc-material-blur-material)); }',
      '}',
      '.surface { background: var(--uc-color-surface); border-radius: var(--uc-radius-surface); }',
    ].join('\n');
    expect(auditSource(source, 'button.css')).toEqual([]);
  });

  it('enforces Chinese optical typography and static ambient capture', () => {
    const source = [
      ':lang(zh) .display {',
      '  line-height: var(--uc-typography-display-hero-line-zh);',
      '  letter-spacing: var(--uc-typography-display-hero-tracking-zh);',
      '  word-break: var(--uc-typography-word-break-zh);',
      '  padding: var(--uc-space-5);',
      '}',
      ':lang(zh) .body { line-height: var(--uc-typography-body-line-zh); }',
      '@keyframes ambient-drift { to { transform: translateX(1px); } }',
      '[data-ui-craft-capture] { animation: none; }',
      '@media (prefers-reduced-motion: reduce) { * { animation: none; } }',
    ].join('\n');
    expect(auditSource(source, 'localization.css')).toEqual([]);
  });
});
