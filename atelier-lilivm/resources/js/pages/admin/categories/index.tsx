import { Head, Link, router, useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import type { Category } from '@/types';

type Props = {
    categories: Category[];
};

const inputClass =
    'mt-1 w-full rounded-xl border border-[#d9cfc0] bg-white px-3 py-2 text-sm text-[#2f2a24] outline-none focus:border-[#a08f79]';

export default function CategoriesIndex({ categories }: Props) {
    const [editingCategory, setEditingCategory] = useState<Category | null>(
        null,
    );
    const form = useForm({
        name: '',
        description: '',
    });

    const startEditing = (category: Category) => {
        setEditingCategory(category);
        form.setData({
            name: category.name,
            description: category.description ?? '',
        });
        form.clearErrors();
    };

    const cancelEditing = () => {
        setEditingCategory(null);
        form.reset();
        form.clearErrors();
    };

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (editingCategory) {
            form.patch(`/admin/categories/${editingCategory.slug}`, {
                preserveScroll: true,
                onSuccess: () => {
                    form.reset();
                    setEditingCategory(null);
                },
            });

            return;
        }

        form.post('/admin/categories', {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    return (
        <>
            <Head title="Collections" />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-[#a08f79]">
                        Catalog
                    </p>
                    <h1 className="mt-2 font-serif text-4xl">Collections</h1>
                    <p className="mt-2 text-sm text-[#6f6558]">
                        {categories.length}{' '}
                        {categories.length === 1
                            ? 'collection'
                            : 'collections'}
                    </p>
                </div>
                <Link
                    href="/admin/products"
                    className="rounded-full border border-[#d9cfc0] px-5 py-2.5 text-sm text-[#6f6558]"
                >
                    Manage products
                </Link>
            </div>

            <form
                onSubmit={submit}
                className="mt-8 rounded-2xl border border-[#d9cfc0] bg-[#fffdf8] p-6"
            >
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="font-serif text-2xl">
                            {editingCategory
                                ? `Edit ${editingCategory.name}`
                                : 'New collection'}
                        </h2>
                        <p className="mt-1 text-sm text-[#6f6558]">
                            {editingCategory
                                ? 'Update the collection name or description.'
                                : 'Add a new collection to organize products.'}
                        </p>
                    </div>
                    {editingCategory ? (
                        <button
                            type="button"
                            onClick={cancelEditing}
                            className="text-xs uppercase tracking-[0.18em] text-[#a08f79] hover:text-[#2f2a24]"
                        >
                            Cancel edit
                        </button>
                    ) : null}
                </div>

                <div className="mt-5 grid gap-5 md:grid-cols-2">
                    <label className="text-sm">
                        <span className="font-medium">Name</span>
                        <input
                            type="text"
                            value={form.data.name}
                            onChange={(event) =>
                                form.setData('name', event.target.value)
                            }
                            className={inputClass}
                        />
                        {form.errors.name ? (
                            <p className="mt-1 text-xs text-[#8a4b3a]">
                                {form.errors.name}
                            </p>
                        ) : null}
                    </label>

                    <label className="text-sm">
                        <span className="font-medium">Description</span>
                        <textarea
                            rows={3}
                            value={form.data.description}
                            onChange={(event) =>
                                form.setData(
                                    'description',
                                    event.target.value,
                                )
                            }
                            className={inputClass}
                        />
                        {form.errors.description ? (
                            <p className="mt-1 text-xs text-[#8a4b3a]">
                                {form.errors.description}
                            </p>
                        ) : null}
                    </label>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                    <button
                        type="submit"
                        disabled={form.processing}
                        className="rounded-full bg-[#2f2a24] px-5 py-2.5 text-sm text-[#f6f1e8] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {form.processing
                            ? 'Saving...'
                            : editingCategory
                              ? 'Save changes'
                              : 'Create collection'}
                    </button>
                    {editingCategory ? (
                        <button
                            type="button"
                            onClick={cancelEditing}
                            className="rounded-full border border-[#d9cfc0] px-5 py-2.5 text-sm text-[#6f6558]"
                        >
                            Cancel
                        </button>
                    ) : null}
                </div>
            </form>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-[#d9cfc0] bg-[#fffdf8]">
                <table className="w-full text-left text-sm">
                    <thead className="bg-[#efe6d8] text-[10px] uppercase tracking-[0.18em] text-[#7a6a55]">
                        <tr>
                            <th className="px-4 py-3">Collection</th>
                            <th className="px-4 py-3">Slug</th>
                            <th className="px-4 py-3 text-right">Products</th>
                            <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eee5d8]">
                        {categories.length > 0 ? (
                            categories.map((category) => (
                                <tr key={category.id}>
                                    <td className="px-4 py-3 font-medium">
                                        {category.name}
                                    </td>
                                    <td className="px-4 py-3 text-[#6f6558]">
                                        {category.slug}
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        {category.products_count ?? 0}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center justify-end gap-3">
                                            <Link
                                                href={`/collections/${category.slug}`}
                                                className="text-xs uppercase tracking-[0.18em] text-[#a08f79] hover:text-[#2f2a24]"
                                            >
                                                View
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    startEditing(category)
                                                }
                                                className="text-xs uppercase tracking-[0.18em] text-[#a08f79] hover:text-[#2f2a24]"
                                            >
                                                Edit
                                            </button>
                                            <ConfirmDialog
                                                title="Delete collection?"
                                                description={
                                                    (category.products_count ??
                                                        0) > 0
                                                        ? `"${category.name}" still has products. Move or delete them before removing the collection.`
                                                        : `Delete "${category.name}"? This cannot be undone.`
                                                }
                                                confirmLabel="Delete collection"
                                                trigger={
                                                    <button
                                                        type="button"
                                                        className="text-xs uppercase tracking-[0.18em] text-[#8a4b3a] hover:underline"
                                                    >
                                                        Delete
                                                    </button>
                                                }
                                                onConfirm={() =>
                                                    router.delete(
                                                        `/admin/categories/${category.slug}`,
                                                        {
                                                            preserveScroll: true,
                                                        },
                                                    )
                                                }
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={4}
                                    className="px-4 py-6 text-center text-[#8a7f70]"
                                >
                                    No collections yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
}
