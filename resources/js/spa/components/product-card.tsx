import { assetUrl } from '@/spa/services/api';
import { Link } from '@/spa/router';
import type { ApiProduct } from '@/spa/types';
import { formatLabel, formatPrice } from '@/lib/format';

export function ProductCard({ product }: { product: ApiProduct }) {
    const image = assetUrl(product.image_url);
    const fromLabel = product.has_variants ? 'From ' : '';

    return (
        <Link
            to={`/shop/${product.slug}`}
            className="group block h-full focus-visible:ring-2 focus-visible:ring-atelier-ink focus-visible:ring-offset-2 focus-visible:ring-offset-atelier-bg focus-visible:outline-none"
        >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] border border-atelier-border bg-atelier-surface">
                {image ? (
                    <img
                        src={image}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-opacity duration-500 group-hover:opacity-90"
                    />
                ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
                        <span className="h-10 w-10 border border-atelier-border" />
                        <p className="text-[10px] tracking-[0.18em] text-atelier-muted uppercase">
                            Image placeholder
                        </p>
                    </div>
                )}
            </div>

            <div className="mt-4 flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <p className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                        {product.category?.name ??
                            formatLabel(product.product_type)}
                    </p>
                    <h3 className="mt-1 text-sm leading-5 font-medium text-atelier-ink">
                        {product.name}
                    </h3>
                </div>
                <p className="shrink-0 text-sm text-atelier-ink">
                    {fromLabel}
                    {formatPrice(product.price)}
                </p>
            </div>

            {product.stock < 1 ? (
                <p className="mt-1 text-xs text-atelier-muted">Out of stock</p>
            ) : null}
        </Link>
    );
}
