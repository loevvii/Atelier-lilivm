import { Head, Link } from '@inertiajs/react';
import { ProductCard } from '@/components/storefront/product-card';
import { formatLabel, formatPrice } from '@/lib/format';
import type { Product } from '@/types';

type Props = {
    product: Product;
    relatedProducts: Product[];
};

export default function ProductDetails({ product, relatedProducts }: Props) {
    return (
        <>
            <Head title={`${product.name} — Atelier Lilivm`} />

            <section className="mx-auto max-w-6xl px-6 py-12">
                <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#a08f79]">
                    <Link href="/shop" className="hover:text-[#2f2a24]">
                        Shop
                    </Link>
                    {product.category ? (
                        <>
                            <span>/</span>
                            <Link
                                href={`/collections/${product.category.slug}`}
                                className="hover:text-[#2f2a24]"
                            >
                                {product.category.name}
                            </Link>
                        </>
                    ) : null}
                </div>

                <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[#e2d9cb] bg-[#efe6d8]">
                        {product.image_url ? (
                            <img
                                src={product.image_url}
                                alt={product.name}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full flex-col items-center justify-center gap-3 p-10 text-center">
                                <div className="h-16 w-16 rounded-full border border-dashed border-[#b9a98f]" />
                                <p className="text-xs uppercase tracking-[0.26em] text-[#a08f79]">
                                    Artwork placeholder
                                </p>
                                <p className="max-w-xs text-sm text-[#6f6558]">
                                    Replace this block with the product image
                                    from the admin upload.
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="lg:pt-6">
                        <p className="text-xs uppercase tracking-[0.3em] text-[#a08f79]">
                            {product.category?.name ??
                                formatLabel(product.product_type)}
                        </p>
                        <h1 className="mt-3 font-serif text-4xl leading-tight">
                            {product.name}
                        </h1>
                        <p className="mt-4 text-2xl text-[#2f2a24]">
                            {formatPrice(product.price)}
                        </p>

                        <div className="mt-4 flex items-center gap-3 text-sm">
                            <span
                                className={
                                    product.stock > 0
                                        ? 'rounded-full bg-[#e5ead9] px-3 py-1 text-[#52633a]'
                                        : 'rounded-full bg-[#f1dcd5] px-3 py-1 text-[#8a4b3a]'
                                }
                            >
                                {product.stock > 0
                                    ? `${product.stock} in stock`
                                    : 'Out of stock'}
                            </span>
                            <span className="text-[#8a7f70]">
                                {formatLabel(product.product_type)}
                            </span>
                        </div>

                        <p className="mt-6 text-sm leading-7 text-[#6f6558]">
                            {product.description ??
                                'Editable product description. Add materials, dimensions, and care details here.'}
                        </p>

                        <div className="mt-8 rounded-2xl border border-[#e2d9cb] bg-[#fffdf8] p-5">
                            <button
                                type="button"
                                disabled
                                className="w-full cursor-not-allowed rounded-full bg-[#2f2a24] px-6 py-3 text-sm text-[#f6f1e8] opacity-70"
                            >
                                Add to cart — API placeholder
                            </button>
                            <p className="mt-3 text-xs leading-5 text-[#8a7f70]">
                                Connect this button to{' '}
                                <code className="rounded bg-[#efe6d8] px-1.5 py-0.5">
                                    POST /api/cart/items
                                </code>{' '}
                                with a Sanctum bearer token. The storefront API
                                validates stock and calculates prices on the
                                backend.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {relatedProducts.length > 0 ? (
                <section className="mx-auto max-w-6xl px-6 pb-16">
                    <p className="text-xs uppercase tracking-[0.3em] text-[#a08f79]">
                        More from this collection
                    </p>
                    <h2 className="mt-2 font-serif text-3xl">
                        You may also like
                    </h2>
                    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {relatedProducts.map((related) => (
                            <ProductCard key={related.id} product={related} />
                        ))}
                    </div>
                </section>
            ) : null}
        </>
    );
}
