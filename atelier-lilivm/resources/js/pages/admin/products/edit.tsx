import { Head, Link } from '@inertiajs/react';
import { ProductForm } from '@/components/admin/product-form';
import type { Category, Product } from '@/types';

type Props = {
    product: Product;
    categories: Category[];
};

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

            <ProductForm
                categories={categories}
                product={product}
                action={`/admin/products/${product.slug}`}
                method="patch"
                submitLabel="Save changes"
            />
        </>
    );
}
