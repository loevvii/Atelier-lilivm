import { Head, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { OrderReceipt } from '@/components/orders/order-receipt';
import { Container } from '@/components/storefront/container';
import { EmptyState } from '@/components/storefront/empty-state';
import { getMockOrder } from '@/lib/mock-orders';
import type { MockOrder } from '@/types';

export default function OrderConfirmation() {
    const page = usePage();
    const query = page.url.split('?')[1] ?? '';
    const orderNumber = new URLSearchParams(query).get('order');
    const [order, setOrder] = useState<MockOrder | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        setOrder(orderNumber ? getMockOrder(orderNumber) : null);
        setIsLoading(false);
    }, [orderNumber]);

    return (
        <>
            <Head title="Order confirmation" />

            <section className="border-b border-atelier-border">
                <Container className="py-12 lg:py-16">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                        Order confirmation
                    </p>
                    <h1 className="mt-3 max-w-2xl text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                        {isLoading
                            ? 'Loading your order.'
                            : order
                              ? 'Order confirmed.'
                              : 'Order not found.'}
                    </h1>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-atelier-muted">
                        {isLoading
                            ? 'Retrieving your simulated order from this device.'
                            : order
                              ? 'Your order has been saved locally. This demonstration does not process payment or change inventory.'
                              : 'The confirmation link may be incomplete, or the order was saved on another device.'}
                    </p>
                </Container>
            </section>

            <section>
                <Container className="py-10 lg:py-14">
                    {isLoading ? (
                        <div className="border border-atelier-border bg-atelier-surface px-6 py-16 text-center text-sm text-atelier-muted">
                            Loading order details…
                        </div>
                    ) : order ? (
                        <OrderReceipt order={order} />
                    ) : (
                        <EmptyState
                            title="We couldn't find that order."
                            description="Return to the shop to start a new order. If you just completed checkout, refresh the page and try the confirmation link again."
                            action={{
                                label: 'Return to the shop',
                                onClick: () => router.visit('/shop'),
                            }}
                        />
                    )}
                </Container>
            </section>
        </>
    );
}
