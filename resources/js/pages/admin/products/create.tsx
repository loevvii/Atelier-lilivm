import { Head, Link } from '@inertiajs/react';
import { ProductForm } from '@/components/admin/product-form';
import type { Category } from '@/types';

type Props = {
    categories: Category[];
};

export default function CreateProduct({ categories }: Props) {
    return (
        <>
            <Head title="Create product" />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-xs tracking-[0.28em] text-[#a08f79] uppercase">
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

            <ProductForm
                categories={categories}
                action="/admin/products"
                submitLabel="Create product"
            />
        </>
    );
}
