import { describe, expect, it, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { PAGE_BG_BLACK_CLASS, usePageBgBlack } from './pageBgBlack';

describe('usePageBgBlack', () => {
  afterEach(() => {
    document.documentElement.classList.remove(PAGE_BG_BLACK_CLASS);
    document.body.classList.remove(PAGE_BG_BLACK_CLASS);
  });

  it('adds and removes the solid black page class', () => {
    const { unmount } = renderHook(() => usePageBgBlack());
    expect(document.body).toHaveClass(PAGE_BG_BLACK_CLASS);
    expect(document.documentElement).toHaveClass(PAGE_BG_BLACK_CLASS);
    unmount();
    expect(document.body).not.toHaveClass(PAGE_BG_BLACK_CLASS);
    expect(document.documentElement).not.toHaveClass(PAGE_BG_BLACK_CLASS);
  });
});
