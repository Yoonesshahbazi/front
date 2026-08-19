/** First-paint game cards on home — rest reveal after idle to cut TBT. */
export const HOME_ABOVE_FOLD_CARDS = 6;

export function homeVisibleGameCount(total, revealRest) {
  const n = Number(total) || 0;
  if (revealRest || n <= HOME_ABOVE_FOLD_CARDS) return n;
  return HOME_ABOVE_FOLD_CARDS;
}
