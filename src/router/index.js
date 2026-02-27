import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/useAuthStore'

import HomePage from '../pages/HomePage.vue'
import ShopPage from '../pages/ShopPage.vue'
import ProductPage from '../pages/ProductPage.vue'
import CheckoutPage from '../pages/CheckoutPage.vue'
import OrderSuccessPage from '../pages/OrderSuccessPage.vue'
import OrdersPage from '../pages/OrdersPage.vue'
import OrderDetailPage from '../pages/OrderDetailPage.vue'
import WishlistPage from '../pages/WishlistPage.vue'
import LoginPage from '../pages/LoginPage.vue'
import RegisterPage from '../pages/RegisterPage.vue'
import AccountPage from '../pages/AccountPage.vue'
import AboutPage from '../pages/AboutPage.vue'
import PrivacyPage from '../pages/PrivacyPage.vue'
import BlogPage from '../pages/BlogPage.vue'
import ContactPage from '../pages/ContactPage.vue'
import FaqPage from '../pages/FaqPage.vue'
import ShippingReturnsPage from '../pages/ShippingReturnsPage.vue'
import ComparePage from '../pages/ComparePage.vue'
import CategoriesPage from '../pages/CategoriesPage.vue'
import CategoryPage from '../pages/CategoryPage.vue'
import AdminPage from '../pages/AdminPage.vue'
import SearchPage from '../pages/SearchPage.vue'
import TrackOrderPage from '../pages/TrackOrderPage.vue'
import InvoicePage from '../pages/InvoicePage.vue'
import TermsPage from '../pages/TermsPage.vue'
import NotFoundPage from '../pages/NotFoundPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomePage, meta: { titleKey: 'seo.home' } },
    { path: '/shop', component: ShopPage, meta: { titleKey: 'seo.shop' } },

    { path: '/search', component: SearchPage, meta: { titleKey: 'seo.search' } },
    { path: '/track-order', component: TrackOrderPage, meta: { titleKey: 'seo.trackOrder' } },
    { path: '/invoice/:id', component: InvoicePage, meta: { titleKey: 'seo.invoice' } },
    { path: '/categories', component: CategoriesPage, meta: { titleKey: 'seo.categories' } },
    { path: '/category/:id', component: CategoryPage, meta: { titleKey: 'seo.category' } },
    { path: '/product/:id', component: ProductPage, meta: { titleKey: 'seo.product' } },
    { path: '/wishlist', component: WishlistPage, meta: { titleKey: 'seo.wishlist' } },
    { path: '/compare', component: ComparePage, meta: { titleKey: 'seo.compare' } },

    { path: '/checkout', component: CheckoutPage, meta: { titleKey: 'seo.checkout' } },
    { path: '/order/success', component: OrderSuccessPage, meta: { titleKey: 'seo.orderSuccess' } },

    { path: '/auth/login', component: LoginPage, meta: { titleKey: 'seo.login', publicOnly: true } },
    { path: '/auth/register', component: RegisterPage, meta: { titleKey: 'seo.register', publicOnly: true } },
    { path: '/account', component: AccountPage, meta: { titleKey: 'seo.account', requiresAuth: true } },
    { path: '/admin', component: AdminPage, meta: { titleKey: 'seo.admin', requiresAuth: true } },
    { path: '/orders', component: OrdersPage, meta: { titleKey: 'seo.orders', requiresAuth: true } },
    { path: '/orders/:id', component: OrderDetailPage, meta: { titleKey: 'seo.orderDetail', requiresAuth: true } },

    { path: '/blog', component: BlogPage, meta: { titleKey: 'seo.blog' } },
    { path: '/about', component: AboutPage, meta: { titleKey: 'seo.about' } },
    { path: '/privacy', component: PrivacyPage, meta: { titleKey: 'seo.privacy' } },

    { path: '/contact', component: ContactPage, meta: { titleKey: 'seo.contact' } },
    { path: '/faq', component: FaqPage, meta: { titleKey: 'seo.faq' } },
    { path: '/shipping-returns', component: ShippingReturnsPage, meta: { titleKey: 'seo.shippingReturns' } },
    { path: '/terms', component: TermsPage, meta: { titleKey: 'seo.terms' } },

    { path: '/:pathMatch(.*)*', component: NotFoundPage, meta: { titleKey: 'seo.notFound' } }
  ],
  scrollBehavior() { return { top: 0 } }
})

router.beforeEach((to) => {
  // Pinia store works after app is created; still OK in router guards in Vue apps.
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isAuthed) {
    return { path: '/auth/login', query: { next: to.fullPath } }
  }
  if (to.meta.publicOnly && auth.isAuthed) {
    return { path: '/account' }
  }
  return true
})


export default router
