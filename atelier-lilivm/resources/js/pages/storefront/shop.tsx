import { Head } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { Container } from '@/components/storefront/container';
import { EmptyState } from '@/components/storefront/empty-state';
import { ProductFilters } from '@/components/storefront/product-filters';
import { ProductGrid } from '@/components/storefront/product-grid';
import { ProductSearch } from '@/components/storefront/product-search';
import { ProductSort } from '@/components/storefront/product-sort';
import {
    filterCatalogProducts,
    sortCategoriesByPreferredOrder,
    toCatalogProducts,
} from '@/lib/product-catalog';
import type {
    AvailabilityFilter,
    CatalogSort,
    Category,
    Paginated,
    Product,
} from '@/types';

type Props = {
    products: Paginated<Product>;
    categories: Category[];
};

export default function Shop({ products, categories }: Props) {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');
    const [availability, setAvailability] =
        useState<AvailabilityFilter>('all');
    const [sort, setSort] = useState<CatalogSort>('featured');

    const catalogProducts = useMemo(
        () => toCatalogProducts(products.data),
        [products.data],
    );
    const orderedCategories = useMemo(
        () => sortCategoriesByPreferredOrder(categories),
        [categories],
    );
    const visibleProducts = useMemo(
        () =>
            filterCatalogProducts(catalogProducts, {
                search,
                category,
                availability,
                sort,
            }),
        [catalogProducts, search, category, availability, sort],
    );

    const hasActiveFilters =
        search.trim() !== '' ||
        category !== 'all' ||
        availability !== 'all' ||
        sort !== 'featured';

    const clearFilters = () => {
        setSearch('');
        setCategory('all');
        setAvailability('all');
        setSort('featured');
    };

    return (
        <>
            <Head title="Shop">
                <meta
                    name="description"
                    content="Browse art prints, stickers, and enamel pins from Atelier Lilivm."
                />
            </Head>

            <section className="border-b border-atelier-border">
                <Container className="py-12 lg:py-20">
                    <div className="max-w-3xl">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                            Shop
                        </p>
                        <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                            Prints, stickers, and pins.
                        </h1>
                        <p className="mt-4 max-w-xl text-sm leading-7 text-atelier-muted">
                            Small works for everyday spaces. Filter by
                            collection, search by name, or sort the catalog.
                        </p>
                    </div>
                </Container>
            </section>

            <section>
                <Container className="py-10 lg:py-14">
                    <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
                        <ProductSearch value={search} onChange={setSearch} />
                        <ProductSort value={sort} onChange={setSort} />
                    </div>

                    <div className="mt-5">
                        <ProductFilters
                            categories={orderedCategories}
                            selectedCategory={category}
                            onCategoryChange={setCategory}
                            availability={availability}
                            onAvailabilityChange={setAvailability}
                        />
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-atelier-muted">
                        <p>
                            {visibleProducts.length} of{' '}
                            {catalogProducts.length} works
                        </p>
                        {hasActiveFilters ? (
                            <button
                                type="button"
                                onClick={clearFilters}
                                className="text-[11px] uppercase tracking-[0.14em] transition-colors hover:text-atelier-ink"
                            >
                                Clear filters
                            </button>
                        ) : null}
                    </div>

                    {visibleProducts.length > 0 ? (
                        <ProductGrid
                            products={visibleProducts}
                            compact
                            className="mt-8"
                        />
                    ) : (
                        <div className="mt-8">
                            <EmptyState
                                title={
                                    catalogProducts.length === 0
                                        ? 'The shop is being prepared.'
                                        : 'No pieces found.'
                                }
                                description={
                                    catalogProducts.length === 0
                                        ? 'New work is on its way. Check back soon.'
                                        : 'Try a different search, collection, or availability filter.'
                                }
                                action={
                                    catalogProducts.length > 0 &&
                                    hasActiveFilters
                                        ? {
                                              label: 'Clear filters',
                                              onClick: clearFilters,
                                          }
                                        : undefined
                                }
                            />
                        </div>
                    )}
                </Container>
            </section>
        </>
    );
}
