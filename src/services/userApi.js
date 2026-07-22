import { get, post, setToken, getToken } from './http';

export const userApi = {
  register(payload) {
    return post('/auth/register/', payload).then((data) => {
      setToken(data.token);
      return data;
    });
  },

  login(username, password) {
    return post('/auth/login/', { username, password }).then((data) => {
      setToken(data.token);
      return data;
    });
  },

  logout() {
    const token = getToken();
    const p = token
      ? post('/auth/logout/', {}).catch(() => null)
      : Promise.resolve();
    return p.finally(() => setToken(null));
  },

  me() {
    if (!getToken()) return Promise.reject(new Error('no token'));
    return get('/auth/me/');
  },

  changePassword(payload) {
    return post('/auth/change-password/', payload).then((data) => {
      if (data.token) setToken(data.token);
      return data;
    });
  },

  listOrders() {
    return get('/orders/');
  },

  getOrder(id) {
    return get(`/orders/${id}/`);
  },

  createOrder(items, note = '') {
    return post('/orders/', { items, note });
  },
};
