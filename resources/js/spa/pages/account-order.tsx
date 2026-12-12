import { useEffect, useState } from 'react';
import { AccountLayout } from '@/spa/components/account-layout';
import { EmptyState } from '@/components/storefront/empty-state';
import { OrderReceipt } from '@/spa/components/order-receipt';
import { PageLoading } from '@/spa/components/page-loading';
import { useAuth } from '@/spa/context/auth';
import { Link, navigate } from '@/spa/router';
import { ApiError } from '@/spa/services/api';
import { getOrder } from '@/spa/services/orders';
import type { ApiOrder } from '@/spa/types';

export default function AccountOrderPage({
    orderNumber,
}: {
    orderNumber: string;
}) {
    const { user } = useAuth();
    const [order, setOrder] = useState<ApiOrder | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!user) {
            return;
        }

        let active = true;
        setIsLoading(true);

        getOrder(orderNumber)
            .then((loadedOrder) => {
                if (active) {
                    setOrder(loadedOrder);
                    setError(null);
                }
            })
            .catch((loadError: unknown) => {
                if (active) {
                    setError(
                        loadError instanceof ApiError &&
                            loadError.status === 404
                            ? 'This order does not belong to your account, or it no longer exists.'
                            : loadError instanceof Error
                              ? loadError.message
                              : 'The order could not be loaded.',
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
    }, [orderNumber, user]);

    if (!user) {
        return <PageLoading message="Loading your account…" />;
    }

    return (
        <AccountLayout>
            <Link
                to="/account/orders"
                className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase transition-colors hover:text-atelier-ink"
            >
                Back to order history
            </Link>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-atelier-ink sm:text-3xl">
                Order details.
            </h2>

            {isLoading ? (
                <div className="mt-6 border border-atelier-border bg-atelier-surface px-6 py-10 text-center text-sm text-atelier-muted">
                    Loading order…
                </div>
            ) : error || !order ? (
                <div className="mt-6">
                    <EmptyState
                        title="Order not available."
                        description={
                            error ??
                            'This order could not be found for this account.'
                        }
                        action={{
                            label: 'Back to order history',
                            onClick: () => navigate('/account/orders'),
                        }}
                    />
                </div>
            ) : (
                <div className="mt-6">
                    <OrderReceipt order={order} customerEmail={user.email} />
                </div>
            )}
        </AccountLayout>
    );
}
