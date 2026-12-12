import { useEffect } from 'react';
import { AdminLayout } from '@/spa/admin/admin-layout';
import AdminCategoriesPage from '@/spa/admin/pages/categories';
import AdminDashboardPage from '@/spa/admin/pages/dashboard';
import AdminInventoryPage from '@/spa/admin/pages/inventory';
import AdminOrdersPage from '@/spa/admin/pages/orders/index';
import AdminOrderShowPage from '@/spa/admin/pages/orders/show';
import AdminProductCreatePage from '@/spa/admin/pages/products/create';
import AdminProductEditPage from '@/spa/admin/pages/products/edit';
import AdminProductsPage from '@/spa/admin/pages/products/index';
import { SiteFooter } from '@/spa/components/site-footer';
import { SiteHeader } from '@/spa/components/site-header';
import AboutPage from '@/spa/pages/about';
import AccountDetailsPage from '@/spa/pages/account-details';
import AccountOrderPage from '@/spa/pages/account-order';
import AccountOrdersPage from '@/spa/pages/account-orders';
import AccountPage from '@/spa/pages/account';
import CartPage from '@/spa/pages/cart';
import CheckoutPage from '@/spa/pages/checkout';
import CollectionPage from '@/spa/pages/collection';
import ContactPage from '@/spa/pages/contact';
import FaqPage from '@/spa/pages/faq';
import HomePage from '@/spa/pages/home';
import LoginPage from '@/spa/pages/login';
import NotFoundPage from '@/spa/pages/not-found';
import OrderConfirmationPage from '@/spa/pages/order-confirmation';
import ProductPage from '@/spa/pages/product';
import RegisterPage from '@/spa/pages/register';
import ShopPage from '@/spa/pages/shop';
import { RequireAdmin, RequireAuth, useHashLocation } from '@/spa/router';

export default function App() {
    const location = useHashLocation();
    const segments = location.path.split('/').filter(Boolean);

    useEffect(() => {
        document.title = 'Atelier Lilivm';
        window.scrollTo(0, 0);
    }, [location.path]);

    if (segments[0] === 'admin') {
        let adminPage = <NotFoundPage />;

        if (location.path === '/admin') {
            adminPage = <AdminDashboardPage />;
        } else if (location.path === '/admin/products') {
            adminPage = <AdminProductsPage />;
        } else if (location.path === '/admin/products/create') {
            adminPage = <AdminProductCreatePage />;
        } else if (
            segments[1] === 'products' &&
            segments[2] &&
            segments[3] === 'edit'
        ) {
            adminPage = <AdminProductEditPage slug={segments[2]} />;
        } else if (location.path === '/admin/categories') {
            adminPage = <AdminCategoriesPage />;
        } else if (location.path === '/admin/inventory') {
            adminPage = <AdminInventoryPage />;
        } else if (location.path === '/admin/orders') {
            adminPage = <AdminOrdersPage />;
        } else if (segments[1] === 'orders' && segments[2]) {
            adminPage = <AdminOrderShowPage orderNumber={segments[2]} />;
        }

        return (
            <RequireAdmin>
                <AdminLayout>{adminPage}</AdminLayout>
            </RequireAdmin>
        );
    }

    let page = <NotFoundPage />;

    if (location.path === '/') {
        page = <HomePage />;
    } else if (location.path === '/shop') {
        page = <ShopPage />;
    } else if (segments[0] === 'shop' && segments[1]) {
        page = <ProductPage slug={segments[1]} />;
    } else if (segments[0] === 'collections' && segments[1]) {
        page = <CollectionPage slug={segments[1]} />;
    } else if (location.path === '/about') {
        page = <AboutPage />;
    } else if (location.path === '/contact') {
        page = <ContactPage />;
    } else if (location.path === '/faq') {
        page = <FaqPage />;
    } else if (location.path === '/cart') {
        page = (
            <RequireAuth>
                <CartPage />
            </RequireAuth>
        );
    } else if (location.path === '/checkout') {
        page = (
            <RequireAuth>
                <CheckoutPage />
            </RequireAuth>
        );
    } else if (location.path === '/order-confirmation') {
        page = (
            <RequireAuth>
                <OrderConfirmationPage
                    orderNumber={location.query.get('order') ?? ''}
                />
            </RequireAuth>
        );
    } else if (location.path === '/account/login') {
        page = <LoginPage />;
    } else if (location.path === '/account/register') {
        page = <RegisterPage />;
    } else if (location.path === '/account') {
        page = (
            <RequireAuth>
                <AccountPage />
            </RequireAuth>
        );
    } else if (location.path === '/account/orders') {
        page = (
            <RequireAuth>
                <AccountOrdersPage />
            </RequireAuth>
        );
    } else if (
        segments[0] === 'account' &&
        segments[1] === 'orders' &&
        segments[2]
    ) {
        page = (
            <RequireAuth>
                <AccountOrderPage orderNumber={segments[2]} />
            </RequireAuth>
        );
    } else if (location.path === '/account/details') {
        page = (
            <RequireAuth>
                <AccountDetailsPage />
            </RequireAuth>
        );
    }

    return (
        <div className="min-h-screen bg-atelier-bg font-storefront text-atelier-ink">
            <SiteHeader />
            <main className="min-h-[60vh]">{page}</main>
            <SiteFooter />
        </div>
    );
}
