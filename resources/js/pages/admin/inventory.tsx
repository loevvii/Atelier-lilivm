import { Head, Link } from '@inertiajs/react';
import { formatPrice } from '@/lib/format';
import type { Product } from '@/types';

type Props = {
    products: Product[];
};

export default function Inventory({ products }: Props) {
    return (
        <>
            <Head title="Inventory" />

            <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[#a08f79]">
                    Operations
                </p>
                <h1 className="mt-2 font-serif text-4xl">Low stock</h1>
                <p className="mt-2 text-sm text-[#6f6558]">
                    Active products with five or fewer units remaining.
                </p>
            </div>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-[#d9cfc0] bg-[#fffdf8]">
                <table className="w-full text-left text-sm">
                    <thead className="bg-[#efe6d8] text-[10px] uppercase tracking-[0.18em] text-[#7a6a55]">
                        <tr>
                            <th className="px-4 py-3">Product</th>
                            <th className="px-4 py-3">Collection</th>
                            <th className="px-4 py-3 text-right">Price</th>
                            <th className="px-4 py-3 text-right">Stock</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3" />
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eee5d8]">
                        {products.length > 0 ? (
                            products.map((product) => (
                                <tr key={product.id}>
                                    <td className="px-4 py-3 font-medium">
                                        {product.name}
                                    </td>
                                    <td className="px-4 py-3 text-[#6f6558]">
                                        {product.category?.name ?? '—'}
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
                                                product.stock === 0
                                                    ? 'rounded-full bg-[#f1dcd5] px-2.5 py-1 text-xs text-[#8a4b3a]'
                                                    : 'rounded-full bg-[#efe6d8] px-2.5 py-1 text-xs text-[#7a6a55]'
                                            }
                                        >
                                            {product.stock === 0
                                                ? 'Out of stock'
                                                : 'Low stock'}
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
                                    colSpan={6}
                                    className="px-4 py-6 text-center text-[#8a7f70]"
                                >
                                    No low-stock products right now.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
}
