import { Head, Link } from '@inertiajs/react';
import { formatDate, formatLabel, formatPrice } from '@/lib/format';
import type { Order } from '@/types';

type Props = {
    order: Order;
};

export default function OrderShow({ order }: Props) {
    const items = order.items ?? [];

    return (
        <>
            <Head title={`Order ${order.order_number}`} />

            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-xs tracking-[0.28em] text-[#a08f79] uppercase">
                        Order details
                    </p>
                    <h1 className="mt-2 font-serif text-4xl">
                        {order.order_number}
                    </h1>
                    <p className="mt-2 text-sm text-[#6f6558]">
                        Placed {formatDate(order.created_at)}
                    </p>
                </div>
                <Link
                    href="/admin/orders"
                    className="rounded-full border border-[#d9cfc0] px-5 py-2.5 text-sm text-[#6f6558]"
                >
                    Back to orders
                </Link>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
                <section className="space-y-5 rounded-2xl border border-[#d9cfc0] bg-[#fffdf8] p-5 text-sm">
                    <div>
                        <p className="text-xs tracking-[0.2em] text-[#a08f79] uppercase">
                            Status
                        </p>
                        <p className="mt-2 inline-block rounded-full bg-[#efe6d8] px-3 py-1 text-[#7a6a55]">
                            {formatLabel(order.status)}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs tracking-[0.2em] text-[#a08f79] uppercase">
                            Customer
                        </p>
                        <p className="mt-1 font-medium">
                            {order.user?.name ?? 'Unknown'}
                        </p>
                        <p className="text-[#6f6558]">{order.user?.email}</p>
                    </div>
                    <div>
                        <p className="text-xs tracking-[0.2em] text-[#a08f79] uppercase">
                            Shipping address
                        </p>
                        <p className="mt-1 whitespace-pre-line text-[#6f6558]">
                            {order.shipping_address}
                        </p>
                    </div>
                </section>

                <section className="rounded-2xl border border-[#d9cfc0] bg-[#fffdf8] p-5">
                    <h2 className="font-serif text-2xl">Items</h2>
                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="text-[10px] tracking-[0.18em] text-[#a08f79] uppercase">
                                <tr>
                                    <th className="pb-2">Product</th>
                                    <th className="pb-2 text-right">
                                        Unit price
                                    </th>
                                    <th className="pb-2 text-right">Qty</th>
                                    <th className="pb-2 text-right">
                                        Subtotal
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#eee5d8]">
                                {items.length > 0 ? (
                                    items.map((item) => (
                                        <tr key={item.id}>
                                            <td className="py-3">
                                                {item.product_name}
                                            </td>
                                            <td className="py-3 text-right">
                                                {formatPrice(item.unit_price)}
                                            </td>
                                            <td className="py-3 text-right">
                                                {item.quantity}
                                            </td>
                                            <td className="py-3 text-right">
                                                {formatPrice(item.subtotal)}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="py-6 text-center text-[#8a7f70]"
                                        >
                                            This order has no item snapshots.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-6 text-right text-sm">
                        <span className="text-[#8a7f70]">Order total </span>
                        <span className="font-serif text-2xl text-[#2f2a24]">
                            {formatPrice(order.total)}
                        </span>
                    </p>
                </section>
            </div>
        </>
    );
}
