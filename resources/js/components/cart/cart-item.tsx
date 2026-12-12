import { Link } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';
import { QuantitySelector } from '@/components/storefront/quantity-selector';
import { formatPrice } from '@/lib/format';
import type { CartItem } from '@/types';

type CartItemRowProps = {
    item: CartItem;
    onQuantityChange: (quantity: number) => void;
    onRemove: () => void;
};

export function CartItemRow({
    item,
    onQuantityChange,
    onRemove,
}: CartItemRowProps) {
    const unavailable = item.availableStock < 1;

    return (
        <div className="flex flex-col gap-5 py-6 sm:flex-row">
            <div className="h-32 w-24 shrink-0 overflow-hidden rounded-[2px] border border-atelier-border bg-atelier-surface">
                {item.imageUrl ? (
                    <img
                        src={item.imageUrl}
                        alt={item.productName}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 p-3 text-center">
                        <span className="h-8 w-8 border border-atelier-border" />
                        <span className="text-[9px] uppercase tracking-[0.16em] text-atelier-muted">
                            Image coming soon
                        </span>
                    </div>
                )}
            </div>

            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                        <Link
                            href={`/shop/${item.productSlug}`}
                            className="text-sm font-medium leading-5 text-atelier-ink hover:underline"
                        >
                            {item.productName}
                        </Link>
                        {item.variantLabel ? (
                            <p className="mt-1 text-sm text-atelier-muted">
                                {item.variantLabel}
                            </p>
                        ) : null}
                        <p className="mt-2 text-sm text-atelier-muted">
                            {formatPrice(item.unitPrice)} each
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-atelier-muted">
                            Subtotal
                        </p>
                        <p className="mt-1 text-sm text-atelier-ink">
                            {formatPrice(item.unitPrice * item.quantity)}
                        </p>
                    </div>
                </div>

                {unavailable ? (
                    <p className="mt-3 border border-[#b06a54] bg-[#f7ece7] px-3 py-2 text-xs leading-5 text-[#8a4b3a]">
                        This item is no longer available. Remove it before
                        checking out.
                    </p>
                ) : null}

                <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                    <QuantitySelector
                        value={item.quantity}
                        max={item.availableStock}
                        onChange={onQuantityChange}
                        disabled={unavailable}
                    />
                    <button
                        type="button"
                        onClick={onRemove}
                        className="inline-flex items-center gap-2 pb-2 text-[10px] uppercase tracking-[0.16em] text-atelier-muted transition-colors hover:text-atelier-ink"
                        aria-label={`Remove ${item.productName} from cart`}
                    >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                    </button>
                </div>
            </div>
        </div>
    );
}
