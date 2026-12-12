import { Head, router } from '@inertiajs/react';
import { useMemo } from 'react';
import { AccountLoading } from '@/components/account/account-loading';
import { AccountShell } from '@/components/account/account-shell';
import { OrderRow } from '@/components/account/order-row';
import { EmptyState } from '@/components/storefront/empty-state';
import { useRequireCustomer } from '@/hooks/use-require-customer';
import { readMockOrders } from '@/lib/mock-orders';

export default function AccountOrders() {
    const { customer, isLoading } = useRequireCustomer();
    const customerId = customer?.id ?? null;
    const orders = useMemo(
        () =>
            customerId
                ? readMockOrders().filter(
                      (order) => order.customerId === customerId,
                  )
                : [],
        [customerId],
    );

    if (isLoading || !customer) {
        return (
            <>
                <Head title="Order history" />
                <AccountLoading />
            </>
        );
    }

    return (
        <>
            <Head title="Order history" />
            <AccountShell customer={customer}>
                <section>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                        Order history
                    </p>
                    <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-atelier-ink sm:text-3xl">
                        Your orders.
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-7 text-atelier-muted">
                        These are simulated orders placed while signed in on
                        this device. Statuses are demo labels, not real
                        fulfillment updates.
                    </p>
                </section>

                {orders.length === 0 ? (
                    <div className="mt-8">
                        <EmptyState
                            title="No orders yet."
                            description="Orders placed while signed in will appear here."
                            action={{
                                label: 'Browse the shop',
                                onClick: () => router.visit('/shop'),
                            }}
                        />
                    </div>
                ) : (
                    <div className="mt-6 divide-y divide-atelier-border border-y border-atelier-border">
                        {orders.map((order) => (
                            <OrderRow key={order.id} order={order} />
                        ))}
                    </div>
                )}
            </AccountShell>
        </>
    );
}
