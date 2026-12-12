import { Head, Link } from '@inertiajs/react';
import { Pagination } from '@/components/storefront/pagination';
import { formatDate, formatLabel, formatPrice } from '@/lib/format';
import type { Order, Paginated } from '@/types';

type Props = {
    orders: Paginated<Order>;
};

export default function OrdersIndex({ orders }: Props) {
    return (
        <>
            <Head title="Orders" />

            <div>
                <p className="text-xs tracking-[0.28em] text-[#a08f79] uppercase">
                    Operations
                </p>
                <h1 className="mt-2 font-serif text-4xl">Orders</h1>
            </div>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-[#d9cfc0] bg-[#fffdf8]">
                <table className="w-full text-left text-sm">
                    <thead className="bg-[#efe6d8] text-[10px] tracking-[0.18em] text-[#7a6a55] uppercase">
                        <tr>
                            <th className="px-4 py-3">Order</th>
                            <th className="px-4 py-3">Customer</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3 text-right">Total</th>
                            <th className="px-4 py-3">Placed</th>
                            <th className="px-4 py-3" />
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eee5d8]">
                        {orders.data.length > 0 ? (
                            orders.data.map((order) => (
                                <tr key={order.id}>
                                    <td className="px-4 py-3 font-medium">
                                        {order.order_number}
                                    </td>
                                    <td className="px-4 py-3">
                                        <p>{order.user?.name ?? 'Unknown'}</p>
                                        <p className="text-xs text-[#8a7f70]">
                                            {order.user?.email}
                                        </p>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className="rounded-full bg-[#efe6d8] px-2.5 py-1 text-xs text-[#7a6a55]">
                                            {formatLabel(order.status)}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        {formatPrice(order.total)}
                                    </td>
                                    <td className="px-4 py-3 text-[#6f6558]">
                                        {formatDate(order.created_at)}
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <Link
                                            href={`/admin/orders/${order.id}`}
                                            className="text-xs tracking-[0.18em] text-[#a08f79] uppercase hover:text-[#2f2a24]"
                                        >
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-4 py-6 text-center text-[#8a7f70]"
                                >
                                    No orders yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Pagination paginator={orders} />
        </>
    );
}
