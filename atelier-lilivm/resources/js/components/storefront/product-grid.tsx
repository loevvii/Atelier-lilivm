import { Reveal } from '@/components/reveal';
import { ProductCard } from '@/components/storefront/product-card';
import { cn } from '@/lib/utils';
import type { Product } from '@/types';

type ProductGridProps = {
    products: Product[];
    className?: string;
    emptyMessage?: string;
    compact?: boolean;
};

export function ProductGrid({
    products,
    className,
    emptyMessage = 'New work is on its way.',
    compact = false,
}: ProductGridProps) {
    if (products.length === 0) {
        return (
            <div
                className={cn(
                    'border border-atelier-border bg-atelier-surface p-10 text-center text-sm text-atelier-muted',
                    className,
                )}
            >
                {emptyMessage}
            </div>
        );
    }

    return (
        <div
            className={cn(
                compact
                    ? 'grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4'
                    : 'grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3',
                className,
            )}
        >
            {products.map((product, index) => (
                <Reveal key={product.id} delay={index * 60}>
                    <ProductCard product={product} />
                </Reveal>
            ))}
        </div>
    );
}
