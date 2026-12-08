import { Head, Link } from '@inertiajs/react';
import { ProductCard } from '@/components/storefront/product-card';
import type { Category, Product } from '@/types';

type Props = {
    categories: Category[];
    featuredProducts: Product[];
};

export default function Home({ categories, featuredProducts }: Props) {
    return (
        <>
            <Head title="Atelier Lilivm" />

            <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
                <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-[#a08f79]">
                        Independent artist storefront
                    </p>
                    <h1 className="mt-5 max-w-xl font-serif text-5xl leading-[1.05] text-[#2f2a24] lg:text-6xl">
                        Small works, printed and pinned with care.
                    </h1>
                    <p className="mt-6 max-w-lg text-base leading-7 text-[#6f6558]">
                        Art prints, stickers, and enamel pins from an independent
                        atelier. This is placeholder storefront copy — replace
                        it with the artist's own introduction.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link
                            href="/shop"
                            className="rounded-full bg-[#2f2a24] px-6 py-3 text-sm text-[#f6f1e8]"
                        >
                            Browse the shop
                        </Link>
                        <Link
                            href="/about"
                            className="rounded-full border border-[#b9a98f] px-6 py-3 text-sm text-[#2f2a24]"
                        >
                            About the artist
                        </Link>
                    </div>
                </div>

                <div className="relative min-h-72 overflow-hidden rounded-[2rem] border border-[#e2d9cb] bg-[#efe6d8]">
                    <div className="absolute inset-6 border border-dashed border-[#c9bba7]" />
                    <div className="flex h-full min-h-72 items-center justify-center p-10 text-center">
                        <div>
                            <p className="text-xs uppercase tracking-[0.3em] text-[#a08f79]">
                                Featured artwork
                            </p>
                            <p className="mt-3 font-serif text-2xl text-[#6f6558]">
                                Replace with the artist's hero image
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-6xl px-6 pb-16">
                <p className="text-xs uppercase tracking-[0.3em] text-[#a08f79]">
                    Collections
                </p>
                <h2 className="mt-2 font-serif text-3xl">Shop by collection</h2>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            href={`/collections/${category.slug}`}
                            className="rounded-2xl border border-[#e2d9cb] bg-[#fffdf8] p-6 transition hover:border-[#b9a98f]"
                        >
                            <p className="text-xs uppercase tracking-[0.24em] text-[#a08f79]">
                                {category.products_count ?? 0} pieces
                            </p>
                            <h3 className="mt-3 font-serif text-2xl">
                                {category.name}
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-[#6f6558]">
                                {category.description ??
                                    'Editable collection description.'}
                            </p>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="mx-auto max-w-6xl px-6 pb-20">
                <p className="text-xs uppercase tracking-[0.3em] text-[#a08f79]">
                    Latest releases
                </p>
                <h2 className="mt-2 font-serif text-3xl">Featured pieces</h2>

                {featuredProducts.length > 0 ? (
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <p className="mt-6 text-sm text-[#6f6558]">
                        Run the seeders to populate the featured products.
                    </p>
                )}
            </section>

            <section className="border-t border-[#e2d9cb] bg-[#fffdf8]">
                <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-[0.8fr_1.2fr]">
                    <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-[#a08f79]">
                            The artist
                        </p>
                        <h2 className="mt-2 font-serif text-3xl">
                            A note from the atelier
                        </h2>
                    </div>
                    <p className="text-base leading-7 text-[#6f6558]">
                        Artist biography placeholder. Add the artist's story,
                        process, and studio notes here. Do not publish invented
                        personal details; replace this copy with approved
                        background information.
                    </p>
                </div>
            </section>
        </>
    );
}
