import { get, post } from './http';

export const api = {
  getBanners() {
    return get('/banners/');
  },

  getTrendingGames() {
    return get('/games/trending/');
  },

  getFeaturedGames() {
    return get('/games/featured/');
  },

  getGamesByConsole(consoleType, { page = 1, pageSize = 10 } = {}) {
    return get('/games/', {
      console: consoleType || 'all',
      page,
      page_size: pageSize,
    });
  },

  search(query, { page = 1, pageSize = 10 } = {}) {
    return get('/games/search/', {
      q: query,
      page,
      page_size: pageSize,
    });
  },

  getGame(id, capacity) {
    const params = {};
    if (capacity != null) params.capacity = capacity;
    return get(`/games/${id}/`, params);
  },

  getStores() {
    return get('/stores/');
  },

  getCapacities() {
    return get('/capacities/');
  },

  getSyncMeta() {
    return get('/meta/sync/');
  },

  optimizeCart(items) {
    return post('/cart/optimize/', { items });
  },
};
