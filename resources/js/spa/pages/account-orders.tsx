import { useEffect, useState } from 'react';
import { AccountLayout } from '@/spa/components/account-layout';
import { EmptyState } from '@/components/storefront/empty-state';
import { OrderRow } from '@/spa/components/order-row';
import { Pagination } from '@/spa/components/pagination';
import { PageLoading } from '@/spa/components/page-loading';
import { useAuth } from '@/spa/context/auth';
import { navigate } from '@/spa/router';
import { getOrders } from '@/spa/services/orders';
import type { ApiOrder, Paginated } from '@/spa/types';

export default function AccountOrdersPage() {
    const { user } = useAuth();
    const [orders, setOrders] = useState<ApiOrder[]>([]);
    const [meta, setMeta] = useState<Paginated<ApiOrder>['meta'] | null>(null);
    const [page, setPage] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!user) {
            return;
        }

        let active = true;
        setIsLoading(true);

        getOrders(page)
            .then((result) => {
                if (active) {
                    setOrders(result.data);
                    setMeta(result.meta);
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
    }, [user, page]);

    if (!user) {
        return <PageLoading message="Loading your account…" />;
    }

    return (
        <AccountLayout>
            <section>
                <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                    Order history
                </p>
                <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-atelier-ink sm:text-3xl">
                    Your orders.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-atelier-muted">
                    Orders are retrieved from your Laravel account. Statuses are
                    simulated demo labels, not real fulfillment updates.
                </p>
            </section>

            {isLoading ? (
                <div className="mt-8 border border-atelier-border bg-atelier-surface px-6 py-10 text-center text-sm text-atelier-muted">
                    Loading orders…
                </div>
            ) : error ? (
                <div className="mt-8 border border-[#b06a54] bg-[#f7ece7] px-4 py-3 text-sm text-[#8a4b3a]">
                    {error}
                </div>
            ) : orders.length === 0 ? (
                <div className="mt-8">
                    <EmptyState
                        title="No orders yet."
                        description="Orders placed while signed in will appear here."
                        action={{
                            label: 'Browse the shop',
                            onClick: () => navigate('/shop'),
                        }}
                    />
                </div>
            ) : (
                <>
                    <div className="mt-6 divide-y divide-atelier-border border-y border-atelier-border">
                        {orders.map((order) => (
                            <OrderRow key={order.id} order={order} />
                        ))}
                    </div>
                    {meta ? (
                        <Pagination
                            page={meta.current_page}
                            lastPage={meta.last_page}
                            onPageChange={setPage}
                        />
                    ) : null}
                </>
            )}
        </AccountLayout>
    );
}
