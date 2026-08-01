import { describe, expect, it, vi } from 'vitest';
import { blurClickFocusTarget } from './blurClickFocus';

describe('blurClickFocusTarget', () => {
  it('blurs a focused button after pointer activation', () => {
    const btn = document.createElement('button');
    document.body.appendChild(btn);
    btn.focus();
    expect(document.activeElement).toBe(btn);
    blurClickFocusTarget({
      target: btn,
      pointerType: 'mouse',
      detail: 1,
    });
    expect(document.activeElement).not.toBe(btn);
    btn.remove();
  });

  it('does not blur when interaction looks like keyboard', () => {
    const btn = document.createElement('button');
    document.body.appendChild(btn);
    btn.focus();
    blurClickFocusTarget({
      target: btn,
      pointerType: '',
      detail: 0,
    });
    expect(document.activeElement).toBe(btn);
    btn.remove();
  });

  it('blurs when clicking a child inside the button', () => {
    const btn = document.createElement('button');
    const icon = document.createElement('span');
    btn.appendChild(icon);
    document.body.appendChild(btn);
    btn.focus();
    blurClickFocusTarget({
      target: icon,
      pointerType: 'touch',
      detail: 1,
    });
    expect(document.activeElement).not.toBe(btn);
    btn.remove();
  });
});
