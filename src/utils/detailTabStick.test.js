import { describe, expect, it, vi } from 'vitest';
import { nextScrollTopForTabSwitch, parkTabBarUnderHeader } from './detailTabStick';

describe('detail tab stick', () => {
  it('does not scroll while the panel is still below the tab bar', () => {
    expect(
      nextScrollTopForTabSwitch({
        scrollY: 200,
        panelViewportTop: 420,
        headerHeight: 125,
        tabBarHeight: 43,
      }),
    ).toBeNull();
  });

  it('pulls a scrolled-away panel back under the header and tab bar', () => {
    expect(
      nextScrollTopForTabSwitch({
        scrollY: 769,
        panelViewportTop: -96,
        headerHeight: 125,
        tabBarHeight: 43,
      }),
    ).toBe(505);
  });

  it('scrolls the window only when the panel has passed the stuck bar', () => {
    const scrollTo = vi.fn();
    vi.stubGlobal('scrollTo', scrollTo);
    const tabBar = { getBoundingClientRect: () => ({ height: 43 }) };
    const header = { getBoundingClientRect: () => ({ height: 125 }) };
    const below = { getBoundingClientRect: () => ({ top: 420 }) };
    const above = { getBoundingClientRect: () => ({ top: -96 }) };

    expect(parkTabBarUnderHeader(tabBar, below, header, 200)).toBeNull();
    expect(scrollTo).not.toHaveBeenCalled();

    expect(parkTabBarUnderHeader(tabBar, above, header, 769)).toBe(505);
    expect(scrollTo).toHaveBeenCalledWith({ top: 505, behavior: 'auto' });
    vi.unstubAllGlobals();
  });
});
