import { Head, Link } from '@inertiajs/react';
import type { Category, Product } from '@/types';

type Props = {
    product: Product;
    categories: Category[];
};

const inputClass =
    'mt-1 w-full rounded-xl border border-[#d9cfc0] bg-white px-3 py-2 text-sm text-[#2f2a24] outline-none focus:border-[#a08f79]';

export default function EditProduct({ product, categories }: Props) {
    return (
        <>
            <Head title={`Edit ${product.name}`} />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-[#a08f79]">
                        Catalog
                    </p>
                    <h1 className="mt-2 font-serif text-4xl">Edit product</h1>
                    <p className="mt-2 text-sm text-[#6f6558]">
                        {product.name} · {product.slug}
                    </p>
                </div>
                <Link
                    href="/admin/products"
                    className="rounded-full border border-[#d9cfc0] px-5 py-2.5 text-sm text-[#6f6558]"
                >
                    Back to products
                </Link>
            </div>

            <div className="mt-6 rounded-2xl border border-[#d9cfc0] bg-[#efe6d8] p-4 text-sm text-[#6f6558]">
                Local placeholder form. The working update flow is{' '}
                <code className="rounded bg-white px-1.5 py-0.5">
                    PATCH /api/admin/products/{product.slug}
                </code>{' '}
                with a Sanctum admin token.
            </div>

            <form
                onSubmit={(event) => event.preventDefault()}
                className="mt-6 grid gap-5 rounded-2xl border border-[#d9cfc0] bg-[#fffdf8] p-6 md:grid-cols-2"
            >
                <label className="text-sm">
                    <span className="font-medium">Name</span>
                    <input
                        name="name"
                        type="text"
                        defaultValue={product.name}
                        className={inputClass}
                    />
                </label>

                <label className="text-sm">
                    <span className="font-medium">Collection</span>
                    <select
                        name="category_id"
                        defaultValue={product.category_id}
                        className={inputClass}
                    >
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="text-sm">
                    <span className="font-medium">Type</span>
                    <select
                        name="product_type"
                        defaultValue={product.product_type}
                        className={inputClass}
                    >
                        <option value="art_print">Art print</option>
                        <option value="sticker">Sticker</option>
                        <option value="pin">Enamel pin</option>
                    </select>
                </label>

                <label className="text-sm">
                    <span className="font-medium">Price</span>
                    <input
                        name="price"
                        type="number"
                        step="0.01"
                        min="0"
                        defaultValue={product.price}
                        className={inputClass}
                    />
                </label>

                <label className="text-sm">
                    <span className="font-medium">Stock</span>
                    <input
                        name="stock"
                        type="number"
                        min="0"
                        defaultValue={product.stock}
                        className={inputClass}
                    />
                </label>

                <label className="text-sm">
                    <span className="font-medium">Replace image</span>
                    <input
                        name="image"
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className={inputClass}
                    />
                    {product.image_url ? (
                        <span className="mt-2 block text-xs text-[#8a7f70]">
                            An image is already attached.
                        </span>
                    ) : null}
                </label>

                <label className="text-sm md:col-span-2">
                    <span className="font-medium">Description</span>
                    <textarea
                        name="description"
                        rows={5}
                        defaultValue={product.description ?? ''}
                        className={inputClass}
                    />
                </label>

                <label className="flex items-center gap-2 text-sm md:col-span-2">
                    <input
                        name="is_active"
                        type="checkbox"
                        defaultChecked={product.is_active}
                        className="h-4 w-4"
                    />
                    <span>Active and visible in the storefront</span>
                </label>

                <div className="flex flex-wrap gap-3 md:col-span-2">
                    <button
                        type="submit"
                        className="rounded-full bg-[#2f2a24] px-6 py-2.5 text-sm text-[#f6f1e8] opacity-70"
                    >
                        Save changes — wire to API
                    </button>
                    <Link
                        href="/admin/products"
                        className="rounded-full border border-[#d9cfc0] px-6 py-2.5 text-sm text-[#6f6558]"
                    >
                        Cancel
                    </Link>
                </div>
            </form>
        </>
    );
}
