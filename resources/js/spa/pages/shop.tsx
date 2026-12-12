import { useEffect, useMemo, useState } from 'react';
import { EmptyState } from '@/components/storefront/empty-state';
import { ProductFilters } from '@/components/storefront/product-filters';
import { ProductGridSkeleton } from '@/components/storefront/product-grid-skeleton';
import { ProductSearch } from '@/components/storefront/product-search';
import { ProductSort } from '@/components/storefront/product-sort';
import { Container } from '@/components/storefront/container';
import { Pagination } from '@/spa/components/pagination';
import { ProductGrid } from '@/spa/components/product-grid';
import { useHashLocation } from '@/spa/router';
import { getCategories, getProducts } from '@/spa/services/products';
import type { ApiCategory, ApiProduct, Paginated } from '@/spa/types';
import type { AvailabilityFilter, CatalogSort } from '@/types';
import { preferredCategoryOrder } from '@/data/storefront';

function useDebouncedValue<T>(value: T, delay = 300): T {
    const [debounced, setDebounced] = useState(value);

    useEffect(() => {
        const timer = window.setTimeout(() => setDebounced(value), delay);

        return () => window.clearTimeout(timer);
    }, [value, delay]);

    return debounced;
}

function apiSort(sort: CatalogSort) {
    switch (sort) {
        case 'name-asc':
            return 'name_asc' as const;
        case 'price-asc':
            return 'price_asc' as const;
        case 'price-desc':
            return 'price_desc' as const;
        default:
            return 'featured' as const;
    }
}

export default function ShopPage() {
    const { query } = useHashLocation();
    const queryCategory = query.get('category') ?? 'all';
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState(queryCategory);
    const [availability, setAvailability] = useState<AvailabilityFilter>('all');
    const [sort, setSort] = useState<CatalogSort>('featured');
    const [page, setPage] = useState(1);
    const [categories, setCategories] = useState<ApiCategory[]>([]);
    const [products, setProducts] = useState<ApiProduct[]>([]);
    const [meta, setMeta] = useState<Paginated<ApiProduct>['meta'] | null>(
        null,
    );
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState(0);
    const debouncedSearch = useDebouncedValue(search);

    useEffect(() => {
        setCategory(queryCategory);
    }, [queryCategory]);

    useEffect(() => {
        let active = true;

        getCategories()
            .then((loaded) => {
                if (active) {
                    setCategories(loaded);
                }
            })
            .catch(() => {
                // Filters can still work without the category list.
            });

        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        setPage(1);
    }, [debouncedSearch, category, availability, sort]);

    useEffect(() => {
        let active = true;
        setIsLoading(true);

        getProducts({
            search: debouncedSearch || undefined,
            category: category !== 'all' ? category : undefined,
            in_stock:
                availability === 'all'
                    ? undefined
                    : availability === 'in-stock',
            sort: apiSort(sort),
            page,
            per_page: 12,
        })
            .then((result) => {
                if (!active) {
                    return;
                }

                setProducts(result.data);
                setMeta(result.meta);
                setError(null);
            })
            .catch((loadError: unknown) => {
                if (active) {
                    setError(
                        loadError instanceof Error
                            ? loadError.message
                            : 'The catalog could not be loaded.',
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
    }, [debouncedSearch, category, availability, sort, page, reloadKey]);

    const orderedCategories = useMemo(() => {
        return [...categories].sort((a, b) => {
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
    }, [categories]);

    const clearFilters = () => {
        setSearch('');
        setCategory('all');
        setAvailability('all');
        setSort('featured');
        setPage(1);
    };

    return (
        <>
            <section className="border-b border-atelier-border">
                <Container className="py-12 lg:py-20">
                    <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                        Shop
                    </p>
                    <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                        Prints, stickers, and pins.
                    </h1>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-atelier-muted">
                        Small works for everyday spaces. Search, filter, and
                        sort the live catalog.
                    </p>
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
                            {meta?.total ?? products.length}{' '}
                            {(meta?.total ?? products.length) === 1
                                ? 'piece'
                                : 'pieces'}
                        </p>
                        {search ||
                        category !== 'all' ||
                        availability !== 'all' ||
                        sort !== 'featured' ? (
                            <button
                                type="button"
                                onClick={clearFilters}
                                className="text-[11px] tracking-[0.14em] uppercase transition-colors hover:text-atelier-ink"
                            >
                                Clear filters
                            </button>
                        ) : null}
                    </div>

                    <div className="mt-8">
                        {error ? (
                            <div className="border border-[#b06a54] bg-[#f7ece7] px-4 py-4 text-sm text-[#8a4b3a]">
                                <p>{error}</p>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setReloadKey((key) => key + 1)
                                    }
                                    className="mt-3 border border-[#8a4b3a] px-3 py-1.5 text-[11px] tracking-[0.14em] uppercase"
                                >
                                    Try again
                                </button>
                            </div>
                        ) : isLoading ? (
                            <ProductGridSkeleton count={6} />
                        ) : products.length === 0 ? (
                            <EmptyState
                                title="No pieces found."
                                description="Try a different search, collection, or availability filter."
                                action={{
                                    label: 'Clear filters',
                                    onClick: clearFilters,
                                }}
                            />
                        ) : (
                            <>
                                <ProductGrid products={products} compact />
                                {meta ? (
                                    <Pagination
                                        page={meta.current_page}
                                        lastPage={meta.last_page}
                                        onPageChange={setPage}
                                    />
                                ) : null}
                            </>
                        )}
                    </div>
                </Container>
            </section>
        </>
    );
}
