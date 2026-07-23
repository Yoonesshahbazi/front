import { BrowserRouter, Routes, Route, Outlet, Navigate, Link } from 'react-router-dom';
import Header from './components/Header';
import { CartProvider } from './context/CartContext';
import { UserAuthProvider, useUserAuth } from './context/UserAuthContext';
import Home from './pages/Home';
import Search from './pages/Search';
import Games from './pages/Games';
import GameDetail from './pages/GameDetail';
import Cart from './pages/Cart';
import Auth from './pages/Auth';
import About from './pages/About';
import DashboardLayout from './pages/dashboard/DashboardLayout';
import DashboardHome from './pages/dashboard/DashboardHome';
import DashboardOrders from './pages/dashboard/DashboardOrders';
import DashboardPassword from './pages/dashboard/DashboardPassword';

function Toast() {
  const { notify, clearNotify } = useUserAuth();
  if (!notify) return null;
  return (
    <div className={`app-toast app-toast-${notify.type || 'success'}`} role="status">
      <span>{notify.message}</span>
      <button type="button" className="btn-ghost" onClick={clearNotify}>
        بستن
      </button>
    </div>
  );
}

function PublicLayout() {
  return (
    <div className="app-shell">
      <Header />
      <Toast />
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <span>Coremega</span>
        <span className="muted">مقایسه قیمت اکانت قانونی</span>
        <Link to="/about" className="footer-link">
          درباره ما و شفافیت درآمد
        </Link>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <UserAuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/games" element={<Games />} />
              <Route path="/game/:id" element={<GameDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/about" element={<About />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<DashboardHome />} />
                <Route path="orders" element={<DashboardOrders />} />
                <Route path="password" element={<DashboardPassword />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </UserAuthProvider>
  );
}
