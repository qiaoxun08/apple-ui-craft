/* ui-craft-audit-disable */
import { en } from '../showcase/src/i18n/en.ts';
import { zh } from '../showcase/src/i18n/zh.ts';
import { describe, expect, it } from 'vitest';

describe('bilingual messages', () => {
  it('keeps English and Chinese keys aligned', () => {
    expect(Object.keys(zh).sort()).toEqual(Object.keys(en).sort());
  });

  it('contains no empty localized strings', () => {
    expect(Object.values(en).every(value => typeof value === 'string' && value.length > 0)).toBe(true);
    expect(Object.values(zh).every(value => typeof value === 'string' && value.length > 0)).toBe(true);
  });
});
