/** Drop the highlighted best deal so the compare list only shows alternatives. */
export function offersExcludingBest(offers = [], bestOffer) {
  if (!bestOffer) return Array.isArray(offers) ? [...offers] : [];
  const list = Array.isArray(offers) ? offers : [];
  return list.filter((offer) => {
    if (offer.storeId !== bestOffer.storeId) return true;
    if (
      bestOffer.capacity != null &&
      offer.capacity != null &&
      offer.capacity !== bestOffer.capacity
    ) {
      return true;
    }
    if (
      bestOffer.price != null &&
      offer.price != null &&
      offer.price !== bestOffer.price
    ) {
      return true;
    }
    return false;
  });
}
