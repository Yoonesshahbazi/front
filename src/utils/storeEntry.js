import { buildOutboundUrl } from './outboundUrl';

/** Resolve the best outbound entry URL for a store offer. */
export function getOfferEntryUrl(offer) {
  if (!offer) return '';
  return (
    offer.productUrl ||
    offer.store?.entryUrl ||
    offer.store?.entry_url ||
    offer.store?.url ||
    offer.store?.telegramUrl ||
    offer.store?.telegram_url ||
    offer.store?.instagramUrl ||
    offer.store?.instagram_url ||
    ''
  );
}

export function getOfferOutbound(offer, gameId) {
  const entry = getOfferEntryUrl(offer);
  if (!entry) return '';
  return buildOutboundUrl(entry, {
    storeId: offer.storeId,
    gameId: gameId || offer.gameId,
    store: offer.store,
  });
}
