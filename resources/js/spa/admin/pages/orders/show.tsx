import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { formatDate, formatLabel, formatPrice } from '@/lib/format';
import { Link } from '@/spa/router';
import {
    AdminErrorState,
    AdminLoading,
    AdminPageHeader,
    AdminStatusBadge,
    adminInputClass,
} from '@/spa/admin/components/admin-ui';
import { nextOrderStatuses } from '@/spa/admin/types';
import { getAdminOrder, updateAdminOrderStatus } from '@/spa/services/admin';
import { ApiError } from '@/spa/services/api';
import type { ApiOrder } from '@/spa/types';

export default function AdminOrderShowPage({
    orderNumber,
}: {
    orderNumber: string;
}) {
    const [order, setOrder] = useState<ApiOrder | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [statusDraft, setStatusDraft] = useState('');
    const [updating, setUpdating] = useState(false);
    const [statusError, setStatusError] = useState<string | null>(null);
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        let active = true;

        setLoading(true);
        setError(null);
        setStatusError(null);

        getAdminOrder(orderNumber)
            .then((data) => {
                if (active) {
                    setOrder(data);
                    setStatusDraft(nextOrderStatuses(data.status)[0] ?? '');
                }
            })
            .catch((requestError: unknown) => {
                if (active) {
                    setError(
                        requestError instanceof Error
                            ? requestError.message
                            : 'Unable to load the order.',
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
    }, [orderNumber, refreshKey]);

    const nextStatuses = order ? nextOrderStatuses(order.status) : [];

    const handleStatusUpdate = async () => {
        if (!order || statusDraft === '') {
            return;
        }

        setUpdating(true);
        setStatusError(null);

        try {
            const updated = await updateAdminOrderStatus(
                order.order_number,
                statusDraft,
            );
            setOrder(updated);
            setStatusDraft(nextOrderStatuses(updated.status)[0] ?? '');
            toast.success('Order status updated.');
        } catch (requestError) {
            const message =
                requestError instanceof ApiError
                    ? (requestError.errors.status?.[0] ?? requestError.message)
                    : requestError instanceof Error
                      ? requestError.message
                      : 'Unable to update the order status.';

            setStatusError(message);
            toast.error(message);
        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return <AdminLoading message="Loading order…" />;
    }

    if (error) {
        return (
            <AdminErrorState
                message={error}
                onRetry={() => setRefreshKey((key) => key + 1)}
            />
        );
    }

    if (!order) {
        return <AdminLoading message="Loading order…" />;
    }

    const items = order.items ?? [];
    const addressLines = [
        order.shipping_city,
        order.shipping_province,
        order.shipping_postal_code,
    ].filter(Boolean);

    return (
        <>
            <AdminPageHeader
                eyebrow="Order details"
                title={order.order_number}
                description={`Placed ${formatDate(order.created_at)} · Simulated demo status labels; no shipment tracking is claimed.`}
                actions={
                    <Link
                        to="/admin/orders"
                        className="rounded-[2px] border border-atelier-border px-5 py-2.5 text-sm text-atelier-muted"
                    >
                        Back to orders
                    </Link>
                }
            />

            <div className="mt-6 grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
                <div className="space-y-6">
                    <section className="border border-atelier-border bg-atelier-surface p-5">
                        <p className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                            Customer
                        </p>
                        <p className="mt-2 font-medium">
                            {order.user?.name ?? 'Unknown customer'}
                        </p>
                        <p className="mt-1 text-sm break-all text-atelier-muted">
                            {order.user?.email}
                        </p>
                    </section>

                    <section className="border border-atelier-border bg-atelier-surface p-5">
                        <p className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                            Delivery address
                        </p>
                        <p className="mt-2 font-medium">
                            {order.shipping_name ?? 'No recipient name'}
                        </p>
                        {order.shipping_phone ? (
                            <p className="mt-1 text-sm text-atelier-muted">
                                {order.shipping_phone}
                            </p>
                        ) : null}
                        <p className="mt-3 text-sm leading-6 whitespace-pre-line text-atelier-muted">
                            {order.shipping_address}
                        </p>
                        {addressLines.length > 0 ? (
                            <p className="mt-1 text-sm text-atelier-muted">
                                {addressLines.join(', ')}
                            </p>
                        ) : null}
                        {order.delivery_instructions ? (
                            <p className="mt-3 border-t border-atelier-border pt-3 text-sm leading-6 text-atelier-muted">
                                {order.delivery_instructions}
                            </p>
                        ) : null}
                    </section>

                    <section className="border border-atelier-border bg-atelier-surface p-5">
                        <div className="flex items-center justify-between gap-3">
                            <p className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                                Status
                            </p>
                            <AdminStatusBadge status={order.status} />
                        </div>

                        {nextStatuses.length > 0 ? (
                            <div className="mt-4 space-y-3">
                                <label className="block text-sm">
                                    <span className="text-[10px] tracking-[0.14em] text-atelier-muted uppercase">
                                        Move to
                                    </span>
                                    <select
                                        value={statusDraft}
                                        onChange={(event) =>
                                            setStatusDraft(event.target.value)
                                        }
                                        className={`mt-1 ${adminInputClass}`}
                                    >
                                        {nextStatuses.map((status) => (
                                            <option key={status} value={status}>
                                                {formatLabel(status)}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <button
                                    type="button"
                                    onClick={handleStatusUpdate}
                                    disabled={updating}
                                    className="w-full rounded-[2px] border border-atelier-ink bg-atelier-ink px-4 py-2.5 text-sm text-atelier-bg disabled:opacity-50"
                                >
                                    {updating ? 'Updating…' : 'Update status'}
                                </button>
                            </div>
                        ) : (
                            <p className="mt-3 text-sm leading-6 text-atelier-muted">
                                This order is in a terminal demo status. No
                                further status changes are available.
                            </p>
                        )}

                        {statusError ? (
                            <p className="mt-3 text-xs text-[#8a4b3a]">
                                {statusError}
                            </p>
                        ) : null}
                    </section>
                </div>

                <section className="border border-atelier-border bg-atelier-surface">
                    <div className="border-b border-atelier-border px-5 py-4">
                        <p className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                            Historical snapshots
                        </p>
                        <h2 className="mt-1 text-2xl font-medium tracking-[-0.03em]">
                            Items
                        </h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-atelier-border text-[10px] tracking-[0.14em] text-atelier-muted uppercase">
                                <tr>
                                    <th className="px-5 py-3">Product</th>
                                    <th className="px-5 py-3 text-right">
                                        Unit price
                                    </th>
                                    <th className="px-5 py-3 text-right">
                                        Qty
                                    </th>
                                    <th className="px-5 py-3 text-right">
                                        Subtotal
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-atelier-border">
                                {items.length > 0 ? (
                                    items.map((item) => (
                                        <tr key={item.id}>
                                            <td className="px-5 py-4">
                                                <p>{item.product_name}</p>
                                                {item.variant_name ? (
                                                    <p className="mt-1 text-[11px] text-atelier-muted">
                                                        {item.variant_name}
                                                    </p>
                                                ) : null}
                                            </td>
                                            <td className="px-5 py-4 text-right">
                                                {formatPrice(item.unit_price)}
                                            </td>
                                            <td className="px-5 py-4 text-right">
                                                {item.quantity}
                                            </td>
                                            <td className="px-5 py-4 text-right">
                                                {formatPrice(item.subtotal)}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-5 py-10 text-center text-sm text-atelier-muted"
                                        >
                                            This order has no item snapshots.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="space-y-2 border-t border-atelier-border px-5 py-5 text-sm">
                        <div className="flex justify-between gap-4">
                            <span className="text-atelier-muted">Subtotal</span>
                            <span>{formatPrice(order.total)}</span>
                        </div>
                        <div className="flex justify-between gap-4">
                            <span className="text-atelier-muted">Shipping</span>
                            <span>Arranged separately</span>
                        </div>
                        <div className="flex justify-between gap-4 border-t border-atelier-border pt-3 text-base font-medium">
                            <span>Total</span>
                            <span>{formatPrice(order.total)}</span>
                        </div>
                        <p className="pt-2 text-xs leading-5 text-atelier-muted">
                            Prices are the historical snapshots saved when the
                            order was placed. Shipping is not calculated in this
                            demo.
                        </p>
                    </div>
                </section>
            </div>
        </>
    );
}
