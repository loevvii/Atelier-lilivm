import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { ProductVariant } from '@/types';

type VariantSelectorProps = {
    variants: ProductVariant[];
    selectedId: string | null;
    onSelect: (id: string) => void;
};

export function VariantSelector({
    variants,
    selectedId,
    onSelect,
}: VariantSelectorProps) {
    if (variants.length === 0) {
        return null;
    }

    return (
        <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-atelier-muted">
                Options
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
                {variants.map((variant) => {
                    const unavailable = variant.stock < 1;

                    return (
                        <button
                            key={variant.id}
                            type="button"
                            onClick={() => onSelect(variant.id)}
                            disabled={unavailable}
                            aria-pressed={selectedId === variant.id}
                            className={cn(
                                'rounded-[2px] border px-4 py-2 text-left text-sm transition-colors',
                                selectedId === variant.id
                                    ? 'border-atelier-ink bg-atelier-ink text-atelier-bg'
                                    : 'border-atelier-border bg-atelier-bg text-atelier-ink hover:border-atelier-ink',
                                unavailable &&
                                    'cursor-not-allowed border-atelier-border bg-atelier-surface text-atelier-muted line-through opacity-60',
                            )}
                        >
                            <span className="block">{variant.label}</span>
                            <span className="mt-0.5 block text-[11px] opacity-80">
                                {unavailable
                                    ? 'Sold out'
                                    : formatPrice(variant.price)}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
