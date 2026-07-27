import { describe, expect, it } from 'vitest';
import { consoleLabel, formatPrice, platformIcons } from './format';

describe('format helpers', () => {
  it('formatPrice shows Persian toman or dash', () => {
    expect(formatPrice(null)).toBe('—');
    expect(formatPrice(1_250_000)).toMatch(/تومان/);
    expect(formatPrice(1_250_000)).toMatch(/[۰-۹]/);
  });

  it('consoleLabel maps known consoles', () => {
    expect(consoleLabel('playstation')).toBe('PlayStation');
    expect(consoleLabel('xbox')).toBe('Xbox');
    expect(consoleLabel('other')).toBe('other');
  });

  it('platformIcons maps platform codes', () => {
    expect(platformIcons(['ps5', 'xbox', 'switch'])).toEqual(['PS', 'Xbox', 'switch']);
  });
});
