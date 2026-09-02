import { api } from '../services/api';
import {
  FC27_CANONICAL_GAME_ID,
  isFc27GameId,
  isFc27SearchQuery,
} from './pageSeo';

/**
 * Put the legal FC 27 table first in online catalog/search.
 * Edition alias rows stay out so duplicate slugs cannot hijack the buy path.
 */
export async function withFc27LegalTable(
  list,
  count,
  { page = 1, storeKind, consoleFilter, query, getGame = api.getGame } = {},
) {
  if (page > 1 || storeKind !== 'online' || consoleFilter === 'xbox') {
    return { list, count };
  }
  if (query != null && !isFc27SearchQuery(query)) {
    return { list, count };
  }
  const rest = (list || []).filter((g) => !isFc27GameId(g.id));
  const existing = (list || []).find((g) => g.id === FC27_CANONICAL_GAME_ID);
  if (existing) {
    return { list: [existing, ...rest], count };
  }
  try {
    const hub = await getGame(FC27_CANONICAL_GAME_ID, null, { storeKind });
    if (hub?.id !== FC27_CANONICAL_GAME_ID) return { list, count };
    const hadAlias = rest.length !== (list || []).length;
    return {
      list: [hub, ...rest],
      count: hadAlias ? count : (count || 0) + 1,
    };
  } catch {
    return { list, count };
  }
}
