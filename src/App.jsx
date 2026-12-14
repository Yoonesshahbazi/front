import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Outlet, Navigate, Link } from 'react-router-dom';
import Header from './components/Header';
import { CartProvider } from './context/CartContext';
import { UserAuthProvider, useUserAuth } from './context/UserAuthContext';
import Home from './pages/Home';
import Blog from './pages/Blog';
import SolarIcon from './components/SolarIcon';
import Snackbar from './components/Snackbar';
import ReferralCapture from './components/ReferralCapture';
import AnalyticsRouteTracker from './components/AnalyticsRouteTracker';
import SeoStaticCleanup from './components/SeoStaticCleanup';
import BlurClickFocus from './components/BlurClickFocus';
import ScrollToTop from './components/ScrollToTop';
import { RouteFallback } from './components/PageSkeletons';
import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_MAILTO,
  CONTACT_HOURS,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  SUPPORT_TELEGRAM_HANDLE,
  SUPPORT_TELEGRAM_URL,
  TELEGRAM_URL,
} from './constants/social';
import { ENABLE_CART_AND_ORDERS } from './constants/features';
import { flushFailedOutbound } from './utils/trackOutbound';

const Search = lazy(() => import('./pages/Search'));
const Games = lazy(() => import('./pages/Games'));
const Store = lazy(() => import('./pages/Store'));
const GameDetail = lazy(() => import('./pages/GameDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Auth = lazy(() => import('./pages/Auth'));
const About = lazy(() => import('./pages/About'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const Contact = lazy(() => import('./pages/Contact'));
const Partners = lazy(() => import('./pages/Partners'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const PsAccountCapacities = lazy(() => import('./pages/guides/PsAccountCapacities'));
const LegalPsAccounts = lazy(() => import('./pages/guides/LegalPsAccounts'));
const Gta6Landing = lazy(() => import('./pages/landing/Gta6Landing'));
const KharidAccountPs5 = lazy(() => import('./pages/guides/KharidAccountPs5'));
const Fc27Guide = lazy(() => import('./pages/guides/Fc27Guide'));
const SupportPage = lazy(() => import('./pages/support/SupportPage'));
const SupportConversations = lazy(() => import('./pages/support/SupportConversations'));
const SupportNew = lazy(() => import('./pages/support/SupportNew'));
const SupportThread = lazy(() => import('./pages/support/SupportThread'));
const DashboardLayout = lazy(() => import('./pages/dashboard/DashboardLayout'));
const DashboardHome = lazy(() => import('./pages/dashboard/DashboardHome'));
const DashboardOrders = lazy(() => import('./pages/dashboard/DashboardOrders'));
const DashboardPassword = lazy(() => import('./pages/dashboard/DashboardPassword'));

// Local visual POC only. Vite strips this branch from the production bundle.
const GearPreview = import.meta.env.DEV
  ? lazy(() => import('./gear-preview/GearPreview.jsx'))
  : null;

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
      <BlurClickFocus />
      <ReferralCapture />
      <Header />
      <ToastHost />
      <main className="app-main">
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <footer className="site-footer">
        <div className="footer-brand">
          <span>Coremega</span>
          <span className="muted">شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی</span>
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
          <Link to="/partners" className="footer-link footer-link-icon">
            <SolarIcon name="heart" size={18} />
            <span>همکاری با ما</span>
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
          <Link to="/contact" className="footer-link footer-link-icon">
            <SolarIcon name="info" size={18} />
            <span>تماس با ما</span>
          </Link>
          <Link to="/terms" className="footer-link footer-link-icon">
            <SolarIcon name="terms" size={18} />
            <span>قوانین و مقررات</span>
          </Link>
        </nav>
        <address className="footer-contact">
          <a href={CONTACT_PHONE_TEL} dir="ltr" data-latin-digits>
            {CONTACT_PHONE_DISPLAY}
          </a>
          <a href={CONTACT_EMAIL_MAILTO} dir="ltr" data-latin-digits>
            {CONTACT_EMAIL}
          </a>
          <a href={SUPPORT_TELEGRAM_URL} target="_blank" rel="noreferrer" dir="ltr" data-latin-digits>
            {SUPPORT_TELEGRAM_HANDLE}
          </a>
          <Link to="/support">تیکت پشتیبانی</Link>
          <span>{CONTACT_HOURS}</span>
        </address>
        <nav className="footer-legal" aria-label="قانونی">
          <Link to="/guides/kharid-account-ps5">خرید اکانت PS5</Link>
          <Link to="/game/ps-ea-fc-27">فیفا ۲۷</Link>
          <Link to="/guides/ps-account-capacities">ظرفیت ۱٬ ۲٬ ۳</Link>
          <Link to="/guides/legal-ps-accounts">اکانت قانونی</Link>
          <Link to="/game/ps-gta6">جی‌تی‌ای ۶</Link>
          <Link to="/privacy">حریم خصوصی</Link>
        </nav>
      </footer>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    void flushFailedOutbound();
  }, []);
  return (
    <UserAuthProvider>
      {/* CartProvider stays mounted so dormant cart code never crashes if touched. */}
      <CartProvider>
        <BrowserRouter>
          <ScrollToTop />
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
              <Route path="/store/:id" element={<Store />} />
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
              <Route path="/landing/gta6" element={<Gta6Landing />} />
              <Route path="/landing/gta-6" element={<Navigate to="/landing/gta6" replace />} />
              <Route path="/landing/gta-vi" element={<Navigate to="/landing/gta6" replace />} />
              <Route path="/guides/gta-6" element={<Navigate to="/landing/gta6" replace />} />
              <Route path="/guides/gta6" element={<Navigate to="/landing/gta6" replace />} />
              <Route path="/guides/gta-vi" element={<Navigate to="/landing/gta6" replace />} />
              <Route
                path="/guides/kharid-account-ps5"
                element={<KharidAccountPs5 />}
              />
              <Route
                path="/guides/ps5"
                element={<Navigate to="/guides/kharid-account-ps5" replace />}
              />
              <Route
                path="/kharid-account-ps5"
                element={<Navigate to="/guides/kharid-account-ps5" replace />}
              />
              <Route path="/guides/fc-27" element={<Fc27Guide />} />
              <Route path="/guides/fifa" element={<Navigate to="/guides/fc-27" replace />} />
              <Route path="/guides/fifa-27" element={<Navigate to="/guides/fc-27" replace />} />
              <Route path="/guides/fc27" element={<Navigate to="/guides/fc-27" replace />} />
              <Route path="/fifa" element={<Navigate to="/game/ps-ea-fc-27" replace />} />
              <Route path="/fifa-27" element={<Navigate to="/game/ps-ea-fc-27" replace />} />
              <Route path="/fc27" element={<Navigate to="/game/ps-ea-fc-27" replace />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/support" element={<SupportPage />} />
              <Route path="/support/conversations" element={<SupportConversations />} />
              <Route path="/support/new" element={<SupportNew />} />
              <Route path="/support/:id" element={<SupportThread />} />
              <Route path="/partners" element={<Partners />} />
              <Route path="/auth" element={<Auth />} />
              {GearPreview ? (
                <Route path="/gear-preview/*" element={<GearPreview />} />
              ) : null}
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
