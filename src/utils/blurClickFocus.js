/** Selectors for controls that should not keep focus after a pointer click. */
const CLICKABLE =
  'button, [type="button"], [type="submit"], [type="reset"], [role="button"], ' +
  'a, summary, .tab, .segmented-tab, .channel-tab, .store-chip, .page-btn, ' +
  '.icon-btn, .btn-search-icon, .btn-accent, .btn-outline, .btn-ghost, .btn-plain, ' +
  '.capacity-card, .carousel-nav, .carousel-dots .dot, .cm-select__trigger, ' +
  '.cm-select__option, .review-vote-btn, .review-reply-toggle, .partners-console-chip';

/**
 * After mouse/touch activation, drop focus so no ring sticks on the control.
 * Keyboard focus (Tab) is left alone — no pointerType / detail check for keys.
 */
export function blurClickFocusTarget(event) {
  if (!event || event.pointerType === '') return;
  // Keyboard-generated clicks often have pointerType "" or detail 0 in some browsers;
  // only blur real pointer interactions.
  if (event.pointerType == null && event.detail === 0) return;
  const raw = event.target;
  if (!(raw instanceof Element)) return;
  const el = raw.closest(CLICKABLE);
  if (!(el instanceof HTMLElement)) return;
  // Don't steal focus from text fields / selects inside labels incorrectly
  if (el.matches('input, textarea, select, .cm-field__control')) return;
  if (document.activeElement === el) {
    el.blur();
  }
}

export function attachBlurClickFocus(root = document) {
  const onUp = (e) => blurClickFocusTarget(e);
  root.addEventListener('pointerup', onUp, true);
  return () => root.removeEventListener('pointerup', onUp, true);
}
