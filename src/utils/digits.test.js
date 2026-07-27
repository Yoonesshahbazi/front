import { describe, expect, it } from 'vitest';
import { formatFaDate, formatFaNumber, toPersianDigits } from './digits';

describe('digits', () => {
  it('toPersianDigits converts latin and arabic-indic', () => {
    expect(toPersianDigits('12')).toBe('۱۲');
    expect(toPersianDigits('٠١٢')).toBe('۰۱۲');
  });

  it('formatFaNumber handles empty and numbers', () => {
    expect(formatFaNumber(null)).toBe('—');
    expect(formatFaNumber('x')).toBe('—');
    expect(formatFaNumber(1000)).toMatch(/[۰-۹]/);
  });

  it('formatFaDate handles invalid values', () => {
    expect(formatFaDate('')).toBe('—');
    expect(formatFaDate('not-a-date')).toBe('—');
    expect(formatFaDate('2024-01-15')).toMatch(/[۰-۹]/);
  });
});
