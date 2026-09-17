import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useUserAuth } from '../../context/UserAuthContext';
import SolarIcon from '../../components/SolarIconAll';
import ConfirmDialog from '../../components/ConfirmDialog';
import { GenericPageSkeleton } from '../../components/PageSkeletons';
/* RESTORE_CART_ORDERS:
import { ENABLE_CART_AND_ORDERS } from '../../constants/features';
*/

function toFaDigits(value) {
  return String(value ?? '').replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

export default function DashboardLayout() {
  const { user, logout, isAuthenticated, loading } = useUserAuth();
  const navigate = useNavigate();
  const [confirmOut, setConfirmOut] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate('/auth?next=/dashboard', { replace: true });
    }
  }, [loading, isAuthenticated, navigate]);

  if (loading) {
    return (
      <div className="page dashboard-page">
        <GenericPageSkeleton />
      </div>
    );
  }
  if (!isAuthenticated) return null;

  const onConfirmLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      navigate('/');
    } finally {
      setLoggingOut(false);
      setConfirmOut(false);
    }
  };

  const avatar = user?.avatar || '/avatars/avatar-01.png';
  const phone = user?.phone || '';
  const displayName =
    [user?.firstName || user?.first_name, user?.lastName || user?.last_name]
      .filter(Boolean)
      .join(' ') || user?.username;

  return (
    <div className="page dashboard-page">
      <header className="dashboard-head">
        <div className="dashboard-head-user">
          <div className="dash-avatar-ring dash-avatar-ring--sm">
            <img src={avatar} alt="" className="dash-avatar" width={48} height={48} />
          </div>
          <div className="dashboard-head-copy">
            <p className="dashboard-head-kicker">حساب کاربری</p>
            <h1>{displayName || 'داشبورد'}</h1>
            <p className="muted dashboard-head-meta">
              {phone ? `${toFaDigits(phone)} · ` : ''}@{user?.username}
            </p>
          </div>
        </div>
      </header>

      <div className="dashboard-layout">
        <aside className="dashboard-nav" aria-label="منوی داشبورد">
          <NavLink to="/dashboard" end className="dashboard-nav-link">
            {({ isActive }) => (
              <>
                <SolarIcon name="invite" active={isActive} size={18} />
                <span>پروفایل و دعوت</span>
              </>
            )}
          </NavLink>
          {/*
            RESTORE_CART_ORDERS — dashboard orders nav:
          {ENABLE_CART_AND_ORDERS ? (
            <NavLink to="/dashboard/orders" className="dashboard-nav-link">
              {({ isActive }) => (
                <>
                  <SolarIcon name="orders" active={isActive} size={18} />
                  <span>سفارشات</span>
                </>
              )}
            </NavLink>
          ) : null}
          */}
          <NavLink to="/dashboard/password" className="dashboard-nav-link">
            {({ isActive }) => (
              <>
                <SolarIcon name="password" active={isActive} size={18} />
                <span>ویرایش رمز</span>
              </>
            )}
          </NavLink>
          <button
            type="button"
            className="dashboard-nav-link dashboard-nav-button dashboard-nav-logout"
            onClick={() => setConfirmOut(true)}
          >
            <SolarIcon name="logout" size={18} />
            <span>خروج از سایت</span>
          </button>
        </aside>
        <section className="dashboard-content">
          <Outlet />
        </section>
      </div>

      <ConfirmDialog
        open={confirmOut}
        title="آیا از این کار مطمئن هستید؟"
        description="با خروج، برای دسترسی دوباره باید وارد حساب شوید."
        confirmLabel="بله"
        cancelLabel="خیر"
        busy={loggingOut}
        onCancel={() => {
          if (!loggingOut) setConfirmOut(false);
        }}
        onConfirm={onConfirmLogout}
      />
    </div>
  );
}
