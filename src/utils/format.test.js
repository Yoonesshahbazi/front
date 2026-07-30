import { describe, expect, it } from 'vitest';
import { consoleIconSrc, consoleLabel, formatPrice, platformIcons } from './format';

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

  it('consoleIconSrc points at public console icons', () => {
    expect(consoleIconSrc('playstation')).toBe('/icons/playstation.png');
    expect(consoleIconSrc('xbox')).toBe('/icons/xbox.png');
    expect(consoleIconSrc('other')).toBeNull();
  });

  it('platformIcons maps platform codes', () => {
    expect(platformIcons(['ps5', 'xbox', 'switch'])).toEqual(['PS', 'Xbox', 'switch']);
  });
});
