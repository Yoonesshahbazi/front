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
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Contact from './pages/Contact';
import Partners from './pages/Partners';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import PsAccountCapacities from './pages/guides/PsAccountCapacities';
import LegalPsAccounts from './pages/guides/LegalPsAccounts';
import DashboardLayout from './pages/dashboard/DashboardLayout';
import DashboardHome from './pages/dashboard/DashboardHome';
import DashboardOrders from './pages/dashboard/DashboardOrders';
import DashboardPassword from './pages/dashboard/DashboardPassword';
import SolarIcon from './components/SolarIcon';
import Snackbar from './components/Snackbar';
import ReferralCapture from './components/ReferralCapture';
import AnalyticsRouteTracker from './components/AnalyticsRouteTracker';
import SeoStaticCleanup from './components/SeoStaticCleanup';
import { TELEGRAM_URL } from './constants/social';
import { ENABLE_CART_AND_ORDERS } from './constants/features';

function ToastHost() {
  const { notify, clearNotify } = useUserAuth();
  if (!notify?.message) return null;
  return (
    <div className="cm-snackbar-host">
      <Snackbar
        message={notify.message}
        type={notify.type || 'success'}
        onClose={clearNotify}
      />
    </div>
  );
}

function PublicLayout() {
  return (
    <div className="app-shell">
      <SeoStaticCleanup />
      <ReferralCapture />
      <Header />
      <ToastHost />
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="footer-brand">
          <span>Coremega</span>
          <span className="muted">مقایسه قیمت اکانت قانونی</span>
        </div>
        <nav className="footer-nav" aria-label="فوتر">
          <Link to="/" className="footer-link footer-link-icon">
            <SolarIcon name="home" size={18} />
            <span>خانه</span>
          </Link>
          <Link to="/games" className="footer-link footer-link-icon">
            <SolarIcon name="games" size={18} />
            <span>آنلاین</span>
          </Link>
          <Link to="/games/physical" className="footer-link footer-link-icon">
            <SolarIcon name="shop" size={18} />
            <span>حضوری</span>
          </Link>
          <Link to="/blog" className="footer-link footer-link-icon">
            <SolarIcon name="blog" size={18} />
            <span>بلاگ</span>
          </Link>
          <Link to="/about" className="footer-link footer-link-icon">
            <SolarIcon name="about" size={18} />
            <span>درباره ما</span>
          </Link>
          <a
            href={TELEGRAM_URL}
            className="footer-link footer-link-icon"
            target="_blank"
            rel="noreferrer"
          >
            <SolarIcon name="telegram" size={18} />
            <span>تلگرام</span>
          </a>
        </nav>
        <nav className="footer-legal" aria-label="قانونی">
          <Link to="/guides/ps-account-capacities">ظرفیت ۱٬ ۲٬ ۳</Link>
          <Link to="/guides/legal-ps-accounts">اکانت قانونی</Link>
          <Link to="/contact">تماس</Link>
          <Link to="/privacy">حریم خصوصی</Link>
          <Link to="/terms">قوانین</Link>
          <Link to="/partners">همکاری فروشگاه</Link>
        </nav>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <UserAuthProvider>
      {/* CartProvider stays mounted so dormant cart code never crashes if touched. */}
      <CartProvider>
        <BrowserRouter>
          <AnalyticsRouteTracker />
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/games" element={<Games storeKind="online" />} />
              <Route
                path="/games/physical"
                element={<Games storeKind="physical" />}
              />
              <Route path="/game/:id" element={<GameDetail />} />
              <Route
                path="/cart"
                element={
                  ENABLE_CART_AND_ORDERS ? <Cart /> : <Navigate to="/" replace />
                }
              />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/about" element={<About />} />
              <Route
                path="/guides/ps-account-capacities"
                element={<PsAccountCapacities />}
              />
              <Route
                path="/guides/legal-ps-accounts"
                element={<LegalPsAccounts />}
              />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/partners" element={<Partners />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<DashboardHome />} />
                <Route
                  path="orders"
                  element={
                    ENABLE_CART_AND_ORDERS ? (
                      <DashboardOrders />
                    ) : (
                      <Navigate to="/dashboard/password" replace />
                    )
                  }
                />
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
