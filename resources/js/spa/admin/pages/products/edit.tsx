import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Link, navigate } from '@/spa/router';
import {
    AdminErrorState,
    AdminLoading,
    AdminPageHeader,
} from '@/spa/admin/components/admin-ui';
import { ProductForm } from '@/spa/admin/components/product-form';
import type { AdminProductValues } from '@/spa/admin/types';
import {
    getAdminCategories,
    getAdminProduct,
    updateAdminProduct,
} from '@/spa/services/admin';
import { ApiError } from '@/spa/services/api';
import type { ApiCategory, ApiProduct } from '@/spa/types';

export default function AdminProductEditPage({ slug }: { slug: string }) {
    const [categories, setCategories] = useState<ApiCategory[]>([]);
    const [product, setProduct] = useState<ApiProduct | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [serverErrors, setServerErrors] = useState<Record<string, string[]>>(
        {},
    );
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        let active = true;

        setLoading(true);
        setError(null);

        Promise.all([getAdminCategories(), getAdminProduct(slug)])
            .then(([categoryData, productData]) => {
                if (active) {
                    setCategories(categoryData);
                    setProduct(productData);
                }
            })
            .catch((requestError: unknown) => {
                if (active) {
                    setError(
                        requestError instanceof Error
                            ? requestError.message
                            : 'Unable to load the product.',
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
    }, [slug, refreshKey]);

    const handleSubmit = async (values: AdminProductValues) => {
        if (!product) {
            return;
        }

        setSubmitting(true);
        setServerErrors({});

        try {
            await updateAdminProduct(product.slug, values);
            toast.success('Product updated.');
            navigate('/admin/products');
        } catch (requestError) {
            if (requestError instanceof ApiError) {
                setServerErrors(requestError.errors);
                toast.error(requestError.message);
            } else {
                toast.error(
                    requestError instanceof Error
                        ? requestError.message
                        : 'Unable to update the product.',
                );
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <AdminPageHeader
                eyebrow="Catalog"
                title={product?.name ?? 'Edit product'}
                description="Update pricing, stock, imagery, visibility, and product variants."
                actions={
                    <Link
                        to="/admin/products"
                        className="rounded-[2px] border border-atelier-border px-5 py-2.5 text-sm text-atelier-muted"
                    >
                        Back to products
                    </Link>
                }
            />

            {loading ? (
                <AdminLoading message="Loading product…" />
            ) : error ? (
                <AdminErrorState
                    message={error}
                    onRetry={() => setRefreshKey((key) => key + 1)}
                />
            ) : product ? (
                <ProductForm
                    categories={categories}
                    product={product}
                    submitLabel="Save changes"
                    isSubmitting={submitting}
                    serverErrors={serverErrors}
                    onSubmit={handleSubmit}
                />
            ) : null}
        </>
    );
}
