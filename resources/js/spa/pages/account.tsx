import { useEffect, useState } from 'react';
import { AccountLayout } from '@/spa/components/account-layout';
import { EmptyState } from '@/components/storefront/empty-state';
import { OrderRow } from '@/spa/components/order-row';
import { PageLoading } from '@/spa/components/page-loading';
import { useAuth } from '@/spa/context/auth';
import { Link, navigate } from '@/spa/router';
import { getOrders } from '@/spa/services/orders';
import type { ApiOrder } from '@/spa/types';

export default function AccountPage() {
    const { user } = useAuth();
    const [orders, setOrders] = useState<ApiOrder[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!user) {
            return;
        }

        let active = true;
        setIsLoading(true);

        getOrders()
            .then((page) => {
                if (active) {
                    setOrders(page.data);
                    setError(null);
                }
            })
            .catch((loadError: unknown) => {
                if (active) {
                    setError(
                        loadError instanceof Error
                            ? loadError.message
                            : 'Orders could not be loaded.',
                    );
                }
            })
            .finally(() => {
                if (active) {
                    setIsLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, [user]);

    if (!user) {
        return <PageLoading message="Loading your account…" />;
    }

    const recentOrders = orders.slice(0, 3);
    const contactNumber = user.contact_number?.trim() || 'Not provided';

    return (
        <AccountLayout>
            <section>
                <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                    Overview
                </p>
                <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-atelier-ink sm:text-3xl">
                    Welcome back.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-atelier-muted">
                    Your cart and orders are stored in your Laravel account.
                    This storefront uses a simulated checkout for the portfolio
                    demo.
                </p>
            </section>

            <section className="mt-10">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                            Recent orders
                        </p>
                        <h2 className="mt-2 text-xl font-medium text-atelier-ink">
                            Your latest orders.
                        </h2>
                    </div>
                    {orders.length > 0 ? (
                        <Link
                            to="/account/orders"
                            className="text-[11px] tracking-[0.16em] text-atelier-muted uppercase transition-colors hover:text-atelier-ink"
                        >
                            View all orders
                        </Link>
                    ) : null}
                </div>

                {isLoading ? (
                    <div className="mt-4 border border-atelier-border bg-atelier-surface px-6 py-10 text-center text-sm text-atelier-muted">
                        Loading recent orders…
                    </div>
                ) : error ? (
                    <div className="mt-4 border border-[#b06a54] bg-[#f7ece7] px-4 py-3 text-sm text-[#8a4b3a]">
                        {error}
                    </div>
                ) : recentOrders.length > 0 ? (
                    <div className="mt-4 divide-y divide-atelier-border border-y border-atelier-border">
                        {recentOrders.map((order) => (
                            <OrderRow key={order.id} order={order} />
                        ))}
                    </div>
                ) : (
                    <div className="mt-4">
                        <EmptyState
                            title="No orders yet."
                            description="Orders placed while signed in will appear here."
                            action={{
                                label: 'Browse the shop',
                                onClick: () => navigate('/shop'),
                            }}
                        />
                    </div>
                )}
            </section>

            <section className="mt-10 border-t border-atelier-border pt-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                            Account information
                        </p>
                        <h2 className="mt-2 text-xl font-medium text-atelier-ink">
                            Your details.
                        </h2>
                    </div>
                    <Link
                        to="/account/details"
                        className="text-[11px] tracking-[0.16em] text-atelier-muted uppercase transition-colors hover:text-atelier-ink"
                    >
                        Edit details
                    </Link>
                </div>

                <dl className="mt-4 grid gap-4 sm:grid-cols-3">
                    <div>
                        <dt className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                            Name
                        </dt>
                        <dd className="mt-1 text-sm text-atelier-ink">
                            {user.name}
                        </dd>
                    </div>
                    <div>
                        <dt className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                            Email
                        </dt>
                        <dd className="mt-1 text-sm break-all text-atelier-ink">
                            {user.email}
                        </dd>
                    </div>
                    <div>
                        <dt className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                            Contact number
                        </dt>
                        <dd className="mt-1 text-sm text-atelier-ink">
                            {contactNumber}
                        </dd>
                    </div>
                </dl>
            </section>
        </AccountLayout>
    );
}
