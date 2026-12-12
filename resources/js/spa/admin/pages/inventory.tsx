import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Link } from '@/spa/router';
import {
    AdminEmptyState,
    AdminErrorState,
    AdminLoading,
    AdminPageHeader,
    AdminStatusBadge,
    adminInputClass,
} from '@/spa/admin/components/admin-ui';
import {
    getAdminProducts,
    updateAdminProductStock,
} from '@/spa/services/admin';
import { assetUrl } from '@/spa/services/api';
import type { ApiProduct } from '@/spa/types';

const LOW_STOCK_THRESHOLD = 5;

type StockFilter = 'all' | 'in' | 'low' | 'out';

function stockStatus(stock: number): 'in_stock' | 'low_stock' | 'out_of_stock' {
    if (stock <= 0) {
        return 'out_of_stock';
    }

    if (stock <= LOW_STOCK_THRESHOLD) {
        return 'low_stock';
    }

    return 'in_stock';
}

function InventoryRow({
    product,
    onSaved,
}: {
    product: ApiProduct;
    onSaved: (product: ApiProduct) => void;
}) {
    const [stock, setStock] = useState(String(product.stock));
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setStock(String(product.stock));
    }, [product.stock]);

    const save = async () => {
        const nextStock = Number(stock);

        if (
            stock === '' ||
            Number.isNaN(nextStock) ||
            !Number.isInteger(nextStock) ||
            nextStock < 0
        ) {
            setError('Enter a whole stock quantity of zero or more.');

            return;
        }

        setError(null);
        setSaving(true);

        try {
            const updated = await updateAdminProductStock(
                product.slug,
                nextStock,
            );
            onSaved(updated);
            toast.success(`${product.name} stock updated.`);
        } catch (requestError) {
            toast.error(
                requestError instanceof Error
                    ? requestError.message
                    : 'Unable to update stock.',
            );
        } finally {
            setSaving(false);
        }
    };

    const variants = product.variants ?? [];

    return (
        <tr>
            <td className="px-4 py-4">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 shrink-0 overflow-hidden border border-atelier-border bg-atelier-bg">
                        {product.image_url ? (
                            <img
                                src={assetUrl(product.image_url) ?? undefined}
                                alt={product.name}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <span className="flex h-full items-center justify-center text-[8px] text-atelier-muted uppercase">
                                —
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
                        <p className="text-[11px] text-atelier-muted">
                            {product.category?.name ?? 'Uncategorized'}
                        </p>
                    </div>
                </div>
            </td>
            <td className="px-4 py-4 text-right">
                <p className="font-medium">{product.stock}</p>
                <p className="text-[10px] tracking-[0.12em] text-atelier-muted uppercase">
                    {product.has_variants
                        ? `${variants.length} variants`
                        : 'Base stock'}
                </p>
            </td>
            <td className="px-4 py-4">
                <AdminStatusBadge status={stockStatus(product.stock)} />
            </td>
            <td className="px-4 py-4">
                {product.has_variants ? (
                    <div className="flex flex-wrap items-center justify-end gap-3">
                        <span className="text-[11px] text-atelier-muted">
                            {variants
                                .map(
                                    (variant) =>
                                        `${variant.name}: ${variant.stock}`,
                                )
                                .join(' · ')}
                        </span>
                        <Link
                            to={`/admin/products/${product.slug}/edit`}
                            className="text-[10px] tracking-[0.14em] text-atelier-muted uppercase hover:text-atelier-ink"
                        >
                            Edit variants
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-wrap items-center justify-end gap-2">
                        <input
                            type="number"
                            min="0"
                            step="1"
                            value={stock}
                            onChange={(event) => setStock(event.target.value)}
                            aria-label={`Stock for ${product.name}`}
                            className={`w-24 ${adminInputClass}`}
                        />
                        <button
                            type="button"
                            onClick={save}
                            disabled={saving}
                            className="rounded-[2px] border border-atelier-ink bg-atelier-ink px-3 py-2 text-[10px] tracking-[0.14em] text-atelier-bg uppercase disabled:opacity-50"
                        >
                            {saving ? 'Saving…' : 'Save'}
                        </button>
                    </div>
                )}
                {error ? (
                    <p className="mt-1 text-right text-xs text-[#8a4b3a]">
                        {error}
                    </p>
                ) : null}
            </td>
        </tr>
    );
}

export default function AdminInventoryPage() {
    const [products, setProducts] = useState<ApiProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [filter, setFilter] = useState<StockFilter>('all');
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        let active = true;

        setLoading(true);
        setError(null);

        getAdminProducts({ per_page: 100, sort: 'name_asc' })
            .then((data) => {
                if (active) {
                    setProducts(data.data);
                }
            })
            .catch((requestError: unknown) => {
                if (active) {
                    setError(
                        requestError instanceof Error
                            ? requestError.message
                            : 'Unable to load inventory.',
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
    }, [refreshKey]);

    const handleSaved = (updated: ApiProduct) => {
        setProducts((current) =>
            current.map((product) =>
                product.id === updated.id ? updated : product,
            ),
        );
    };

    const visibleProducts = products.filter((product) => {
        const status = stockStatus(product.stock);

        return (
            filter === 'all' ||
            (filter === 'in' && status === 'in_stock') ||
            (filter === 'low' && status === 'low_stock') ||
            (filter === 'out' && status === 'out_of_stock')
        );
    });

    return (
        <>
            <AdminPageHeader
                eyebrow="Operations"
                title="Inventory"
                description={`Stock counts at a glance. Low stock means ${LOW_STOCK_THRESHOLD} or fewer units; variant products are edited from the product form.`}
                actions={
                    <Link
                        to="/admin/products"
                        className="rounded-[2px] border border-atelier-border px-5 py-2.5 text-sm text-atelier-muted"
                    >
                        Manage products
                    </Link>
                }
            />

            <div className="mt-6 flex flex-wrap gap-2">
                {(
                    [
                        ['all', 'All products'],
                        ['in', 'In stock'],
                        ['low', 'Low stock'],
                        ['out', 'Out of stock'],
                    ] as const
                ).map(([value, label]) => (
                    <button
                        key={value}
                        type="button"
                        onClick={() => setFilter(value)}
                        className={
                            filter === value
                                ? 'rounded-[2px] border border-atelier-ink bg-atelier-ink px-4 py-2 text-[10px] tracking-[0.14em] text-atelier-bg uppercase'
                                : 'rounded-[2px] border border-atelier-border px-4 py-2 text-[10px] tracking-[0.14em] text-atelier-muted uppercase'
                        }
                    >
                        {label}
                    </button>
                ))}
            </div>

            {loading ? (
                <AdminLoading message="Loading inventory…" />
            ) : error ? (
                <AdminErrorState
                    message={error}
                    onRetry={() => setRefreshKey((key) => key + 1)}
                />
            ) : visibleProducts.length === 0 ? (
                <AdminEmptyState
                    title="No products in this view"
                    description="Try another stock filter or add products to the catalog."
                />
            ) : (
                <div className="mt-6 overflow-x-auto border border-atelier-border bg-atelier-surface">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-atelier-border text-[10px] tracking-[0.14em] text-atelier-muted uppercase">
                            <tr>
                                <th className="px-4 py-3">Product</th>
                                <th className="px-4 py-3 text-right">Stock</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3 text-right">Update</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-atelier-border">
                            {visibleProducts.map((product) => (
                                <InventoryRow
                                    key={product.id}
                                    product={product}
                                    onSaved={handleSaved}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    );
}
