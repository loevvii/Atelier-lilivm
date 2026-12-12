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
import { createAdminProduct, getAdminCategories } from '@/spa/services/admin';
import { ApiError } from '@/spa/services/api';
import type { ApiCategory } from '@/spa/types';

export default function AdminProductCreatePage() {
    const [categories, setCategories] = useState<ApiCategory[]>([]);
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

        getAdminCategories()
            .then((data) => {
                if (active) {
                    setCategories(data);
                }
            })
            .catch((requestError: unknown) => {
                if (active) {
                    setError(
                        requestError instanceof Error
                            ? requestError.message
                            : 'Unable to load collections.',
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

    const handleSubmit = async (values: AdminProductValues) => {
        setSubmitting(true);
        setServerErrors({});

        try {
            await createAdminProduct(values);
            toast.success('Product created.');
            navigate('/admin/products');
        } catch (requestError) {
            if (requestError instanceof ApiError) {
                setServerErrors(requestError.errors);
                toast.error(requestError.message);
            } else {
                toast.error(
                    requestError instanceof Error
                        ? requestError.message
                        : 'Unable to create the product.',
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
                title="Create product"
                description="Add artwork, set its base price and stock, and optionally define variants."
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
                <AdminLoading message="Loading collections…" />
            ) : error ? (
                <AdminErrorState
                    message={error}
                    onRetry={() => setRefreshKey((key) => key + 1)}
                />
            ) : (
                <ProductForm
                    categories={categories}
                    submitLabel="Create product"
                    isSubmitting={submitting}
                    serverErrors={serverErrors}
                    onSubmit={handleSubmit}
                />
            )}
        </>
    );
}
