import { useEffect, useState } from 'react';
import { Container } from '@/components/storefront/container';
import { EmptyState } from '@/components/storefront/empty-state';
import { PageLoading } from '@/spa/components/page-loading';
import { Pagination } from '@/spa/components/pagination';
import { ProductGrid } from '@/spa/components/product-grid';
import { Link } from '@/spa/router';
import { ApiError } from '@/spa/services/api';
import { getCategory, getProducts } from '@/spa/services/products';
import type {
    ApiCategory,
    ApiProduct,
    Paginated,
} from '@/spa/types';

type Props = {
    slug: string;
};

export default function CollectionPage({ slug }: Props) {
    const [category, setCategory] = useState<ApiCategory | null>(null);
    const [products, setProducts] = useState<ApiProduct[]>([]);
    const [meta, setMeta] = useState<Paginated<ApiProduct>['meta'] | null>(
        null,
    );
    const [page, setPage] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        let active = true;
        setIsLoading(true);
        setNotFound(false);

        Promise.all([
            getCategory(slug),
            getProducts({ category: slug, page, per_page: 12 }),
        ])
            .then(([loadedCategory, productPage]) => {
                if (!active) {
                    return;
                }

                setCategory(loadedCategory);
                setProducts(productPage.data);
                setMeta(productPage.meta);
                setError(null);
            })
            .catch((loadError: unknown) => {
                if (!active) {
                    return;
                }

                if (loadError instanceof ApiError && loadError.status === 404) {
                    setNotFound(true);
                } else {
                    setError(
                        loadError instanceof Error
                            ? loadError.message
                            : 'The collection could not be loaded.',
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
    }, [slug, page]);

    if (isLoading && !category) {
        return <PageLoading message="Loading the collection…" />;
    }

    if (notFound || (!category && !error)) {
        return (
            <Container className="py-16">
                <EmptyState
                    title="We couldn't find that collection."
                    description="Browse the shop to discover the current collections."
                    action={{
                        label: 'Browse the shop',
                        onClick: () => {
                            window.location.hash = '#/shop';
                        },
                    }}
                />
            </Container>
        );
    }

    if (error || !category) {
        return (
            <Container className="py-16">
                <div className="border border-[#b06a54] bg-[#f7ece7] px-4 py-4 text-sm text-[#8a4b3a]">
                    {error ?? 'The collection could not be loaded.'}
                </div>
            </Container>
        );
    }

    return (
        <>
            <section className="border-b border-atelier-border">
                <Container className="py-12 lg:py-20">
                    <Link
                        to="/shop"
                        className="text-[11px] uppercase tracking-[0.16em] text-atelier-muted hover:text-atelier-ink"
                    >
                        ← All products
                    </Link>
                    <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                        Collection
                    </p>
                    <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                        {category.name}
                    </h1>
                    {category.description ? (
                        <p className="mt-4 max-w-xl text-sm leading-7 text-atelier-muted">
                            {category.description}
                        </p>
                    ) : null}
                </Container>
            </section>

            <section>
                <Container className="py-10 lg:py-14">
                    <p className="text-sm text-atelier-muted">
                        {meta?.total ?? products.length}{' '}
                        {(meta?.total ?? products.length) === 1
                            ? 'piece'
                            : 'pieces'}
                    </p>
                    <div className="mt-6">
                        <ProductGrid
                            products={products}
                            compact
                            emptyMessage="This collection is being prepared."
                        />
                    </div>
                    {meta ? (
                        <Pagination
                            page={meta.current_page}
                            lastPage={meta.last_page}
                            onPageChange={setPage}
                        />
                    ) : null}
                </Container>
            </section>
        </>
    );
}
