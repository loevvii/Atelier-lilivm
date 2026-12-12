import { useEffect, useState } from 'react';
import { formatDate, formatPrice } from '@/lib/format';
import { Link } from '@/spa/router';
import {
    AdminErrorState,
    AdminLoading,
    AdminPageHeader,
    AdminStatCard,
    AdminStatusBadge,
} from '@/spa/admin/components/admin-ui';
import type { AdminDashboard } from '@/spa/admin/types';
import { getAdminDashboard } from '@/spa/services/admin';

export default function AdminDashboardPage() {
    const [dashboard, setDashboard] = useState<AdminDashboard | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        let active = true;

        setLoading(true);
        setError(null);

        getAdminDashboard()
            .then((data) => {
                if (active) {
                    setDashboard(data);
                }
            })
            .catch((requestError: unknown) => {
                if (active) {
                    setError(
                        requestError instanceof Error
                            ? requestError.message
                            : 'Unable to load the dashboard.',
                    );
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, [refreshKey]);

    if (loading && !dashboard) {
        return <AdminLoading message="Loading store summary…" />;
    }

    if (error && !dashboard) {
        return (
            <AdminErrorState
                message={error}
                onRetry={() => setRefreshKey((key) => key + 1)}
            />
        );
    }

    if (!dashboard) {
        return <AdminLoading message="Loading store summary…" />;
    }

    const { totals } = dashboard;
    const stats = [
        { label: 'Products', value: totals.products, hint: 'All products' },
        {
            label: 'Active',
            value: totals.active_products,
            hint: 'Visible in store',
        },
        {
            label: 'Categories',
            value: totals.categories,
            hint: 'Collections',
        },
        { label: 'Orders', value: totals.orders, hint: 'All time' },
        {
            label: 'Pending',
            value: totals.pending_orders,
            hint: 'Needs attention',
        },
        {
            label: 'Low stock',
            value: totals.low_stock_products,
            hint: '1–5 units',
        },
        {
            label: 'Out of stock',
            value: totals.out_of_stock_products,
            hint: 'Needs restocking',
        },
        {
            label: 'Customers',
            value: totals.customers,
            hint: 'Customer accounts',
        },
    ];

    return (
        <>
            <AdminPageHeader
                title="Dashboard"
                description="A focused view of the atelier’s catalog, stock, and recent orders."
                actions={
                    <div className="border border-atelier-border bg-atelier-surface px-5 py-3 text-right">
                        <p className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                            Delivered revenue
                        </p>
                        <p className="mt-1 text-xl font-medium text-atelier-ink">
                            {formatPrice(totals.revenue)}
                        </p>
                    </div>
                }
            />

            {error ? (
                <AdminErrorState
                    message={error}
                    onRetry={() => setRefreshKey((key) => key + 1)}
                />
            ) : null}

            <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat, index) => (
                    <AdminStatCard
                        key={stat.label}
                        label={stat.label}
                        value={stat.value}
                        hint={stat.hint}
                        accent={index === 4}
                    />
                ))}
            </div>

            <div className="mt-8 grid gap-8 xl:grid-cols-[1.3fr_0.7fr]">
                <section className="min-w-0 border border-atelier-border bg-atelier-surface">
                    <div className="flex items-center justify-between border-b border-atelier-border px-5 py-4">
                        <div>
                            <p className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                                Operations
                            </p>
                            <h2 className="mt-1 text-2xl font-medium tracking-[-0.03em]">
                                Recent orders
                            </h2>
                        </div>
                        <Link
                            to="/admin/orders"
                            className="text-[10px] tracking-[0.14em] text-atelier-muted uppercase hover:text-atelier-ink"
                        >
                            View all
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-atelier-border text-[10px] tracking-[0.14em] text-atelier-muted uppercase">
                                <tr>
                                    <th className="px-5 py-3">Order</th>
                                    <th className="px-5 py-3">Customer</th>
                                    <th className="px-5 py-3">Status</th>
                                    <th className="px-5 py-3 text-right">
                                        Total
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-atelier-border">
                                {dashboard.recent_orders.length > 0 ? (
                                    dashboard.recent_orders.map((order) => (
                                        <tr key={order.id}>
                                            <td className="px-5 py-4">
                                                <Link
                                                    to={`/admin/orders/${order.order_number}`}
                                                    className="font-medium hover:underline"
                                                >
                                                    {order.order_number}
                                                </Link>
                                                <p className="mt-1 text-[11px] text-atelier-muted">
                                                    {formatDate(
                                                        order.created_at,
                                                    )}
                                                </p>
                                            </td>
                                            <td className="px-5 py-4">
                                                {order.user?.name ?? 'Unknown'}
                                            </td>
                                            <td className="px-5 py-4">
                                                <AdminStatusBadge
                                                    status={order.status}
                                                />
                                            </td>
                                            <td className="px-5 py-4 text-right">
                                                {formatPrice(order.total)}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-5 py-10 text-center text-sm text-atelier-muted"
                                        >
                                            No orders yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="min-w-0 border border-atelier-border bg-atelier-surface">
                    <div className="flex items-center justify-between border-b border-atelier-border px-5 py-4">
                        <div>
                            <p className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                                Inventory watch
                            </p>
                            <h2 className="mt-1 text-2xl font-medium tracking-[-0.03em]">
                                Low stock
                            </h2>
                        </div>
                        <Link
                            to="/admin/inventory"
                            className="text-[10px] tracking-[0.14em] text-atelier-muted uppercase hover:text-atelier-ink"
                        >
                            Inventory
                        </Link>
                    </div>

                    <ul className="divide-y divide-atelier-border">
                        {dashboard.low_stock_products.length > 0 ? (
                            dashboard.low_stock_products.map((product) => (
                                <li
                                    key={product.id}
                                    className="flex items-center justify-between gap-3 px-5 py-4"
                                >
                                    <div className="min-w-0">
                                        <Link
                                            to={`/admin/products/${product.slug}/edit`}
                                            className="text-sm font-medium hover:underline"
                                        >
                                            {product.name}
                                        </Link>
                                        <p className="mt-1 text-[11px] text-atelier-muted">
                                            {product.category?.name ??
                                                'Uncategorized'}
                                        </p>
                                    </div>
                                    <AdminStatusBadge
                                        status={
                                            product.stock <= 0
                                                ? 'out_of_stock'
                                                : 'low_stock'
                                        }
                                    />
                                    <span className="text-sm text-atelier-muted">
                                        {product.stock}
                                    </span>
                                </li>
                            ))
                        ) : (
                            <li className="px-5 py-10 text-center text-sm text-atelier-muted">
                                No low-stock products right now.
                            </li>
                        )}
                    </ul>
                </section>
            </div>
        </>
    );
}
