import { describe, expect, it } from 'vitest';
import { HOME_ABOVE_FOLD_CARDS, homeVisibleGameCount } from './homePaint';

describe('homeVisibleGameCount', () => {
  it('caps first paint then reveals the rest', () => {
    expect(homeVisibleGameCount(12, false)).toBe(HOME_ABOVE_FOLD_CARDS);
    expect(homeVisibleGameCount(12, true)).toBe(12);
    expect(homeVisibleGameCount(3, false)).toBe(3);
  });
});
