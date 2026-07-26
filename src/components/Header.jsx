import { Link, NavLink, useNavigate } from 'react-router-dom';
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
  const navigate = useNavigate();
  const [q, setQ] = useState('');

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
          <img src="/logo.png" alt="Coremega" className="brand-logo" />
        </Link>

        <form className="header-search" onSubmit={onSubmit} role="search">
          <Field
            type="search"
            placeholder="جستجوی بازی پلی‌استیشن یا ایکس‌باکس..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="جستجوی بازی"
          />
          <button type="submit" className="btn-accent">
            جستجو
          </button>
        </form>

        <nav className="header-nav" aria-label="منوی اصلی">
          <NavLink to="/" end className="nav-item">
            {({ isActive }) => (
              <>
                <SolarIcon name="home" active={isActive} />
                <span>خانه</span>
              </>
            )}
          </NavLink>
          {ENABLE_CART_AND_ORDERS ? (
            <NavLink to="/cart" className="nav-item cart-link">
              {({ isActive }) => (
                <>
                  <SolarIcon name="cart" active={isActive} />
                  <span>سبد</span>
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
                    <span>داشبورد</span>
                  </>
                )}
              </NavLink>
            ) : (
              <NavLink to="/auth" className="nav-item">
                {({ isActive }) => (
                  <>
                    <SolarIcon name="user" active={isActive} />
                    <span>ورود / ثبت‌نام</span>
                  </>
                )}
              </NavLink>
            ))}
        </nav>
      </div>
    </header>
  );
}
