import { describe, expect, it } from 'vitest';
import { totalPages, unwrapList } from './pagination';

describe('pagination utils', () => {
  it('unwrapList normalizes arrays and DRF pages', () => {
    expect(unwrapList([1, 2]).results).toEqual([1, 2]);
    expect(unwrapList({ results: ['a'], count: 10, next: 'n' })).toEqual({
      results: ['a'],
      count: 10,
      next: 'n',
      previous: null,
    });
    expect(unwrapList(null).results).toEqual([]);
  });

  it('totalPages never goes below 1', () => {
    expect(totalPages(0, 10)).toBe(1);
    expect(totalPages(25, 10)).toBe(3);
    expect(totalPages(5, 0)).toBe(1);
  });
});
