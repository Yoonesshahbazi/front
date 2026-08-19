import { afterEach, describe, expect, it, vi } from 'vitest';
import { deferUntilIdle } from './deferUntilIdle';

describe('deferUntilIdle', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('runs on idle when requestIdleCallback exists', () => {
    const fn = vi.fn();
    vi.stubGlobal('requestIdleCallback', (cb) => {
      cb();
      return 1;
    });
    Object.defineProperty(document, 'readyState', {
      configurable: true,
      get: () => 'complete',
    });
    const cancel = deferUntilIdle(fn, 100);
    expect(fn).toHaveBeenCalledTimes(1);
    cancel();
  });

  it('falls back to timeout when idle callback is missing', () => {
    vi.useFakeTimers();
    vi.stubGlobal('requestIdleCallback', undefined);
    Object.defineProperty(document, 'readyState', {
      configurable: true,
      get: () => 'complete',
    });
    const fn = vi.fn();
    deferUntilIdle(fn, 4000);
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1200);
    expect(fn).toHaveBeenCalledTimes(1);
  });
});
