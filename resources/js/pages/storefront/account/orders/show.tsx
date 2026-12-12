import { Head, Link, router } from '@inertiajs/react';
import { useMemo } from 'react';
import { AccountLoading } from '@/components/account/account-loading';
import { AccountShell } from '@/components/account/account-shell';
import { OrderReceipt } from '@/components/orders/order-receipt';
import { EmptyState } from '@/components/storefront/empty-state';
import { useRequireCustomer } from '@/hooks/use-require-customer';
import { getMockOrder } from '@/lib/mock-orders';

type Props = {
    orderNumber: string;
};

export default function AccountOrderDetails({ orderNumber }: Props) {
    const { customer, isLoading } = useRequireCustomer();
    const order = useMemo(
        () => getMockOrder(orderNumber),
        [orderNumber],
    );

    if (isLoading || !customer) {
        return (
            <>
                <Head title="Order details" />
                <AccountLoading />
            </>
        );
    }

    if (!order || order.customerId !== customer.id) {
        return (
            <>
                <Head title="Order details" />
                <AccountShell customer={customer}>
                    <EmptyState
                        title="Order not available."
                        description="This order does not belong to your account, or it no longer exists."
                        action={{
                            label: 'Back to order history',
                            onClick: () => router.visit('/account/orders'),
                        }}
                    />
                </AccountShell>
            </>
        );
    }

    return (
        <>
            <Head title={`Order ${order.orderNumber}`} />
            <AccountShell customer={customer}>
                <div>
                    <Link
                        href="/account/orders"
                        className="text-[10px] uppercase tracking-[0.16em] text-atelier-muted transition-colors hover:text-atelier-ink"
                    >
                        Back to order history
                    </Link>
                    <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-atelier-ink sm:text-3xl">
                        Order details.
                    </h2>
                    <div className="mt-6">
                        <OrderReceipt order={order} />
                    </div>
                </div>
            </AccountShell>
        </>
    );
}
