import { get, getPublic, post, postAnonymous } from './http';

export const api = {
  getBanners() {
    return getPublic('/banners/');
  },

  getTrendingGames({ storeKind = 'online' } = {}) {
    return getPublic('/games/trending/', { store_kind: storeKind });
  },

  getFeaturedGames({ storeKind = 'online' } = {}) {
    return getPublic('/games/featured/', { store_kind: storeKind });
  },

  getGamesByConsole(
    consoleType,
    { page = 1, pageSize = 10, storeKind = 'online' } = {},
  ) {
    return getPublic('/games/', {
      console: consoleType || 'all',
      page,
      page_size: pageSize,
      store_kind: storeKind,
    });
  },

  getGames({
    label = 'all',
    console: consoleType = 'all',
    store,
    storeKind = 'online',
    page = 1,
    pageSize = 12,
  } = {}) {
    const params = {
      page,
      page_size: pageSize,
      store_kind: storeKind,
    };
    if (label && label !== 'all') params.label = label;
    if (consoleType && consoleType !== 'all') params.console = consoleType;
    if (store) params.store = store;
    return getPublic('/games/', params);
  },

  search(query, { page = 1, pageSize = 10, storeKind = 'online', console: consoleType } = {}) {
    const params = {
      q: query,
      page,
      page_size: pageSize,
      store_kind: storeKind,
    };
    if (consoleType && consoleType !== 'all') params.console = consoleType;
    return getPublic('/games/search/', params);
  },

  getGame(id, capacity, { storeKind } = {}) {
    const params = {};
    if (capacity != null) params.capacity = capacity;
    if (storeKind) params.store_kind = storeKind;
    return getPublic(`/games/${id}/`, params);
  },

  getStores({ kind, visitorKey } = {}) {
    const params = {};
    if (kind) params.kind = kind;
    if (visitorKey) params.visitor_key = visitorKey;
    return get('/stores/', params);
  },

  getStoreDiscountCode(storeId) {
    return get(`/stores/${encodeURIComponent(storeId)}/discount-code/`);
  },

  getStore(id, { visitorKey } = {}) {
    const params = {};
    if (visitorKey) params.visitor_key = visitorKey;
    return get(`/stores/${encodeURIComponent(id)}/`, params);
  },

  toggleStoreLike(storeId, visitorKey) {
    return post(`/stores/${storeId}/like/`, { visitorKey });
  },

  getCapacities() {
    return get('/capacities/');
  },

  getSyncMeta() {
    return getPublic('/meta/sync/');
  },

  getPage(key) {
    return getPublic(`/pages/${key}/`);
  },

  getBlogHome() {
    return getPublic('/blog/home/');
  },

  getBlogPosts({ page = 1, pageSize = 12 } = {}) {
    return getPublic('/blog/', { page, page_size: pageSize });
  },

  getBlogPost(slug) {
    return getPublic(`/blog/${encodeURIComponent(slug)}/`);
  },

  optimizeCart(items) {
    return post('/cart/optimize/', { items });
  },

  createReview({ gameId, storeId, text, parentId }) {
    return post('/reviews/', {
      gameId,
      storeId,
      text,
      parentId: parentId || undefined,
    });
  },

  async voteReview(id, { vote, visitorKey }) {
    try {
      return await post(`/reviews/${id}/vote/`, { vote, visitorKey });
    } catch (err) {
      // Stale auth token used to 401 AllowAny vote; retry once anonymously.
      if (err?.status === 401) {
        return postAnonymous(`/reviews/${id}/vote/`, { vote, visitorKey });
      }
      throw err;
    }
  },

  createPartnership(payload) {
    return post('/partnerships/', payload);
  },
};
