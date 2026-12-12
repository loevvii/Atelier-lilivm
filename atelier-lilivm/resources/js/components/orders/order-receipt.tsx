import { Link } from '@inertiajs/react';
import { formatDate, formatLabel, formatPrice } from '@/lib/format';
import type { MockOrder } from '@/types';

export function OrderReceipt({ order }: { order: MockOrder }) {
    return (
        <div className="border border-atelier-border bg-atelier-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-6 border-b border-atelier-border pb-6">
                <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-atelier-muted">
                        Order number
                    </p>
                    <p className="mt-2 text-xl font-medium text-atelier-ink">
                        {order.orderNumber}
                    </p>
                </div>
                <div className="sm:text-right">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-atelier-muted">
                        Status
                    </p>
                    <p className="mt-2 inline-flex border border-atelier-border px-3 py-1 text-xs text-atelier-ink">
                        {formatLabel(order.status)}
                    </p>
                    <p className="mt-2 text-xs text-atelier-muted">
                        {formatDate(order.createdAt)}
                    </p>
                </div>
            </div>

            <div className="mt-6 border border-[#b06a54] bg-[#f7ece7] px-4 py-3 text-sm leading-6 text-[#8a4b3a]">
                This is a simulated order. No payment was processed and no
                inventory was changed.
            </div>

            <div className="mt-8">
                <h2 className="text-xl font-medium text-atelier-ink">
                    Order summary
                </h2>
                <div className="mt-4 divide-y divide-atelier-border border-y border-atelier-border">
                    {order.items.map((item) => (
                        <div key={item.key} className="flex gap-4 py-4">
                            <div className="h-20 w-16 shrink-0 overflow-hidden rounded-[2px] border border-atelier-border bg-atelier-bg">
                                {item.imageUrl ? (
                                    <img
                                        src={item.imageUrl}
                                        alt={item.productName}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center p-1 text-center text-[8px] uppercase tracking-[0.12em] text-atelier-muted">
                                        Image soon
                                    </div>
                                )}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium leading-5 text-atelier-ink">
                                    {item.productName}
                                </p>
                                {item.variantLabel ? (
                                    <p className="mt-1 text-sm text-atelier-muted">
                                        {item.variantLabel}
                                    </p>
                                ) : null}
                                <p className="mt-1 text-xs text-atelier-muted">
                                    Qty {item.quantity} ×{' '}
                                    {formatPrice(item.unitPrice)}
                                </p>
                            </div>
                            <p className="shrink-0 text-sm text-atelier-ink">
                                {formatPrice(
                                    item.unitPrice * item.quantity,
                                )}
                            </p>
                        </div>
                    ))}
                </div>

                <dl className="mt-5 space-y-3 text-sm">
                    <div className="flex items-start justify-between gap-4">
                        <dt className="text-atelier-muted">Subtotal</dt>
                        <dd className="text-atelier-ink">
                            {formatPrice(order.subtotal)}
                        </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                        <dt className="text-atelier-muted">Shipping</dt>
                        <dd className="max-w-40 text-right text-xs leading-5 text-atelier-muted">
                            Arranged separately
                        </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-t border-atelier-border pt-3">
                        <dt className="font-medium text-atelier-ink">
                            Total
                        </dt>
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
                    <h3 className="text-[10px] uppercase tracking-[0.18em] text-atelier-muted">
                        Customer
                    </h3>
                    <p className="mt-3 text-sm text-atelier-ink">
                        {order.customer.fullName}
                    </p>
                    <p className="mt-1 text-sm text-atelier-muted">
                        {order.customer.email}
                    </p>
                    <p className="mt-1 text-sm text-atelier-muted">
                        {order.customer.contactNumber}
                    </p>
                </div>
                <div>
                    <h3 className="text-[10px] uppercase tracking-[0.18em] text-atelier-muted">
                        Delivery address
                    </h3>
                    <address className="mt-3 text-sm not-italic leading-6 text-atelier-muted">
                        {order.customer.shippingAddress}
                        <br />
                        {order.customer.city}, {order.customer.province}{' '}
                        {order.customer.postalCode}
                        {order.customer.deliveryInstructions ? (
                            <>
                                <br />
                                {order.customer.deliveryInstructions}
                            </>
                        ) : null}
                    </address>
                </div>
            </div>

            <div className="mt-8 border-t border-atelier-border pt-6">
                <Link
                    href="/shop"
                    className="inline-flex rounded-[2px] border border-atelier-ink bg-atelier-ink px-6 py-3 text-sm text-atelier-bg transition-colors hover:bg-atelier-bg hover:text-atelier-ink"
                >
                    Return to the shop
                </Link>
            </div>
        </div>
    );
}
