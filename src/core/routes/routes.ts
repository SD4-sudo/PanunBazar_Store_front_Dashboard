export const APP_ROUTES = {
  PUBLIC: {
    HOME: '/',
    CONTACT: '/contact',
  },
  AUTH: {
    LOGIN: '/login',
    REGISTER: '/register',
    SELECT_STORE: '/select-store',
  },
  DASHBOARD: {
    ROOT: '/dashboard',
    // Store Module Routes
    STORE: {
      TEMPLATES: '/dashboard/store/templates',
      MY_STORE: '/dashboard/store/my-store',
      PREVIEW: '/dashboard/store/preview',
    },
    // Order Module Routes
    ORDERS: '/dashboard/orders',
    ADD_ORDER: '/dashboard/orders/add',
    // Product Module Routes
    PRODUCTS: '/dashboard/products',
    ADD_PRODUCT: '/dashboard/products/add',
  }
} as const;

// Optional: You can also export types if needed for highly strict prop typing later
export type AppRoute = typeof APP_ROUTES;