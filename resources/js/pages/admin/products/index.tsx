import { Head, Link, router } from '@inertiajs/react';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { Pagination } from '@/components/storefront/pagination';
import { formatLabel, formatPrice } from '@/lib/format';
import type {
    Category,
    Paginated,
    Product,
    ProductAdminFilters,
} from '@/types';

type Props = {
    products: Paginated<Product>;
    categories: Category[];
    filters: ProductAdminFilters;
};

const inputClass =
    'rounded-xl border border-[#d9cfc0] bg-white px-3 py-2 text-sm text-[#2f2a24] outline-none focus:border-[#a08f79]';

export default function ProductsIndex({
    products,
    categories,
    filters,
}: Props) {
    const activeFilter =
        filters.is_active === true || filters.is_active === '1'
            ? '1'
            : filters.is_active === false || filters.is_active === '0'
              ? '0'
              : '';

    return (
        <>
            <Head title="Products" />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-xs tracking-[0.28em] text-[#a08f79] uppercase">
                        Catalog
                    </p>
                    <h1 className="mt-2 font-serif text-4xl">Products</h1>
                    <p className="mt-2 text-sm text-[#6f6558]">
                        {products.total}{' '}
                        {products.total === 1 ? 'product' : 'products'}
                    </p>
                </div>
                <Link
                    href="/admin/products/create"
                    className="rounded-full bg-[#2f2a24] px-5 py-2.5 text-sm text-[#f6f1e8]"
                >
                    Create product
                </Link>
            </div>

            <form
                method="get"
                action="/admin/products"
                className="mt-8 grid gap-3 rounded-2xl border border-[#d9cfc0] bg-[#fffdf8] p-4 md:grid-cols-5"
            >
                <input
                    type="search"
                    name="search"
                    placeholder="Search products"
                    defaultValue={filters.search ?? ''}
                    className={inputClass}
                />
                <select
                    name="category"
                    defaultValue={filters.category ?? ''}
                    className={inputClass}
                >
                    <option value="">All collections</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.slug}>
                            {category.name}
                        </option>
                    ))}
                </select>
                <select
                    name="product_type"
                    defaultValue={filters.product_type ?? ''}
                    className={inputClass}
                >
                    <option value="">All types</option>
                    <option value="art_print">Art prints</option>
                    <option value="sticker">Stickers</option>
                    <option value="pin">Enamel pins</option>
                </select>
                <select
                    name="is_active"
                    defaultValue={activeFilter}
                    className={inputClass}
                >
                    <option value="">All statuses</option>
                    <option value="1">Active</option>
                    <option value="0">Inactive</option>
                </select>
                <select
                    name="sort"
                    defaultValue={filters.sort ?? 'newest'}
                    className={inputClass}
                >
                    <option value="newest">Newest</option>
                    <option value="name_asc">Name: A–Z</option>
                    <option value="name_desc">Name: Z–A</option>
                    <option value="price_asc">Price: low to high</option>
                    <option value="price_desc">Price: high to low</option>
                </select>
                <div className="flex flex-wrap gap-3 md:col-span-5">
                    <button
                        type="submit"
                        className="rounded-full bg-[#2f2a24] px-5 py-2 text-sm text-[#f6f1e8]"
                    >
                        Apply filters
                    </button>
                    <Link
                        href="/admin/products"
                        className="rounded-full border border-[#d9cfc0] px-5 py-2 text-sm text-[#6f6558]"
                    >
                        Reset
                    </Link>
                </div>
            </form>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-[#d9cfc0] bg-[#fffdf8]">
                <table className="w-full text-left text-sm">
                    <thead className="bg-[#efe6d8] text-[10px] tracking-[0.18em] text-[#7a6a55] uppercase">
                        <tr>
                            <th className="px-4 py-3">Product</th>
                            <th className="px-4 py-3">Collection</th>
                            <th className="px-4 py-3">Type</th>
                            <th className="px-4 py-3 text-right">Price</th>
                            <th className="px-4 py-3 text-right">Stock</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eee5d8]">
                        {products.data.length > 0 ? (
                            products.data.map((product) => (
                                <tr key={product.id}>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#d9cfc0] bg-[#efe6d8]">
                                                {product.image_url ? (
                                                    <img
                                                        src={product.image_url}
                                                        alt={product.name}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <span className="flex h-full items-center justify-center px-1 text-center text-[9px] text-[#a08f79] uppercase">
                                                        No image
                                                    </span>
                                                )}
                                            </div>
                                            <div className="min-w-0">
                                                <Link
                                                    href={`/admin/products/${product.slug}`}
                                                    className="font-medium hover:underline"
                                                >
                                                    {product.name}
                                                </Link>
                                                <p className="truncate text-xs text-[#8a7f70]">
                                                    {product.slug}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        {product.category?.name ?? '—'}
                                    </td>
                                    <td className="px-4 py-3">
                                        {formatLabel(product.product_type)}
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        {formatPrice(product.price)}
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        {product.stock}
                                    </td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={
                                                product.is_active
                                                    ? 'rounded-full bg-[#e5ead9] px-2.5 py-1 text-xs text-[#52633a]'
                                                    : 'rounded-full bg-[#f1dcd5] px-2.5 py-1 text-xs text-[#8a4b3a]'
                                            }
                                        >
                                            {product.is_active
                                                ? 'Active'
                                                : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center justify-end gap-3">
                                            <Link
                                                href={`/admin/products/${product.slug}`}
                                                className="text-xs tracking-[0.18em] text-[#a08f79] uppercase hover:text-[#2f2a24]"
                                            >
                                                View
                                            </Link>
                                            <Link
                                                href={`/admin/products/${product.slug}/edit`}
                                                className="text-xs tracking-[0.18em] text-[#a08f79] uppercase hover:text-[#2f2a24]"
                                            >
                                                Edit
                                            </Link>
                                            <ConfirmDialog
                                                title="Delete product?"
                                                description={`"${product.name}" will be permanently deleted with its image. This cannot be undone.`}
                                                confirmLabel="Delete product"
                                                trigger={
                                                    <button
                                                        type="button"
                                                        className="text-xs tracking-[0.18em] text-[#8a4b3a] uppercase hover:underline"
                                                    >
                                                        Delete
                                                    </button>
                                                }
                                                onConfirm={() =>
                                                    router.delete(
                                                        `/admin/products/${product.slug}`,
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
                                    colSpan={7}
                                    className="px-4 py-6 text-center text-[#8a7f70]"
                                >
                                    No products match these filters.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Pagination paginator={products} />
        </>
    );
}
