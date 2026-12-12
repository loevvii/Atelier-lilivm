import { useEffect, useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { Link } from '@/spa/router';
import {
    AdminConfirmDialog,
    AdminEmptyState,
    AdminErrorState,
    AdminLoading,
    AdminPageHeader,
    adminInputClass,
    adminLabelClass,
} from '@/spa/admin/components/admin-ui';
import type { AdminCategoryValues } from '@/spa/admin/types';
import {
    createAdminCategory,
    deleteAdminCategory,
    getAdminCategories,
    updateAdminCategory,
} from '@/spa/services/admin';
import { ApiError } from '@/spa/services/api';
import type { ApiCategory } from '@/spa/types';

const emptyForm: AdminCategoryValues = {
    name: '',
    slug: '',
    description: '',
};

export default function AdminCategoriesPage() {
    const [categories, setCategories] = useState<ApiCategory[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [form, setForm] = useState<AdminCategoryValues>(emptyForm);
    const [editingSlug, setEditingSlug] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);
    const [serverErrors, setServerErrors] = useState<Record<string, string[]>>(
        {},
    );
    const [refreshKey, setRefreshKey] = useState(0);
    const [pendingDelete, setPendingDelete] = useState<ApiCategory | null>(
        null,
    );
    const [deleting, setDeleting] = useState(false);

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
                            : 'Unable to load categories.',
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

    const resetForm = () => {
        setForm(emptyForm);
        setEditingSlug(null);
        setServerErrors({});
    };

    const startEdit = (category: ApiCategory) => {
        setForm({
            name: category.name,
            slug: category.slug,
            description: category.description ?? '',
        });
        setEditingSlug(category.slug);
        setServerErrors({});
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors: Record<string, string> = {};

        if (form.name.trim() === '') {
            nextErrors.name = 'Give the collection a name.';
        }

        if (Object.keys(nextErrors).length > 0) {
            setServerErrors(
                Object.fromEntries(
                    Object.entries(nextErrors).map(([key, message]) => [
                        key,
                        [message],
                    ]),
                ),
            );

            return;
        }

        setSaving(true);
        setServerErrors({});

        try {
            if (editingSlug) {
                await updateAdminCategory(editingSlug, form);
                toast.success('Category updated.');
            } else {
                await createAdminCategory(form);
                toast.success('Category created.');
            }

            resetForm();
            setRefreshKey((key) => key + 1);
        } catch (requestError) {
            if (requestError instanceof ApiError) {
                setServerErrors(requestError.errors);
                toast.error(requestError.message);
            } else {
                toast.error(
                    requestError instanceof Error
                        ? requestError.message
                        : 'Unable to save the category.',
                );
            }
        } finally {
            setSaving(false);
        }
    };

    const confirmDelete = async () => {
        if (!pendingDelete) {
            return;
        }

        setDeleting(true);

        try {
            await deleteAdminCategory(pendingDelete.slug);
            toast.success('Category deleted.');
            setPendingDelete(null);
            setRefreshKey((key) => key + 1);
        } catch (requestError) {
            if (requestError instanceof ApiError) {
                toast.error(
                    requestError.errors.category?.[0] ?? requestError.message,
                );
            } else {
                toast.error(
                    requestError instanceof Error
                        ? requestError.message
                        : 'Unable to delete the category.',
                );
            }
        } finally {
            setDeleting(false);
        }
    };

    const fieldError = (key: string) => serverErrors[key]?.[0];

    return (
        <>
            <AdminPageHeader
                eyebrow="Catalog"
                title="Categories"
                description="Organize products into the collections customers browse."
                actions={
                    <button
                        type="button"
                        onClick={resetForm}
                        className="rounded-[2px] border border-atelier-ink bg-atelier-ink px-5 py-2.5 text-sm text-atelier-bg"
                    >
                        New category
                    </button>
                }
            />

            {loading ? (
                <AdminLoading message="Loading categories…" />
            ) : error ? (
                <AdminErrorState
                    message={error}
                    onRetry={() => setRefreshKey((key) => key + 1)}
                />
            ) : (
                <div className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
                    <div className="min-w-0">
                        {categories.length === 0 ? (
                            <AdminEmptyState
                                title="No categories yet"
                                description="Create the first collection to organize the catalog."
                            />
                        ) : (
                            <div className="overflow-x-auto border border-atelier-border bg-atelier-surface">
                                <table className="w-full text-left text-sm">
                                    <thead className="border-b border-atelier-border text-[10px] tracking-[0.14em] text-atelier-muted uppercase">
                                        <tr>
                                            <th className="px-4 py-3">Name</th>
                                            <th className="px-4 py-3">Slug</th>
                                            <th className="px-4 py-3 text-right">
                                                Products
                                            </th>
                                            <th className="px-4 py-3 text-right">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-atelier-border">
                                        {categories.map((category) => (
                                            <tr key={category.id}>
                                                <td className="px-4 py-4">
                                                    <p className="font-medium">
                                                        {category.name}
                                                    </p>
                                                    {category.description ? (
                                                        <p className="mt-1 max-w-sm text-[11px] leading-5 text-atelier-muted">
                                                            {
                                                                category.description
                                                            }
                                                        </p>
                                                    ) : null}
                                                </td>
                                                <td className="px-4 py-4 text-[11px] text-atelier-muted">
                                                    {category.slug}
                                                </td>
                                                <td className="px-4 py-4 text-right">
                                                    {category.products_count ??
                                                        0}
                                                </td>
                                                <td className="px-4 py-4">
                                                    <div className="flex items-center justify-end gap-3">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                startEdit(
                                                                    category,
                                                                )
                                                            }
                                                            className="text-[10px] tracking-[0.14em] text-atelier-muted uppercase hover:text-atelier-ink"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setPendingDelete(
                                                                    category,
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
                        )}
                    </div>

                    <section className="min-w-0 border border-atelier-border bg-atelier-surface p-5">
                        <p className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                            {editingSlug ? 'Edit collection' : 'New collection'}
                        </p>
                        <h2 className="mt-1 text-2xl font-medium tracking-[-0.03em]">
                            {editingSlug
                                ? (categories.find(
                                      (category) =>
                                          category.slug === editingSlug,
                                  )?.name ?? 'Collection')
                                : 'Add a category'}
                        </h2>

                        <form
                            onSubmit={handleSubmit}
                            noValidate
                            className="mt-5 space-y-4"
                        >
                            <label className="block text-sm">
                                <span className={adminLabelClass}>Name</span>
                                <input
                                    type="text"
                                    value={form.name}
                                    onChange={(event) =>
                                        setForm((current) => ({
                                            ...current,
                                            name: event.target.value,
                                        }))
                                    }
                                    className={`mt-1 ${adminInputClass}`}
                                />
                                {fieldError('name') ? (
                                    <p className="mt-1 text-xs text-[#8a4b3a]">
                                        {fieldError('name')}
                                    </p>
                                ) : null}
                            </label>

                            <label className="block text-sm">
                                <span className={adminLabelClass}>Slug</span>
                                <input
                                    type="text"
                                    value={form.slug}
                                    onChange={(event) =>
                                        setForm((current) => ({
                                            ...current,
                                            slug: event.target.value,
                                        }))
                                    }
                                    placeholder="Generated from the name if blank"
                                    className={`mt-1 ${adminInputClass}`}
                                />
                                {fieldError('slug') ? (
                                    <p className="mt-1 text-xs text-[#8a4b3a]">
                                        {fieldError('slug')}
                                    </p>
                                ) : null}
                            </label>

                            <label className="block text-sm">
                                <span className={adminLabelClass}>
                                    Description
                                </span>
                                <textarea
                                    rows={4}
                                    value={form.description}
                                    onChange={(event) =>
                                        setForm((current) => ({
                                            ...current,
                                            description: event.target.value,
                                        }))
                                    }
                                    className={`mt-1 ${adminInputClass}`}
                                />
                                {fieldError('description') ? (
                                    <p className="mt-1 text-xs text-[#8a4b3a]">
                                        {fieldError('description')}
                                    </p>
                                ) : null}
                            </label>

                            <div className="flex flex-wrap gap-3">
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="rounded-[2px] border border-atelier-ink bg-atelier-ink px-5 py-2.5 text-sm text-atelier-bg disabled:opacity-50"
                                >
                                    {saving
                                        ? 'Saving…'
                                        : editingSlug
                                          ? 'Save category'
                                          : 'Create category'}
                                </button>
                                {editingSlug ? (
                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        className="rounded-[2px] border border-atelier-border px-5 py-2.5 text-sm text-atelier-muted"
                                    >
                                        Cancel
                                    </button>
                                ) : null}
                                <Link
                                    to="/admin/products"
                                    className="rounded-[2px] border border-atelier-border px-5 py-2.5 text-sm text-atelier-muted"
                                >
                                    View products
                                </Link>
                            </div>
                        </form>
                    </section>
                </div>
            )}

            <AdminConfirmDialog
                open={pendingDelete !== null}
                title="Delete category?"
                description={
                    pendingDelete
                        ? `"${pendingDelete.name}" can only be deleted when no products are assigned to it. Products and order history are never removed by this action.`
                        : ''
                }
                confirmLabel="Delete category"
                busy={deleting}
                onConfirm={confirmDelete}
                onCancel={() => setPendingDelete(null)}
            />
        </>
    );
}
