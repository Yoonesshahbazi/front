/**
 * Scroll target that puts the active tab panel just under the stuck tab bar.
 * Returns null while the panel is already below the bar.
 */
export function nextScrollTopForTabSwitch({
  scrollY,
  panelViewportTop,
  headerHeight,
  tabBarHeight,
}) {
  const visibleLine = headerHeight + tabBarHeight;
  if (panelViewportTop >= visibleLine - 1) return null;
  return Math.max(0, scrollY + panelViewportTop - visibleLine);
}

/** After a tab switch, show that tab's content under the header if it has scrolled away. */
export function parkTabBarUnderHeader(tabBar, panel, headerEl, scrollY = window.scrollY) {
  if (!tabBar || !panel) return null;
  const headerHeight = headerEl?.getBoundingClientRect().height ?? 0;
  const top = nextScrollTopForTabSwitch({
    scrollY,
    panelViewportTop: panel.getBoundingClientRect().top,
    headerHeight,
    tabBarHeight: tabBar.getBoundingClientRect().height,
  });
  if (top != null) window.scrollTo({ top, behavior: 'auto' });
  return top;
}
