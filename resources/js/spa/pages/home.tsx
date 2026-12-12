import { useEffect } from 'react';
import { Container } from '@/components/storefront/container';
import { Reveal } from '@/components/reveal';
import { ProductGrid } from '@/spa/components/product-grid';
import { SectionHeading } from '@/spa/components/section-heading';
import { Link } from '@/spa/router';
import { assetUrl } from '@/spa/services/api';
import { getCategories, getProducts } from '@/spa/services/products';
import type { ApiCategory, ApiProduct } from '@/spa/types';
import { preferredCategoryOrder, storefrontContent } from '@/data/storefront';
import { useState } from 'react';

export default function HomePage() {
    const [products, setProducts] = useState<ApiProduct[]>([]);
    const [categories, setCategories] = useState<ApiCategory[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;
        setIsLoading(true);

        Promise.all([
            getProducts({ featured: true, per_page: 6, sort: 'newest' }),
            getCategories(),
        ])
            .then(([productPage, loadedCategories]) => {
                if (!active) {
                    return;
                }

                setProducts(productPage.data);
                setCategories(loadedCategories);
                setError(null);
            })
            .catch((loadError: unknown) => {
                if (active) {
                    setError(
                        loadError instanceof Error
                            ? loadError.message
                            : 'The storefront could not be loaded.',
                    );
                }
            })
            .finally(() => {
                if (active) {
                    setIsLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, []);

    const orderedCategories = [...categories].sort((a, b) => {
        const aIndex = preferredCategoryOrder.indexOf(a.slug);
        const bIndex = preferredCategoryOrder.indexOf(b.slug);

        if (aIndex === -1 && bIndex === -1) {
            return a.name.localeCompare(b.name);
        }

        if (aIndex === -1) {
            return 1;
        }

        if (bIndex === -1) {
            return -1;
        }

        return aIndex - bIndex;
    });

    const heroImage = assetUrl(storefrontContent.hero.image);
    const profileImage = assetUrl(storefrontContent.artist.image);

    return (
        <>
            <section className="border-b border-atelier-border">
                <Container className="grid gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:py-20">
                    <Reveal>
                        <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                            {storefrontContent.hero.eyebrow}
                        </p>
                        <h1 className="mt-4 max-w-xl text-5xl font-medium tracking-[-0.045em] text-atelier-ink sm:text-6xl">
                            Art for the everyday.
                        </h1>
                        <p className="mt-5 max-w-md text-sm leading-7 text-atelier-muted">
                            {storefrontContent.hero.description}
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                to="/shop"
                                className="rounded-[2px] border border-atelier-ink bg-atelier-ink px-6 py-3 text-sm text-atelier-bg transition-colors hover:bg-atelier-bg hover:text-atelier-ink"
                            >
                                {storefrontContent.hero.primaryCta.label}
                            </Link>
                            <Link
                                to="/about"
                                className="rounded-[2px] border border-atelier-border px-6 py-3 text-sm text-atelier-muted transition-colors hover:border-atelier-ink hover:text-atelier-ink"
                            >
                                {storefrontContent.hero.secondaryCta.label}
                            </Link>
                        </div>
                    </Reveal>

                    <Reveal delay={120}>
                        <div className="aspect-[4/5] overflow-hidden rounded-[2px] border border-atelier-border bg-atelier-surface">
                            {heroImage ? (
                                <img
                                    src={heroImage}
                                    alt={storefrontContent.hero.imageAlt}
                                    decoding="async"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center px-8 text-center text-[11px] tracking-[0.18em] text-atelier-muted uppercase">
                                    Featured artwork
                                </div>
                            )}
                        </div>
                    </Reveal>
                </Container>
            </section>

            <section>
                <Container className="py-12 lg:py-16">
                    <SectionHeading
                        eyebrow={storefrontContent.selectedWorks.eyebrow}
                        title={storefrontContent.selectedWorks.title}
                        action={storefrontContent.selectedWorks.action}
                    />
                    <div className="mt-8">
                        {error ? (
                            <div className="border border-[#b06a54] bg-[#f7ece7] px-4 py-3 text-sm text-[#8a4b3a]">
                                {error}
                            </div>
                        ) : (
                            <ProductGrid
                                products={products}
                                emptyMessage={
                                    isLoading
                                        ? 'Loading selected works…'
                                        : 'New work is on its way.'
                                }
                            />
                        )}
                    </div>
                </Container>
            </section>

            <section className="border-y border-atelier-border bg-atelier-surface/40">
                <Container className="py-12 lg:py-16">
                    <SectionHeading
                        eyebrow={storefrontContent.categories.eyebrow}
                        title={storefrontContent.categories.title}
                    />
                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        {orderedCategories.map((category) => (
                            <Link
                                key={category.id}
                                to={`/shop?category=${category.slug}`}
                                className="border border-atelier-border bg-atelier-bg p-6 transition-colors hover:border-atelier-ink"
                            >
                                <p className="text-[10px] tracking-[0.18em] text-atelier-muted uppercase">
                                    {category.products_count ?? 0} pieces
                                </p>
                                <h3 className="mt-3 text-xl font-medium text-atelier-ink">
                                    {category.name}
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-atelier-muted">
                                    {category.description ??
                                        'Explore the collection.'}
                                </p>
                            </Link>
                        ))}
                        {!isLoading && orderedCategories.length === 0 ? (
                            <p className="text-sm text-atelier-muted">
                                Collections are being prepared.
                            </p>
                        ) : null}
                    </div>
                </Container>
            </section>

            <section>
                <Container className="grid gap-10 py-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:py-16">
                    <Reveal>
                        <div className="aspect-[4/5] overflow-hidden rounded-[2px] border border-atelier-border bg-atelier-surface">
                            {profileImage ? (
                                <img
                                    src={profileImage}
                                    alt={storefrontContent.artist.imageAlt}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center px-8 text-center text-[11px] tracking-[0.18em] text-atelier-muted uppercase">
                                    Artist portrait placeholder
                                </div>
                            )}
                        </div>
                    </Reveal>
                    <Reveal delay={100}>
                        <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                            {storefrontContent.artist.eyebrow}
                        </p>
                        <h2 className="mt-3 max-w-xl text-3xl font-medium tracking-[-0.03em] text-atelier-ink sm:text-4xl">
                            {storefrontContent.artist.title}
                        </h2>
                        <p className="mt-5 max-w-lg text-sm leading-7 text-atelier-muted">
                            {storefrontContent.artist.body}
                        </p>
                        <Link
                            to={storefrontContent.artist.action.href}
                            className="mt-7 inline-flex border-b border-atelier-ink pb-1 text-sm text-atelier-ink"
                        >
                            {storefrontContent.artist.action.label}
                        </Link>
                    </Reveal>
                </Container>
            </section>
        </>
    );
}
