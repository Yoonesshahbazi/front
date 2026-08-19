import { describe, expect, it, vi } from 'vitest';
import { initSentry } from './sentry';

describe('initSentry', () => {
  it('skips the SDK when DSN is empty', async () => {
    const load = vi.fn();
    await initSentry('test-app', { loadSdk: load });
    expect(load).not.toHaveBeenCalled();
  });
});
