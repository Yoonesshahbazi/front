import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useUserAuth } from '../context/UserAuthContext';
import SolarIcon from './SolarIcon';
import Field from './Field';
import { ENABLE_CART_AND_ORDERS } from '../constants/features';
import { toPersianDigits } from '../utils/digits';

export default function Header() {
  const { count } = useCart();
  const { isAuthenticated, loading } = useUserAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const showHeaderSearch = location.pathname !== '/search';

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
            <source srcSet="/logo.webp?v=4" type="image/webp" />
            <img
              src="/logo.png?v=4"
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
