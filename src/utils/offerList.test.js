import { describe, expect, it } from 'vitest';
import { offersExcludingBest } from './offerList';

describe('offersExcludingBest', () => {
  const best = { storeId: 'haji', capacity: 3, price: 1_590_000 };
  const offers = [
    { storeId: 'haji', capacity: 3, price: 1_590_000 },
    { storeId: 'nakhl', capacity: 3, price: 1_720_000 },
    { storeId: 'haji', capacity: 2, price: 1_400_000 },
  ];

  it('removes the highlighted best deal from the list', () => {
    const other = offersExcludingBest(offers, best);
    expect(other).toHaveLength(2);
    expect(other.map((o) => o.storeId)).toEqual(['nakhl', 'haji']);
    expect(other.find((o) => o.capacity === 2)).toBeTruthy();
  });

  it('returns all offers when there is no best card', () => {
    expect(offersExcludingBest(offers, null)).toHaveLength(3);
  });

  it('returns an empty list when the best deal is the only offer', () => {
    expect(
      offersExcludingBest(
        [{ storeId: 'haji', capacity: 3, price: 1_590_000 }],
        best,
      ),
    ).toEqual([]);
  });
});
