import { Link } from '@inertiajs/react';
import { formatPrice } from '@/lib/format';
import type { CartItem } from '@/types';

type CartSummaryProps = {
    items: CartItem[];
    subtotal: number;
    hasUnavailableItems: boolean;
};

export function CartSummary({
    items,
    subtotal,
    hasUnavailableItems,
}: CartSummaryProps) {
    const itemCount = items.reduce(
        (count, item) => count + item.quantity,
        0,
    );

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

            <dl className="mt-6 space-y-3 text-sm">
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

            <div className="mt-6 space-y-3">
                {hasUnavailableItems ? (
                    <p className="text-xs leading-5 text-[#8a4b3a]">
                        Remove unavailable items before proceeding to checkout.
                    </p>
                ) : null}

                {hasUnavailableItems ? (
                    <button
                        type="button"
                        disabled
                        className="w-full cursor-not-allowed rounded-[2px] border border-atelier-border bg-atelier-bg px-5 py-3 text-sm text-atelier-muted"
                    >
                        Proceed to checkout
                    </button>
                ) : (
                    <Link
                        href="/checkout"
                        className="block w-full rounded-[2px] border border-atelier-ink bg-atelier-ink px-5 py-3 text-center text-sm text-atelier-bg transition-colors hover:bg-atelier-bg hover:text-atelier-ink"
                    >
                        Proceed to checkout
                    </Link>
                )}

                <Link
                    href="/shop"
                    className="block w-full rounded-[2px] border border-atelier-border px-5 py-3 text-center text-sm text-atelier-muted transition-colors hover:border-atelier-ink hover:text-atelier-ink"
                >
                    Continue shopping
                </Link>
            </div>
        </aside>
    );
}
