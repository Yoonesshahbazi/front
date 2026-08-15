import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { userApi } from '../services/userApi';

const UserAuthContext = createContext(null);

const PENDING_ORDER_KEY = 'coremega_pending_order';
const PENDING_OUTBOUND_KEY = 'coremega_pending_outbound';

export function savePendingOrder(intent) {
  if (intent) sessionStorage.setItem(PENDING_ORDER_KEY, JSON.stringify(intent));
  else sessionStorage.removeItem(PENDING_ORDER_KEY);
}

export function consumePendingOrder() {
  const raw = sessionStorage.getItem(PENDING_ORDER_KEY);
  sessionStorage.removeItem(PENDING_ORDER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/** Store-outbound click deferred until after login/register (attribution). */
export function savePendingOutbound(intent) {
  if (intent?.url && intent?.storeId) {
    sessionStorage.setItem(PENDING_OUTBOUND_KEY, JSON.stringify(intent));
  } else {
    sessionStorage.removeItem(PENDING_OUTBOUND_KEY);
  }
}

export function peekPendingOutbound() {
  const raw = sessionStorage.getItem(PENDING_OUTBOUND_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function consumePendingOutbound() {
  const intent = peekPendingOutbound();
  sessionStorage.removeItem(PENDING_OUTBOUND_KEY);
  return intent;
}

export function UserAuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notify, setNotify] = useState(null);

  const clearNotify = useCallback(() => setNotify(null), []);

  const flash = useCallback((message, type = 'success') => {
    const tone = ['success', 'error', 'info', 'pending'].includes(type)
      ? type
      : 'info';
    setNotify({ message, type: tone });
    const ms = tone === 'pending' ? 2600 : 4200;
    window.setTimeout(() => {
      setNotify((cur) => (cur?.message === message ? null : cur));
    }, ms);
  }, []);

  const refresh = useCallback(async () => {
    try {
      const me = await userApi.me();
      setUser(me && me.username ? me : null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = useCallback(
    async (username, password) => {
      const data = await userApi.login(username, password);
      setUser(data.user);
      flash(data.message || 'ورود با موفقیت انجام شد.', 'success');
      return data.user;
    },
    [flash],
  );

  const register = useCallback(
    async (payload) => {
      const data = await userApi.register(payload);
      setUser(data.user);
      flash(data.message || 'ثبت‌نام با موفقیت انجام شد.', 'success');
      return data.user;
    },
    [flash],
  );

  const logout = useCallback(async () => {
    await userApi.logout();
    setUser(null);
    flash('از حساب خارج شدید.', 'info');
  }, [flash]);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
      refresh,
      notify,
      flash,
      clearNotify,
    }),
    [user, loading, login, register, logout, refresh, notify, flash, clearNotify]
  );

  return <UserAuthContext.Provider value={value}>{children}</UserAuthContext.Provider>;
}

export function useUserAuth() {
  const ctx = useContext(UserAuthContext);
  if (!ctx) throw new Error('useUserAuth must be used within UserAuthProvider');
  return ctx;
}
