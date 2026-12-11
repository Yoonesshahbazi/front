import { get, post, postForm, setToken } from './http';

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

  supportCategories() {
    return get('/support/categories/');
  },

  supportTickets(params) {
    return get('/support/tickets/', params);
  },

  supportTicket(id) {
    return get(`/support/tickets/${id}/`);
  },

  supportUnreadCount() {
    return get('/support/unread-count/');
  },

  supportNotices() {
    return get('/support/notices/');
  },

  createSupportTicket(formData) {
    return postForm('/support/tickets/', formData);
  },

  replySupportTicket(id, formData) {
    return postForm(`/support/tickets/${id}/reply/`, formData);
  },
};
