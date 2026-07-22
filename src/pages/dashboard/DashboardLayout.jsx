import { useEffect } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useUserAuth } from '../../context/UserAuthContext';

export default function DashboardLayout() {
  const { user, logout, isAuthenticated, loading } = useUserAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate('/auth?next=/dashboard', { replace: true });
    }
  }, [loading, isAuthenticated, navigate]);

  if (loading) return <p className="muted">در حال بارگذاری...</p>;
  if (!isAuthenticated) return null;

  const onLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="page dashboard-page">
      <div className="dashboard-head">
        <div>
          <h1>داشبورد</h1>
          <p className="muted">
            {user?.firstName || user?.first_name} {user?.lastName || user?.last_name} · @
            {user?.username}
          </p>
        </div>
        <Link to="/" className="btn-ghost">
          بازگشت به فروشگاه
        </Link>
      </div>

      <div className="dashboard-layout">
        <aside className="dashboard-nav">
          <NavLink to="/dashboard/orders">سفارشات</NavLink>
          <NavLink to="/dashboard/password">ویرایش پروفایل (رمز)</NavLink>
          <button type="button" className="btn-ghost" onClick={onLogout}>
            خروج از سایت
          </button>
        </aside>
        <section className="dashboard-content">
          <Outlet />
        </section>
      </div>
    </div>
  );
}
