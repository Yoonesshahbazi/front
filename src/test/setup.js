import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

afterEach(() => {
  cleanup();
});

// SVGR / CSS side-effects in components under test
vi.mock('*.svg?react', () => ({
  default: () => null,
}));
