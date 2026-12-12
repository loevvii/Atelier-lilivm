import { calculateCartSubtotal } from '@/lib/cart';
import { formatPrice } from '@/lib/format';
import type { CartItem } from '@/types';

export function CheckoutOrderSummary({ items }: { items: CartItem[] }) {
    const subtotal = calculateCartSubtotal(items);
    const itemCount = items.reduce((count, item) => count + item.quantity, 0);

    return (
        <aside className="h-fit border border-atelier-border bg-atelier-surface p-6 lg:sticky lg:top-24">
            <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-xl font-medium text-atelier-ink">
                    Order summary
                </h2>
                <p className="text-xs text-atelier-muted">
                    {itemCount} {itemCount === 1 ? 'item' : 'items'}
                </p>
            </div>

            <div className="mt-6 space-y-4">
                {items.map((item) => (
                    <div key={item.key} className="flex gap-3">
                        <div className="h-16 w-14 shrink-0 overflow-hidden rounded-[2px] border border-atelier-border bg-atelier-bg">
                            {item.imageUrl ? (
                                <img
                                    src={item.imageUrl}
                                    alt={item.productName}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center p-1 text-center text-[8px] tracking-[0.12em] text-atelier-muted uppercase">
                                    Image soon
                                </div>
                            )}
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="text-sm leading-5 font-medium text-atelier-ink">
                                {item.productName}
                            </p>
                            {item.variantLabel ? (
                                <p className="mt-0.5 text-xs text-atelier-muted">
                                    {item.variantLabel}
                                </p>
                            ) : null}
                            <p className="mt-1 text-xs text-atelier-muted">
                                Qty {item.quantity} ×{' '}
                                {formatPrice(item.unitPrice)}
                            </p>
                        </div>
                        <p className="shrink-0 text-sm text-atelier-ink">
                            {formatPrice(item.unitPrice * item.quantity)}
                        </p>
                    </div>
                ))}
            </div>

            <dl className="mt-6 space-y-3 border-t border-atelier-border pt-4 text-sm">
                <div className="flex items-start justify-between gap-4">
                    <dt className="text-atelier-muted">Subtotal</dt>
                    <dd className="text-atelier-ink">
                        {formatPrice(subtotal)}
                    </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                    <dt className="text-atelier-muted">Shipping</dt>
                    <dd className="max-w-40 text-right text-xs leading-5 text-atelier-muted">
                        Arranged separately
                    </dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-t border-atelier-border pt-3">
                    <dt className="font-medium text-atelier-ink">Total</dt>
                    <dd className="font-medium text-atelier-ink">
                        {formatPrice(subtotal)}
                    </dd>
                </div>
            </dl>

            <p className="mt-3 text-xs leading-5 text-atelier-muted">
                Shipping is not included. Delivery will be arranged separately
                after your order is placed.
            </p>
            <p className="mt-4 border-t border-atelier-border pt-4 text-xs leading-5 text-atelier-muted">
                Demonstration checkout — no payment will be processed.
            </p>
        </aside>
    );
}
