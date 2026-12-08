import { Link } from '@inertiajs/react';
import { formatLabel, formatPrice } from '@/lib/format';
import type { Product } from '@/types';

export function ProductCard({ product }: { product: Product }) {
    return (
        <Link
            href={`/shop/${product.slug}`}
            className="group block rounded-2xl border border-[#e2d9cb] bg-[#fffdf8] p-3 transition hover:border-[#b9a98f]"
        >
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-[#e2d9cb] bg-[#efe6d8]">
                {product.image_url ? (
                    <img
                        src={product.image_url}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center">
                        <div className="h-12 w-12 rounded-full border border-dashed border-[#b9a98f]" />
                        <p className="text-[11px] uppercase tracking-[0.24em] text-[#a08f79]">
                            Artwork placeholder
                        </p>
                    </div>
                )}
            </div>
            <div className="mt-4 px-2 pb-2">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#a08f79]">
                    {product.category?.name ??
                        formatLabel(product.product_type)}
                </p>
                <h3 className="mt-1 font-serif text-lg leading-6 text-[#2f2a24]">
                    {product.name}
                </h3>
                <div className="mt-3 flex items-center justify-between text-sm text-[#6f6558]">
                    <span>{formatPrice(product.price)}</span>
                    <span>
                        {product.stock > 0
                            ? `${product.stock} in stock`
                            : 'Out of stock'}
                    </span>
                </div>
            </div>
        </Link>
    );
}
