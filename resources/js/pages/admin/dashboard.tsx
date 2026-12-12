import { Head, Link } from '@inertiajs/react';
import { formatDate, formatLabel, formatPrice } from '@/lib/format';
import type { DashboardTotals, Order, Product } from '@/types';

type Props = {
    totals: DashboardTotals;
    recentOrders: Order[];
    lowStockProducts: Product[];
};

export default function Dashboard({
    totals,
    recentOrders,
    lowStockProducts,
}: Props) {
    const stats = [
        { label: 'Products', value: totals.products },
        { label: 'Collections', value: totals.categories },
        { label: 'Customers', value: totals.customers },
        { label: 'Orders', value: totals.orders },
    ];

    return (
        <>
            <Head title="Admin dashboard" />

            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs tracking-[0.28em] text-[#a08f79] uppercase">
                        Atelier operations
                    </p>
                    <h1 className="mt-2 font-serif text-4xl">Dashboard</h1>
                </div>
                <div className="rounded-xl bg-[#2f2a24] px-5 py-3 text-right text-[#f6f1e8]">
                    <p className="text-[10px] tracking-[0.2em] text-[#d9cfc0] uppercase">
                        Delivered revenue
                    </p>
                    <p className="mt-1 text-xl">
                        {formatPrice(totals.revenue)}
                    </p>
                </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-2xl border border-[#d9cfc0] bg-[#fffdf8] p-5"
                    >
                        <p className="text-xs tracking-[0.2em] text-[#a08f79] uppercase">
                            {stat.label}
                        </p>
                        <p className="mt-2 font-serif text-3xl">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <section className="rounded-2xl border border-[#d9cfc0] bg-[#fffdf8] p-5">
                    <div className="flex items-center justify-between">
                        <h2 className="font-serif text-2xl">Recent orders</h2>
                        <Link
                            href="/admin/orders"
                            className="text-xs tracking-[0.18em] text-[#a08f79] uppercase"
                        >
                            View all
                        </Link>
                    </div>
                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="text-[10px] tracking-[0.18em] text-[#a08f79] uppercase">
                                <tr>
                                    <th className="pb-2">Order</th>
                                    <th className="pb-2">Customer</th>
                                    <th className="pb-2">Status</th>
                                    <th className="pb-2 text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#eee5d8]">
                                {recentOrders.length > 0 ? (
                                    recentOrders.map((order) => (
                                        <tr key={order.id}>
                                            <td className="py-3">
                                                <Link
                                                    href={`/admin/orders/${order.id}`}
                                                    className="font-medium text-[#2f2a24] hover:underline"
                                                >
                                                    {order.order_number}
                                                </Link>
                                                <p className="text-xs text-[#8a7f70]">
                                                    {formatDate(
                                                        order.created_at,
                                                    )}
                                                </p>
                                            </td>
                                            <td className="py-3">
                                                {order.user?.name ?? 'Unknown'}
                                            </td>
                                            <td className="py-3">
                                                {formatLabel(order.status)}
                                            </td>
                                            <td className="py-3 text-right">
                                                {formatPrice(order.total)}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="py-6 text-center text-[#8a7f70]"
                                        >
                                            No orders yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="rounded-2xl border border-[#d9cfc0] bg-[#fffdf8] p-5">
                    <div className="flex items-center justify-between">
                        <h2 className="font-serif text-2xl">Low stock</h2>
                        <Link
                            href="/admin/inventory"
                            className="text-xs tracking-[0.18em] text-[#a08f79] uppercase"
                        >
                            Inventory
                        </Link>
                    </div>
                    <ul className="mt-4 space-y-3">
                        {lowStockProducts.length > 0 ? (
                            lowStockProducts.map((product) => (
                                <li
                                    key={product.id}
                                    className="flex items-center justify-between gap-3 border-b border-[#eee5d8] pb-3 last:border-0"
                                >
                                    <div>
                                        <Link
                                            href={`/admin/products/${product.slug}/edit`}
                                            className="text-sm font-medium hover:underline"
                                        >
                                            {product.name}
                                        </Link>
                                        <p className="text-xs text-[#8a7f70]">
                                            {product.category?.name ??
                                                'Uncategorized'}
                                        </p>
                                    </div>
                                    <span
                                        className={
                                            product.stock === 0
                                                ? 'rounded-full bg-[#f1dcd5] px-2.5 py-1 text-xs text-[#8a4b3a]'
                                                : 'rounded-full bg-[#efe6d8] px-2.5 py-1 text-xs text-[#7a6a55]'
                                        }
                                    >
                                        {product.stock} left
                                    </span>
                                </li>
                            ))
                        ) : (
                            <li className="text-sm text-[#8a7f70]">
                                All active products are above the low-stock
                                threshold.
                            </li>
                        )}
                    </ul>
                </section>
            </div>
        </>
    );
}
