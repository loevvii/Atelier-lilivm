import { Head, Link, router } from '@inertiajs/react';
import { useMemo } from 'react';
import { AccountLoading } from '@/components/account/account-loading';
import { AccountShell } from '@/components/account/account-shell';
import { OrderRow } from '@/components/account/order-row';
import { EmptyState } from '@/components/storefront/empty-state';
import { useRequireCustomer } from '@/hooks/use-require-customer';
import { readMockOrders } from '@/lib/mock-orders';

export default function AccountOverview() {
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
                <Head title="Account" />
                <AccountLoading />
            </>
        );
    }

    const recentOrders = orders.slice(0, 3);
    const contactNumber = customer.contactNumber?.trim() || 'Not provided';

    return (
        <>
            <Head title="Account" />
            <AccountShell customer={customer}>
                <section>
                    <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                        Overview
                    </p>
                    <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-atelier-ink sm:text-3xl">
                        Welcome back.
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-7 text-atelier-muted">
                        This is a local demo account. Orders placed while signed
                        in are stored in this browser and appear here for the
                        portfolio walkthrough.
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
                                href="/account/orders"
                                className="text-[11px] tracking-[0.16em] text-atelier-muted uppercase transition-colors hover:text-atelier-ink"
                            >
                                View all orders
                            </Link>
                        ) : null}
                    </div>

                    {recentOrders.length > 0 ? (
                        <div className="mt-4 divide-y divide-atelier-border border-y border-atelier-border">
                            {recentOrders.map((order) => (
                                <OrderRow key={order.id} order={order} />
                            ))}
                        </div>
                    ) : (
                        <div className="mt-4">
                            <EmptyState
                                title="No orders yet."
                                description="Orders placed while signed in will appear here. Guest orders stay linked to their confirmation page only."
                                action={{
                                    label: 'Browse the shop',
                                    onClick: () => router.visit('/shop'),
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
                            href="/account/details"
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
                                {customer.name}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                                Email
                            </dt>
                            <dd className="mt-1 text-sm break-all text-atelier-ink">
                                {customer.email}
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
            </AccountShell>
        </>
    );
}
