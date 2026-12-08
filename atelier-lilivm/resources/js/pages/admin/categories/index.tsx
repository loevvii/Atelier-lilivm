import { Head, Link } from '@inertiajs/react';
import type { Category } from '@/types';

type Props = {
    categories: Category[];
};

export default function CategoriesIndex({ categories }: Props) {
    return (
        <>
            <Head title="Collections" />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-[#a08f79]">
                        Catalog
                    </p>
                    <h1 className="mt-2 font-serif text-4xl">Collections</h1>
                </div>
                <Link
                    href="/admin/products"
                    className="rounded-full border border-[#d9cfc0] px-5 py-2.5 text-sm text-[#6f6558]"
                >
                    Manage products
                </Link>
            </div>

            <div className="mt-6 rounded-2xl border border-[#d9cfc0] bg-[#efe6d8] p-4 text-sm text-[#6f6558]">
                Local placeholder list. Collection create, update, and delete are
                available through{' '}
                <code className="rounded bg-white px-1.5 py-0.5">
                    /api/admin/categories
                </code>{' '}
                with a Sanctum admin token.
            </div>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-[#d9cfc0] bg-[#fffdf8]">
                <table className="w-full text-left text-sm">
                    <thead className="bg-[#efe6d8] text-[10px] uppercase tracking-[0.18em] text-[#7a6a55]">
                        <tr>
                            <th className="px-4 py-3">Collection</th>
                            <th className="px-4 py-3">Slug</th>
                            <th className="px-4 py-3 text-right">Products</th>
                            <th className="px-4 py-3" />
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
                                    <td className="px-4 py-3 text-right">
                                        <Link
                                            href={`/collections/${category.slug}`}
                                            className="text-xs uppercase tracking-[0.18em] text-[#a08f79] hover:text-[#2f2a24]"
                                        >
                                            View
                                        </Link>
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
