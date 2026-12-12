import { useEffect, useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { formatPrice } from '@/lib/format';
import { Link } from '@/spa/router';
import { Pagination } from '@/spa/components/pagination';
import {
    AdminConfirmDialog,
    AdminEmptyState,
    AdminErrorState,
    AdminLoading,
    AdminPageHeader,
    AdminStatusBadge,
    adminInputClass,
} from '@/spa/admin/components/admin-ui';
import type { AdminProductFilters } from '@/spa/admin/types';
import {
    deleteAdminProduct,
    getAdminCategories,
    getAdminProducts,
} from '@/spa/services/admin';
import { assetUrl } from '@/spa/services/api';
import type { ApiCategory, ApiProduct, Paginated } from '@/spa/types';

type SortOption = NonNullable<AdminProductFilters['sort']>;

type FilterForm = {
    search: string;
    category: string;
    status: string;
    stock: string;
    sort: SortOption;
};

const emptyFilters: FilterForm = {
    search: '',
    category: '',
    status: '',
    stock: '',
    sort: 'newest',
};

export default function AdminProductsPage() {
    const [products, setProducts] = useState<Paginated<ApiProduct> | null>(
        null,
    );
    const [categories, setCategories] = useState<ApiCategory[]>([]);
    const [filters, setFilters] = useState<AdminProductFilters>({
        page: 1,
        per_page: 15,
        sort: 'newest',
    });
    const [filterForm, setFilterForm] = useState<FilterForm>(emptyFilters);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [refreshKey, setRefreshKey] = useState(0);
    const [pendingDelete, setPendingDelete] = useState<ApiProduct | null>(null);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        let active = true;

        getAdminCategories()
            .then((data) => {
                if (active) {
                    setCategories(data);
                }
            })
            .catch(() => {
                // The category filter is optional; the product list still works.
            });

        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        let active = true;

        setLoading(true);
        setError(null);

        getAdminProducts(filters)
            .then((data) => {
                if (active) {
                    setProducts(data);
                }
            })
            .catch((requestError: unknown) => {
                if (active) {
                    setProducts(null);
                    setError(
                        requestError instanceof Error
                            ? requestError.message
                            : 'Unable to load products.',
                    );
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, [filters, refreshKey]);

    const applyFilters = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setFilters({
            search: filterForm.search.trim() || undefined,
            category: filterForm.category || undefined,
            is_active:
                filterForm.status === 'active'
                    ? true
                    : filterForm.status === 'inactive'
                      ? false
                      : undefined,
            in_stock:
                filterForm.stock === 'in'
                    ? true
                    : filterForm.stock === 'out'
                      ? false
                      : undefined,
            sort: filterForm.sort,
            page: 1,
            per_page: 15,
        });
    };

    const resetFilters = () => {
        setFilterForm(emptyFilters);
        setFilters({ page: 1, per_page: 15, sort: 'newest' });
    };

    const confirmDelete = async () => {
        if (!pendingDelete) {
            return;
        }

        setDeleting(true);

        try {
            await deleteAdminProduct(pendingDelete.slug);
            toast.success('Product deleted.');
            setPendingDelete(null);
            setRefreshKey((key) => key + 1);
        } catch (requestError) {
            toast.error(
                requestError instanceof Error
                    ? requestError.message
                    : 'Unable to delete the product.',
            );
        } finally {
            setDeleting(false);
        }
    };

    return (
        <>
            <AdminPageHeader
                eyebrow="Catalog"
                title="Products"
                description="Manage the artwork, print options, pricing, visibility, and stock."
                actions={
                    <Link
                        to="/admin/products/create"
                        className="rounded-[2px] border border-atelier-ink bg-atelier-ink px-5 py-2.5 text-sm text-atelier-bg"
                    >
                        Create product
                    </Link>
                }
            />

            <form
                onSubmit={applyFilters}
                className="mt-6 grid gap-3 border border-atelier-border bg-atelier-surface p-4 md:grid-cols-2 xl:grid-cols-6"
            >
                <input
                    type="search"
                    value={filterForm.search}
                    onChange={(event) =>
                        setFilterForm((current) => ({
                            ...current,
                            search: event.target.value,
                        }))
                    }
                    placeholder="Search products"
                    aria-label="Search products"
                    className={adminInputClass}
                />
                <select
                    value={filterForm.category}
                    onChange={(event) =>
                        setFilterForm((current) => ({
                            ...current,
                            category: event.target.value,
                        }))
                    }
                    aria-label="Filter by category"
                    className={adminInputClass}
                >
                    <option value="">All categories</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.slug}>
                            {category.name}
                        </option>
                    ))}
                </select>
                <select
                    value={filterForm.status}
                    onChange={(event) =>
                        setFilterForm((current) => ({
                            ...current,
                            status: event.target.value,
                        }))
                    }
                    aria-label="Filter by status"
                    className={adminInputClass}
                >
                    <option value="">All statuses</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
                <select
                    value={filterForm.stock}
                    onChange={(event) =>
                        setFilterForm((current) => ({
                            ...current,
                            stock: event.target.value,
                        }))
                    }
                    aria-label="Filter by availability"
                    className={adminInputClass}
                >
                    <option value="">All availability</option>
                    <option value="in">In stock</option>
                    <option value="out">Out of stock</option>
                </select>
                <select
                    value={filterForm.sort}
                    onChange={(event) =>
                        setFilterForm((current) => ({
                            ...current,
                            sort: event.target.value as SortOption,
                        }))
                    }
                    aria-label="Sort products"
                    className={adminInputClass}
                >
                    <option value="newest">Newest</option>
                    <option value="name_asc">Name: A–Z</option>
                    <option value="name_desc">Name: Z–A</option>
                    <option value="price_asc">Price: low to high</option>
                    <option value="price_desc">Price: high to low</option>
                </select>
                <div className="flex gap-2 xl:col-span-1">
                    <button
                        type="submit"
                        className="flex-1 rounded-[2px] border border-atelier-ink bg-atelier-ink px-4 py-2.5 text-sm text-atelier-bg"
                    >
                        Apply
                    </button>
                    <button
                        type="button"
                        onClick={resetFilters}
                        className="rounded-[2px] border border-atelier-border px-4 py-2.5 text-sm text-atelier-muted"
                    >
                        Reset
                    </button>
                </div>
            </form>

            {loading && !products ? (
                <AdminLoading message="Loading products…" />
            ) : error ? (
                <AdminErrorState
                    message={error}
                    onRetry={() => setRefreshKey((key) => key + 1)}
                />
            ) : !products || products.data.length === 0 ? (
                <AdminEmptyState
                    title="No products found"
                    description="Try a different filter, or create the first product in this collection."
                    action={
                        <Link
                            to="/admin/products/create"
                            className="inline-flex rounded-[2px] border border-atelier-ink bg-atelier-ink px-5 py-2.5 text-sm text-atelier-bg"
                        >
                            Create product
                        </Link>
                    }
                />
            ) : (
                <>
                    <div className="mt-6 overflow-x-auto border border-atelier-border bg-atelier-surface">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-atelier-border text-[10px] tracking-[0.14em] text-atelier-muted uppercase">
                                <tr>
                                    <th className="px-4 py-3">Product</th>
                                    <th className="px-4 py-3">Category</th>
                                    <th className="px-4 py-3 text-right">
                                        Price
                                    </th>
                                    <th className="px-4 py-3 text-right">
                                        Stock
                                    </th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3 text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-atelier-border">
                                {products.data.map((product) => (
                                    <tr key={product.id}>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                <div className="h-12 w-12 shrink-0 overflow-hidden border border-atelier-border bg-atelier-bg">
                                                    {product.image_url ? (
                                                        <img
                                                            src={
                                                                assetUrl(
                                                                    product.image_url,
                                                                ) ?? undefined
                                                            }
                                                            alt={product.name}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <span className="flex h-full items-center justify-center px-1 text-center text-[8px] text-atelier-muted uppercase">
                                                            No image
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="min-w-0">
                                                    <Link
                                                        to={`/admin/products/${product.slug}/edit`}
                                                        className="font-medium hover:underline"
                                                    >
                                                        {product.name}
                                                    </Link>
                                                    <p className="truncate text-[11px] text-atelier-muted">
                                                        {product.slug}
                                                        {product.has_variants
                                                            ? ` · ${product.variants?.length ?? 0} variants`
                                                            : ''}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            {product.category?.name ?? '—'}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            {formatPrice(product.price)}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            {product.stock}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <AdminStatusBadge
                                                    status={
                                                        product.is_active
                                                            ? 'active'
                                                            : 'inactive'
                                                    }
                                                />
                                                {product.is_featured ? (
                                                    <span className="text-[10px] tracking-[0.12em] text-atelier-muted uppercase">
                                                        Featured
                                                    </span>
                                                ) : null}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-end gap-3">
                                                <Link
                                                    to={`/admin/products/${product.slug}/edit`}
                                                    className="text-[10px] tracking-[0.14em] text-atelier-muted uppercase hover:text-atelier-ink"
                                                >
                                                    Edit
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setPendingDelete(
                                                            product,
                                                        )
                                                    }
                                                    className="text-[10px] tracking-[0.14em] text-[#8a4b3a] uppercase hover:underline"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <Pagination
                        page={products.meta.current_page}
                        lastPage={products.meta.last_page}
                        onPageChange={(page) =>
                            setFilters((current) => ({ ...current, page }))
                        }
                    />
                </>
            )}

            <AdminConfirmDialog
                open={pendingDelete !== null}
                title="Delete product?"
                description={
                    pendingDelete
                        ? `"${pendingDelete.name}" and its image will be permanently deleted. Past order records keep their saved product and variant snapshots.`
                        : ''
                }
                confirmLabel="Delete product"
                busy={deleting}
                onConfirm={confirmDelete}
                onCancel={() => setPendingDelete(null)}
            />
        </>
    );
}
