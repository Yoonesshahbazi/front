import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useUserAuth } from '../context/UserAuthContext';
import SolarIcon from './SolarIcon';
import Field from './Field';
import { ENABLE_CART_AND_ORDERS } from '../constants/features';
import { toPersianDigits } from '../utils/digits';

export default function Header() {
  const { count } = useCart();
  const { isAuthenticated, loading } = useUserAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const [q, setQ] = useState(() =>
    location.pathname === '/search' ? params.get('q') || '' : '',
  );

  useEffect(() => {
    if (location.pathname === '/search') {
      setQ(params.get('q') || '');
    }
  }, [location.pathname, params]);

  const onSubmit = (e) => {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="Coremega">
          <picture>
            <source srcSet="/logo.webp" type="image/webp" />
            <img
              src="/logo.png"
              alt="Coremega"
              className="brand-logo"
              width={59}
              height={42}
              decoding="async"
              fetchPriority="low"
            />
          </picture>
        </Link>

        <form className="header-search" onSubmit={onSubmit} role="search">
          <Field
            type="search"
            placeholder="جستجوی بازی… GTA 6، فیفا ۲۷، اسپایدرمن"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onClear={() => {
              setQ('');
              if (location.pathname === '/search' && params.get('q')) {
                const next = new URLSearchParams(params);
                next.delete('q');
                const qs = next.toString();
                navigate(qs ? `/search?${qs}` : '/search');
              }
            }}
            aria-label="جستجوی بازی"
          />
          <button type="submit" className="btn-search-icon" aria-label="جستجو">
            <SolarIcon name="search" size={20} />
          </button>
        </form>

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
          {!loading &&
            (isAuthenticated ? (
              <NavLink to="/dashboard" className="nav-item">
                {({ isActive }) => (
                  <>
                    <SolarIcon name="user" active={isActive} />
                    <span className="nav-label">داشبورد</span>
                  </>
                )}
              </NavLink>
            ) : (
              <NavLink to="/auth" className="nav-item">
                {({ isActive }) => (
                  <>
                    <SolarIcon name="user" active={isActive} />
                    <span className="nav-label">ورود / ثبت‌نام</span>
                  </>
                )}
              </NavLink>
            ))}
        </nav>
      </div>
    </header>
  );
}
