import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useUserAuth } from '../context/UserAuthContext';
import SolarIcon from './SolarIcon';
import Field from './Field';
import { ENABLE_CART_AND_ORDERS } from '../constants/features';
import { toPersianDigits } from '../utils/digits';
import { userApi } from '../services/userApi';

function nextPath(search) {
  return new URLSearchParams(search).get('next') || '';
}

export function supportNavActive(pathname, search) {
  if (pathname === '/support' || pathname.startsWith('/support/')) return true;
  return pathname === '/auth' && nextPath(search).startsWith('/support');
}

export function accountNavActive(pathname, search, isAuthenticated) {
  if (isAuthenticated) {
    return pathname === '/dashboard' || pathname.startsWith('/dashboard/');
  }
  if (pathname !== '/auth') return false;
  return !nextPath(search).startsWith('/support');
}

export default function Header() {
  const { count } = useCart();
  const { isAuthenticated, loading } = useUserAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [supportUnread, setSupportUnread] = useState(0);
  const showHeaderSearch = location.pathname !== '/search';

  useEffect(() => {
    if (!isAuthenticated) {
      setSupportUnread(0);
      return undefined;
    }
    let alive = true;
    const load = () => {
      userApi
        .supportUnreadCount()
        .then((data) => {
          if (alive) setSupportUnread(Number(data?.count) || 0);
        })
        .catch(() => {
          if (alive) setSupportUnread(0);
        });
    };
    load();
    window.addEventListener('focus', load);
    return () => {
      alive = false;
      window.removeEventListener('focus', load);
    };
  }, [isAuthenticated, location.pathname]);

  const supportActive = supportNavActive(location.pathname, location.search);
  const accountActive = accountNavActive(location.pathname, location.search, isAuthenticated);

  const onSubmit = (e) => {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <header className="site-header">
      <div className={showHeaderSearch ? 'header-inner header-inner--search' : 'header-inner'}>
        <Link to="/" className="brand" aria-label="Coremega">
          <picture>
            <source srcSet="/logo.webp?v=5" type="image/webp" />
            <img
              src="/logo.png?v=5"
              alt="Coremega"
              className="brand-logo"
              width={71}
              height={56}
              decoding="async"
              fetchPriority="low"
            />
          </picture>
        </Link>

        {showHeaderSearch ? (
          <form className="header-search" onSubmit={onSubmit} role="search">
            <Field
              type="search"
              placeholder="جستجوی بازی… GTA 6، فیفا ۲۷، اسپایدرمن"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onClear={() => setQ('')}
              aria-label="جستجوی بازی"
            />
            <button type="submit" className="btn-search-icon" aria-label="جستجو">
              <SolarIcon name="search" size={20} />
            </button>
          </form>
        ) : null}

        <nav className="header-nav" aria-label="منوی اصلی">
          <NavLink to="/" end className="nav-item">
            {({ isActive }) => (
              <>
                <SolarIcon name="home" active={isActive} />
                <span className="nav-label">خانه</span>
              </>
            )}
          </NavLink>
          <NavLink to="/games" className="nav-item">
            {({ isActive }) => (
              <>
                <SolarIcon name="games" active={isActive} />
                <span className="nav-label">بازی‌ها</span>
              </>
            )}
          </NavLink>
          {ENABLE_CART_AND_ORDERS ? (
            <NavLink to="/cart" className="nav-item cart-link">
              {({ isActive }) => (
                <>
                  <SolarIcon name="cart" active={isActive} />
                  <span className="nav-label">سبد</span>
                  {count > 0 && (
                    <span className="cart-badge">{toPersianDigits(count)}</span>
                  )}
                </>
              )}
            </NavLink>
          ) : null}
          <Link
            to={isAuthenticated ? '/support' : '/auth?next=%2Fsupport'}
            className={supportActive ? 'nav-item cart-link active' : 'nav-item cart-link'}
            aria-current={supportActive ? 'page' : undefined}
          >
            <SolarIcon name="headset" active={supportActive} />
            <span className="nav-label">پشتیبانی</span>
            {supportUnread > 0 ? (
              <span className="cart-badge">
                {toPersianDigits(supportUnread > 9 ? '9+' : supportUnread)}
              </span>
            ) : null}
          </Link>
          {!loading && (
            <Link
              to={isAuthenticated ? '/dashboard' : '/auth'}
              className={accountActive ? 'nav-item active' : 'nav-item'}
              aria-current={accountActive ? 'page' : undefined}
            >
              <SolarIcon name="user" active={accountActive} />
              <span className="nav-label">{isAuthenticated ? 'داشبورد' : 'ورود / ثبت‌نام'}</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
