import { Link, useForm } from '@inertiajs/react';
import {
    useEffect,
    useState,
    type ChangeEvent,
    type FormEvent,
} from 'react';
import type { Category, Product } from '@/types';

type ProductFormData = {
    name: string;
    category_id: string;
    product_type: string;
    price: string;
    stock: string;
    description: string;
    is_active: boolean;
    image: File | null;
    _method?: 'patch';
};

type ProductFormProps = {
    categories: Category[];
    product?: Product;
    action: string;
    method?: 'post' | 'patch';
    submitLabel: string;
};

const inputClass =
    'mt-1 w-full rounded-xl border border-[#d9cfc0] bg-white px-3 py-2 text-sm text-[#2f2a24] outline-none focus:border-[#a08f79]';

export function ProductForm({
    categories,
    product,
    action,
    method = 'post',
    submitLabel,
}: ProductFormProps) {
    const form = useForm<ProductFormData>({
        name: product?.name ?? '',
        category_id: product ? String(product.category_id) : '',
        product_type: product?.product_type ?? 'art_print',
        price: product?.price ?? '',
        stock: product ? String(product.stock) : '',
        description: product?.description ?? '',
        is_active: product?.is_active ?? true,
        image: null,
        ...(method === 'patch' ? { _method: 'patch' as const } : {}),
    });
    const [imagePreview, setImagePreview] = useState<string | null>(
        product?.image_url ?? null,
    );

    useEffect(() => {
        return () => {
            if (imagePreview?.startsWith('blob:')) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        form.post(action, {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    const handleImage = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0] ?? null;

        form.setData('image', file);
        setImagePreview(
            file ? URL.createObjectURL(file) : (product?.image_url ?? null),
        );
    };

    return (
        <form
            onSubmit={submit}
            className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]"
        >
            <div className="rounded-2xl border border-[#d9cfc0] bg-[#fffdf8] p-6">
                <div className="grid gap-5 md:grid-cols-2">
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
                        <span className="font-medium">Collection</span>
                        <select
                            value={form.data.category_id}
                            onChange={(event) =>
                                form.setData(
                                    'category_id',
                                    event.target.value,
                                )
                            }
                            className={inputClass}
                        >
                            <option value="">Select a collection</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        {form.errors.category_id ? (
                            <p className="mt-1 text-xs text-[#8a4b3a]">
                                {form.errors.category_id}
                            </p>
                        ) : null}
                    </label>

                    <label className="text-sm">
                        <span className="font-medium">Type</span>
                        <select
                            value={form.data.product_type}
                            onChange={(event) =>
                                form.setData(
                                    'product_type',
                                    event.target.value,
                                )
                            }
                            className={inputClass}
                        >
                            <option value="art_print">Art print</option>
                            <option value="sticker">Sticker</option>
                            <option value="pin">Enamel pin</option>
                        </select>
                        {form.errors.product_type ? (
                            <p className="mt-1 text-xs text-[#8a4b3a]">
                                {form.errors.product_type}
                            </p>
                        ) : null}
                    </label>

                    <label className="text-sm">
                        <span className="font-medium">Price</span>
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={form.data.price}
                            onChange={(event) =>
                                form.setData('price', event.target.value)
                            }
                            placeholder="0.00"
                            className={inputClass}
                        />
                        {form.errors.price ? (
                            <p className="mt-1 text-xs text-[#8a4b3a]">
                                {form.errors.price}
                            </p>
                        ) : null}
                    </label>

                    <label className="text-sm">
                        <span className="font-medium">Stock</span>
                        <input
                            type="number"
                            min="0"
                            value={form.data.stock}
                            onChange={(event) =>
                                form.setData('stock', event.target.value)
                            }
                            placeholder="0"
                            className={inputClass}
                        />
                        {form.errors.stock ? (
                            <p className="mt-1 text-xs text-[#8a4b3a]">
                                {form.errors.stock}
                            </p>
                        ) : null}
                    </label>

                    <label className="text-sm md:col-span-2">
                        <span className="font-medium">Description</span>
                        <textarea
                            rows={5}
                            value={form.data.description}
                            onChange={(event) =>
                                form.setData(
                                    'description',
                                    event.target.value,
                                )
                            }
                            placeholder="Materials, dimensions, and care details"
                            className={inputClass}
                        />
                        {form.errors.description ? (
                            <p className="mt-1 text-xs text-[#8a4b3a]">
                                {form.errors.description}
                            </p>
                        ) : null}
                    </label>

                    <label className="flex items-center gap-2 text-sm md:col-span-2">
                        <input
                            type="checkbox"
                            checked={form.data.is_active}
                            onChange={(event) =>
                                form.setData(
                                    'is_active',
                                    event.target.checked,
                                )
                            }
                            className="h-4 w-4"
                        />
                        <span>Active and visible in the storefront</span>
                    </label>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                        type="submit"
                        disabled={form.processing}
                        className="rounded-full bg-[#2f2a24] px-6 py-2.5 text-sm text-[#f6f1e8] transition-colors hover:bg-[#3d372f] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {form.processing ? 'Saving...' : submitLabel}
                    </button>
                    <Link
                        href="/admin/products"
                        className="rounded-full border border-[#d9cfc0] px-6 py-2.5 text-sm text-[#6f6558]"
                    >
                        Cancel
                    </Link>
                </div>

                {form.progress ? (
                    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#e2d9cb]">
                        <div
                            className="h-full bg-[#2f2a24] transition-[width]"
                            style={{ width: `${form.progress.percentage}%` }}
                        />
                    </div>
                ) : null}
            </div>

            <aside className="rounded-2xl border border-[#d9cfc0] bg-[#fffdf8] p-6">
                <p className="text-sm font-medium">Product image</p>
                <p className="mt-1 text-xs leading-5 text-[#8a7f70]">
                    JPG, PNG, or WebP. Maximum 5 MB.
                </p>

                <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImage}
                    className="mt-4 block w-full text-sm text-[#6f6558] file:mr-3 file:rounded-full file:border-0 file:bg-[#2f2a24] file:px-4 file:py-2 file:text-sm file:text-[#f6f1e8]"
                />
                {form.errors.image ? (
                    <p className="mt-1 text-xs text-[#8a4b3a]">
                        {form.errors.image}
                    </p>
                ) : null}

                <div className="mt-5 aspect-[4/3] overflow-hidden rounded-xl border border-[#d9cfc0] bg-[#efe6d8]">
                    {imagePreview ? (
                        <img
                            src={imagePreview}
                            alt="Product image preview"
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center px-6 text-center text-xs uppercase tracking-[0.18em] text-[#a08f79]">
                            No image selected
                        </div>
                    )}
                </div>

                {product?.image_url ? (
                    <p className="mt-3 text-xs leading-5 text-[#8a7f70]">
                        Leave the file input empty to keep the current image.
                    </p>
                ) : null}
            </aside>
        </form>
    );
}
