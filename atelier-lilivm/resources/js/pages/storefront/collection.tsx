import { Head, Link } from '@inertiajs/react';
import { Reveal } from '@/components/reveal';
import { Pagination } from '@/components/storefront/pagination';
import { ProductCard } from '@/components/storefront/product-card';
import type { Category, Paginated, Product } from '@/types';

type Props = {
    category: Category;
    products: Paginated<Product>;
};

export default function Collection({ category, products }: Props) {
    return (
        <>
            <Head title={`${category.name} — Atelier Lilivm`} />

            <section className="mx-auto max-w-6xl px-6 py-12">
                <Link
                    href="/shop"
                    className="text-xs uppercase tracking-[0.22em] text-[#a08f79] hover:text-[#2f2a24]"
                >
                    ← Back to shop
                </Link>

                <p className="mt-8 text-xs uppercase tracking-[0.3em] text-[#a08f79]">
                    Collection
                </p>
                <h1 className="mt-2 font-serif text-4xl">{category.name}</h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6f6558]">
                    {category.description ??
                        'Editable collection description.'}
                </p>

                <p className="mt-6 text-sm text-[#6f6558]">
                    {products.total} pieces
                </p>

                {products.data.length > 0 ? (
                    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {products.data.map((product, index) => (
                            <Reveal key={product.id} delay={index * 60}>
                                <ProductCard product={product} />
                            </Reveal>
                        ))}
                    </div>
                ) : (
                    <p className="mt-6 rounded-2xl border border-dashed border-[#d9cfc0] p-8 text-center text-sm text-[#6f6558]">
                        This collection does not have any active pieces yet.
                    </p>
                )}

                <Pagination paginator={products} />
            </section>
        </>
    );
}
