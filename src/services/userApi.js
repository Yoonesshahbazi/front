import { get, post, setToken } from './http';

export const userApi = {
  register(payload) {
    return post('/auth/register/', payload).then((data) => {
      setToken(null);
      return data;
    });
  },

  login(username, password) {
    return post('/auth/login/', { username, password }).then((data) => {
      setToken(null);
      return data;
    });
  },

  logout() {
    return post('/auth/logout/', {})
      .catch(() => null)
      .finally(() => setToken(null));
  },

  me() {
    return get('/auth/me/');
  },

  changePassword(payload) {
    return post('/auth/change-password/', payload).then((data) => {
      setToken(null);
      return data;
    });
  },

  forgotPassword(payload) {
    return post('/auth/forgot-password/', payload).then((data) => {
      setToken(null);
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
