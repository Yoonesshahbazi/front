/**
 * Feature flags — storefront.
 *
 * CART / ORDERS (in-app checkout) — OFF for affiliate / productUrl flow.
 *
 * Kept intact: Cart.jsx, CartContext, DashboardOrders.jsx, userApi orders.
 *
 * Restore checklist:
 *   1) Set ENABLE_CART_AND_ORDERS = true
 *   2) Uncomment blocks marked RESTORE_CART_ORDERS in:
 *        - pages/GameDetail.jsx (imports + detail-cta)
 *        - pages/dashboard/DashboardLayout.jsx (سفارشات nav)
 *        - pages/dashboard/DashboardHome.jsx (redirect to orders)
 *   3) Redeploy front
 *
 * Also gated by this flag (no uncomment needed): Header cart, GameCard سفارش,
 * App routes /cart + /dashboard/orders, Auth pending-order.
 */
export const ENABLE_CART_AND_ORDERS = false;

/**
 * When true, «مشاهده در فروشگاه» redirects guests to /auth first.
 * Temporarily OFF so store entry works without signup (growth experiment).
 * Set true to restore attributed-only outbound clicks.
 */
export const REQUIRE_LOGIN_FOR_STORE = false;
