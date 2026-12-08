import { Head, Link } from '@inertiajs/react';
import { Pagination } from '@/components/storefront/pagination';
import { formatLabel, formatPrice } from '@/lib/format';
import type { Paginated, Product } from '@/types';

type Props = {
    products: Paginated<Product>;
};

export default function ProductsIndex({ products }: Props) {
    return (
        <>
            <Head title="Products" />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-[#a08f79]">
                        Catalog
                    </p>
                    <h1 className="mt-2 font-serif text-4xl">Products</h1>
                </div>
                <Link
                    href="/admin/products/create"
                    className="rounded-full bg-[#2f2a24] px-5 py-2.5 text-sm text-[#f6f1e8]"
                >
                    Create product
                </Link>
            </div>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-[#d9cfc0] bg-[#fffdf8]">
                <table className="w-full text-left text-sm">
                    <thead className="bg-[#efe6d8] text-[10px] uppercase tracking-[0.18em] text-[#7a6a55]">
                        <tr>
                            <th className="px-4 py-3">Product</th>
                            <th className="px-4 py-3">Collection</th>
                            <th className="px-4 py-3">Type</th>
                            <th className="px-4 py-3 text-right">Price</th>
                            <th className="px-4 py-3 text-right">Stock</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3" />
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eee5d8]">
                        {products.data.length > 0 ? (
                            products.data.map((product) => (
                                <tr key={product.id}>
                                    <td className="px-4 py-3 font-medium">
                                        {product.name}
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
                                    <td className="px-4 py-3 text-right">
                                        <Link
                                            href={`/admin/products/${product.slug}/edit`}
                                            className="text-xs uppercase tracking-[0.18em] text-[#a08f79] hover:text-[#2f2a24]"
                                        >
                                            Edit
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={7}
                                    className="px-4 py-6 text-center text-[#8a7f70]"
                                >
                                    No products yet.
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
