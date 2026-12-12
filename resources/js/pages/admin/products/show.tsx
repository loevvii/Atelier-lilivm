import { Head, Link, router } from '@inertiajs/react';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { formatDate, formatLabel, formatPrice } from '@/lib/format';
import type { Product } from '@/types';

type Props = {
    product: Product;
};

export default function ShowProduct({ product }: Props) {
    return (
        <>
            <Head title={`${product.name} — Admin`} />

            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-xs tracking-[0.28em] text-[#a08f79] uppercase">
                        Product preview
                    </p>
                    <h1 className="mt-2 font-serif text-4xl">{product.name}</h1>
                    <p className="mt-2 text-sm text-[#6f6558]">
                        {product.slug}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <Link
                        href="/admin/products"
                        className="rounded-full border border-[#d9cfc0] px-5 py-2.5 text-sm text-[#6f6558]"
                    >
                        Back to products
                    </Link>
                    <Link
                        href={`/admin/products/${product.slug}/edit`}
                        className="rounded-full bg-[#2f2a24] px-5 py-2.5 text-sm text-[#f6f1e8]"
                    >
                        Edit product
                    </Link>
                    {product.is_active ? (
                        <Link
                            href={`/shop/${product.slug}`}
                            className="rounded-full border border-[#d9cfc0] px-5 py-2.5 text-sm text-[#6f6558]"
                        >
                            View in storefront
                        </Link>
                    ) : null}
                    <ConfirmDialog
                        title="Delete product?"
                        description={`"${product.name}" will be permanently deleted with its image. This cannot be undone.`}
                        confirmLabel="Delete product"
                        trigger={
                            <button
                                type="button"
                                className="rounded-full border border-[#d9cfc0] px-5 py-2.5 text-sm text-[#8a4b3a]"
                            >
                                Delete
                            </button>
                        }
                        onConfirm={() =>
                            router.delete(`/admin/products/${product.slug}`)
                        }
                    />
                </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
                <div className="overflow-hidden rounded-2xl border border-[#d9cfc0] bg-[#efe6d8]">
                    {product.image_url ? (
                        <img
                            src={product.image_url}
                            alt={product.name}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex aspect-[4/5] items-center justify-center px-6 text-center text-xs tracking-[0.18em] text-[#a08f79] uppercase">
                            No image
                        </div>
                    )}
                </div>

                <div className="rounded-2xl border border-[#d9cfc0] bg-[#fffdf8] p-6">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <p className="text-[10px] tracking-[0.18em] text-[#a08f79] uppercase">
                                Collection
                            </p>
                            <p className="mt-1 font-medium">
                                {product.category?.name ?? '—'}
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] tracking-[0.18em] text-[#a08f79] uppercase">
                                Type
                            </p>
                            <p className="mt-1 font-medium">
                                {formatLabel(product.product_type)}
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] tracking-[0.18em] text-[#a08f79] uppercase">
                                Price
                            </p>
                            <p className="mt-1 font-medium">
                                {formatPrice(product.price)}
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] tracking-[0.18em] text-[#a08f79] uppercase">
                                Stock
                            </p>
                            <p className="mt-1 font-medium">{product.stock}</p>
                        </div>
                        <div>
                            <p className="text-[10px] tracking-[0.18em] text-[#a08f79] uppercase">
                                Status
                            </p>
                            <span
                                className={
                                    product.is_active
                                        ? 'mt-1 inline-block rounded-full bg-[#e5ead9] px-2.5 py-1 text-xs text-[#52633a]'
                                        : 'mt-1 inline-block rounded-full bg-[#f1dcd5] px-2.5 py-1 text-xs text-[#8a4b3a]'
                                }
                            >
                                {product.is_active ? 'Active' : 'Inactive'}
                            </span>
                        </div>
                        <div>
                            <p className="text-[10px] tracking-[0.18em] text-[#a08f79] uppercase">
                                Updated
                            </p>
                            <p className="mt-1 font-medium">
                                {formatDate(product.updated_at)}
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 border-t border-[#eee5d8] pt-5">
                        <p className="text-[10px] tracking-[0.18em] text-[#a08f79] uppercase">
                            Description
                        </p>
                        <p className="mt-2 text-sm leading-7 whitespace-pre-line text-[#6f6558]">
                            {product.description ?? 'No description provided.'}
                        </p>
                    </div>

                    <div className="mt-6 border-t border-[#eee5d8] pt-5 text-xs text-[#8a7f70]">
                        <p>Created {formatDate(product.created_at)}</p>
                    </div>
                </div>
            </div>
        </>
    );
}
