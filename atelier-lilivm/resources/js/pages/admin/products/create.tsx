import { Head, Link } from '@inertiajs/react';
import type { Category } from '@/types';

type Props = {
    categories: Category[];
};

const inputClass =
    'mt-1 w-full rounded-xl border border-[#d9cfc0] bg-white px-3 py-2 text-sm text-[#2f2a24] outline-none focus:border-[#a08f79]';

export default function CreateProduct({ categories }: Props) {
    return (
        <>
            <Head title="Create product" />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-[#a08f79]">
                        Catalog
                    </p>
                    <h1 className="mt-2 font-serif text-4xl">Create product</h1>
                </div>
                <Link
                    href="/admin/products"
                    className="rounded-full border border-[#d9cfc0] px-5 py-2.5 text-sm text-[#6f6558]"
                >
                    Back to products
                </Link>
            </div>

            <div className="mt-6 rounded-2xl border border-[#d9cfc0] bg-[#efe6d8] p-4 text-sm text-[#6f6558]">
                Local placeholder form. The working create flow is{' '}
                <code className="rounded bg-white px-1.5 py-0.5">
                    POST /api/admin/products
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
                        placeholder="Product name"
                        className={inputClass}
                    />
                </label>

                <label className="text-sm">
                    <span className="font-medium">Collection</span>
                    <select name="category_id" className={inputClass}>
                        <option value="">Select a collection</option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="text-sm">
                    <span className="font-medium">Type</span>
                    <select name="product_type" className={inputClass}>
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
                        placeholder="0.00"
                        className={inputClass}
                    />
                </label>

                <label className="text-sm">
                    <span className="font-medium">Stock</span>
                    <input
                        name="stock"
                        type="number"
                        min="0"
                        placeholder="0"
                        className={inputClass}
                    />
                </label>

                <label className="text-sm">
                    <span className="font-medium">Image</span>
                    <input
                        name="image"
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className={inputClass}
                    />
                </label>

                <label className="text-sm md:col-span-2">
                    <span className="font-medium">Description</span>
                    <textarea
                        name="description"
                        rows={5}
                        placeholder="Materials, dimensions, and care details"
                        className={inputClass}
                    />
                </label>

                <label className="flex items-center gap-2 text-sm md:col-span-2">
                    <input
                        name="is_active"
                        type="checkbox"
                        defaultChecked
                        className="h-4 w-4"
                    />
                    <span>Active and visible in the storefront</span>
                </label>

                <div className="flex flex-wrap gap-3 md:col-span-2">
                    <button
                        type="submit"
                        className="rounded-full bg-[#2f2a24] px-6 py-2.5 text-sm text-[#f6f1e8] opacity-70"
                    >
                        Create product — wire to API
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
