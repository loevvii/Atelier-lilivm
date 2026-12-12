import { useEffect, useState } from 'react';
import { Container } from '@/components/storefront/container';
import { EmptyState } from '@/components/storefront/empty-state';
import { OrderReceipt } from '@/spa/components/order-receipt';
import { PageLoading } from '@/spa/components/page-loading';
import { useAuth } from '@/spa/context/auth';
import { Link, navigate } from '@/spa/router';
import { ApiError } from '@/spa/services/api';
import { getOrder } from '@/spa/services/orders';
import type { ApiOrder } from '@/spa/types';

export default function OrderConfirmationPage({
    orderNumber,
}: {
    orderNumber: string;
}) {
    const { user } = useAuth();
    const [order, setOrder] = useState<ApiOrder | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        if (!orderNumber) {
            setNotFound(true);
            setIsLoading(false);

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
                if (!active) {
                    return;
                }

                if (loadError instanceof ApiError && loadError.status === 404) {
                    setNotFound(true);
                } else {
                    setError(
                        loadError instanceof Error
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
    }, [orderNumber]);

    if (isLoading) {
        return <PageLoading message="Loading your order…" />;
    }

    if (notFound || (!order && !error)) {
        return (
            <Container className="py-12 lg:py-20">
                <div className="mx-auto max-w-3xl">
                    <EmptyState
                        title="We couldn't find that order."
                        description="The order may not belong to this account, or the confirmation link may be incomplete."
                        action={{
                            label: 'Go to your orders',
                            onClick: () => navigate('/account/orders'),
                        }}
                    />
                </div>
            </Container>
        );
    }

    if (error || !order) {
        return (
            <Container className="py-12 lg:py-20">
                <div className="mx-auto max-w-3xl">
                    <div className="border border-[#b06a54] bg-[#f7ece7] px-4 py-4 text-sm text-[#8a4b3a]">
                        {error ?? 'The order could not be loaded.'}
                    </div>
                </div>
            </Container>
        );
    }

    return (
        <Container className="py-12 lg:py-16">
            <div className="mx-auto max-w-4xl">
                <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                    Order confirmation
                </p>
                <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                    Order confirmed.
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-7 text-atelier-muted">
                    Your order has been saved by the Laravel API. This
                    demonstration does not process payment.
                </p>

                <div className="mt-8">
                    <OrderReceipt
                        order={order}
                        customerEmail={user?.email}
                    />
                </div>

                <div className="mt-6 flex flex-wrap gap-4 text-sm">
                    <Link
                        to="/account/orders"
                        className="border-b border-atelier-ink pb-1 text-atelier-ink"
                    >
                        View order history
                    </Link>
                    <Link
                        to="/shop"
                        className="text-atelier-muted hover:text-atelier-ink"
                    >
                        Continue shopping
                    </Link>
                </div>
            </div>
        </Container>
    );
}
