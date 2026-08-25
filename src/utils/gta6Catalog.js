import { api } from '../services/api';
import {
  GTA6_CANONICAL_GAME_ID,
  isGta6GameId,
  isGta6SearchQuery,
} from './pageSeo';

/**
 * Put the legal GTA 6 table first in online catalog/search.
 * Alias rows (ps-gta-vi …) stay out so a news-page offer cannot hijack the path.
 */
export async function withGta6LegalTable(
  list,
  count,
  { page = 1, storeKind, consoleFilter, query, getGame = api.getGame } = {},
) {
  if (page > 1 || storeKind !== 'online' || consoleFilter === 'xbox') {
    return { list, count };
  }
  if (query != null && !isGta6SearchQuery(query)) {
    return { list, count };
  }
  try {
    const hub = await getGame(GTA6_CANONICAL_GAME_ID, null, { storeKind });
    if (hub?.id !== GTA6_CANONICAL_GAME_ID) return { list, count };
    const rest = (list || []).filter((g) => !isGta6GameId(g.id));
    const wasListed = rest.length !== (list || []).length;
    return {
      list: [hub, ...rest],
      count: wasListed ? count : (count || 0) + 1,
    };
  } catch {
    return { list, count };
  }
}

/** Homepage GTA campaign goes to the buy-path hub, not the long article. */
export function gta6CampaignHref(item) {
  if (item?.id === 'campaign-gta6') return '/guides/gta-6';
  return item?.linkUrl || '';
}
