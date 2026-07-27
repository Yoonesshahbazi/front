import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CartProvider, useCart } from './CartContext';

function wrapper({ children }) {
  return <CartProvider>{children}</CartProvider>;
}

describe('CartContext', () => {
  it('adds, updates capacity, toggles and clears', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    act(() => result.current.add('g1', 2));
    expect(result.current.count).toBe(1);
    expect(result.current.has('g1')).toBe(true);
    act(() => result.current.add('g1', 3));
    expect(result.current.getCapacity('g1')).toBe(3);
    act(() => result.current.toggle('g1'));
    expect(result.current.has('g1')).toBe(false);
    act(() => result.current.add('g2', 1));
    act(() => result.current.clear());
    expect(result.current.count).toBe(0);
  });
});
