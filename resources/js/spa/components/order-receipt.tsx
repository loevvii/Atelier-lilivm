import { Link } from '@/spa/router';
import type { ApiOrder } from '@/spa/types';
import { formatDate, formatLabel, formatPrice } from '@/lib/format';

export function OrderReceipt({
    order,
    customerEmail,
}: {
    order: ApiOrder;
    customerEmail?: string;
}) {
    const items = order.items ?? [];
    const customerName = order.shipping_name ?? order.user?.name ?? 'Customer';
    const email = customerEmail ?? order.user?.email ?? null;

    return (
        <div className="border border-atelier-border bg-atelier-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-6 border-b border-atelier-border pb-6">
                <div>
                    <p className="text-[10px] tracking-[0.18em] text-atelier-muted uppercase">
                        Order number
                    </p>
                    <p className="mt-2 text-xl font-medium text-atelier-ink">
                        {order.order_number}
                    </p>
                </div>
                <div className="sm:text-right">
                    <p className="text-[10px] tracking-[0.18em] text-atelier-muted uppercase">
                        Status
                    </p>
                    <p className="mt-2 inline-flex border border-atelier-border px-3 py-1 text-xs text-atelier-ink">
                        {formatLabel(order.status)}
                    </p>
                    <p className="mt-2 text-xs text-atelier-muted">
                        {formatDate(order.created_at)}
                    </p>
                </div>
            </div>

            <div className="mt-6 border border-[#b06a54] bg-[#f7ece7] px-4 py-3 text-sm leading-6 text-[#8a4b3a]">
                This is a simulated order. No payment was processed and no
                inventory was changed outside this portfolio demo.
            </div>

            <div className="mt-8">
                <h2 className="text-xl font-medium text-atelier-ink">
                    Order summary
                </h2>
                <div className="mt-4 divide-y divide-atelier-border border-y border-atelier-border">
                    {items.map((item) => (
                        <div key={item.id} className="flex gap-4 py-4">
                            <div className="h-20 w-16 shrink-0 border border-atelier-border bg-atelier-bg" />
                            <div className="min-w-0 flex-1">
                                <p className="text-sm leading-5 font-medium text-atelier-ink">
                                    {item.product_name}
                                </p>
                                {item.variant_name ? (
                                    <p className="mt-1 text-sm text-atelier-muted">
                                        {item.variant_name}
                                    </p>
                                ) : null}
                                <p className="mt-1 text-xs text-atelier-muted">
                                    Qty {item.quantity} ×{' '}
                                    {formatPrice(item.unit_price)}
                                </p>
                            </div>
                            <p className="shrink-0 text-sm text-atelier-ink">
                                {formatPrice(item.subtotal)}
                            </p>
                        </div>
                    ))}
                    {items.length === 0 ? (
                        <p className="py-4 text-sm text-atelier-muted">
                            Order items are being prepared.
                        </p>
                    ) : null}
                </div>

                <dl className="mt-5 space-y-3 text-sm">
                    <div className="flex items-start justify-between gap-4">
                        <dt className="text-atelier-muted">Shipping</dt>
                        <dd className="max-w-40 text-right text-xs leading-5 text-atelier-muted">
                            Arranged separately
                        </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-t border-atelier-border pt-3">
                        <dt className="font-medium text-atelier-ink">Total</dt>
                        <dd className="font-medium text-atelier-ink">
                            {formatPrice(order.total)}
                        </dd>
                    </div>
                </dl>
                <p className="mt-3 text-xs leading-5 text-atelier-muted">
                    Shipping is not included. Delivery will be arranged
                    separately after your order is placed.
                </p>
            </div>

            <div className="mt-8 grid gap-8 border-t border-atelier-border pt-6 sm:grid-cols-2">
                <div>
                    <h3 className="text-[10px] tracking-[0.18em] text-atelier-muted uppercase">
                        Customer
                    </h3>
                    <p className="mt-3 text-sm text-atelier-ink">
                        {customerName}
                    </p>
                    {email ? (
                        <p className="mt-1 text-sm text-atelier-muted">
                            {email}
                        </p>
                    ) : null}
                    {order.shipping_phone ? (
                        <p className="mt-1 text-sm text-atelier-muted">
                            {order.shipping_phone}
                        </p>
                    ) : null}
                </div>
                <div>
                    <h3 className="text-[10px] tracking-[0.18em] text-atelier-muted uppercase">
                        Delivery address
                    </h3>
                    <address className="mt-3 text-sm leading-6 text-atelier-muted not-italic">
                        {order.shipping_address}
                        <br />
                        {[order.shipping_city, order.shipping_province]
                            .filter(Boolean)
                            .join(', ')}{' '}
                        {order.shipping_postal_code}
                        {order.delivery_instructions ? (
                            <>
                                <br />
                                {order.delivery_instructions}
                            </>
                        ) : null}
                    </address>
                </div>
            </div>

            <div className="mt-8 border-t border-atelier-border pt-6">
                <Link
                    to="/shop"
                    className="inline-flex rounded-[2px] border border-atelier-ink bg-atelier-ink px-6 py-3 text-sm text-atelier-bg transition-colors hover:bg-atelier-bg hover:text-atelier-ink"
                >
                    Return to the shop
                </Link>
            </div>
        </div>
    );
}
