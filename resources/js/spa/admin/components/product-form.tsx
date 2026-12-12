import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from '@/spa/router';
import {
    adminInputClass,
    adminLabelClass,
} from '@/spa/admin/components/admin-ui';
import type { AdminProductValues, AdminVariantValues } from '@/spa/admin/types';
import { assetUrl } from '@/spa/services/api';
import type { ApiCategory, ApiProduct } from '@/spa/types';

type Props = {
    categories: ApiCategory[];
    product?: ApiProduct;
    submitLabel: string;
    isSubmitting: boolean;
    serverErrors: Record<string, string[]>;
    onSubmit: (values: AdminProductValues) => Promise<void>;
};

function initialValues(product?: ApiProduct): AdminProductValues {
    return {
        name: product?.name ?? '',
        category_id: product ? String(product.category_id) : '',
        product_type: product?.product_type ?? 'art_print',
        price: product?.price ?? '',
        stock: product ? String(product.stock) : '',
        description: product?.description ?? '',
        slug: product?.slug ?? '',
        is_active: product?.is_active ?? true,
        is_featured: product?.is_featured ?? false,
        variants:
            product?.variants?.map((variant) => ({
                id: variant.id,
                name: variant.name,
                price: variant.price,
                stock: String(variant.stock),
                is_active: variant.is_active,
                sort_order: String(variant.sort_order),
            })) ?? [],
        image: null,
    };
}

export function ProductForm({
    categories,
    product,
    submitLabel,
    isSubmitting,
    serverErrors,
    onSubmit,
}: Props) {
    const [values, setValues] = useState<AdminProductValues>(() =>
        initialValues(product),
    );
    const [clientErrors, setClientErrors] = useState<Record<string, string>>(
        {},
    );
    const [imagePreview, setImagePreview] = useState<string | null>(
        assetUrl(product?.image_url ?? null),
    );

    useEffect(() => {
        return () => {
            if (imagePreview?.startsWith('blob:')) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    const errorFor = (key: string): string | undefined =>
        clientErrors[key] ?? serverErrors[key]?.[0];

    const variantError = (
        index: number,
        field: keyof AdminVariantValues,
    ): string | undefined =>
        clientErrors[`variants.${index}.${field}`] ??
        serverErrors[`variants.${index}.${field}`]?.[0];

    const updateVariant = (
        index: number,
        patch: Partial<AdminVariantValues>,
    ) => {
        setValues((current) => ({
            ...current,
            variants: current.variants.map((variant, variantIndex) =>
                variantIndex === index ? { ...variant, ...patch } : variant,
            ),
        }));
    };

    const addVariant = () => {
        setValues((current) => ({
            ...current,
            variants: [
                ...current.variants,
                {
                    name: '',
                    price: '',
                    stock: '0',
                    is_active: true,
                    sort_order: String(current.variants.length),
                },
            ],
        }));
    };

    const removeVariant = (index: number) => {
        setValues((current) => ({
            ...current,
            variants: current.variants.filter(
                (_, variantIndex) => variantIndex !== index,
            ),
        }));
    };

    const handleImage = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0] ?? null;

        setClientErrors((current) => {
            const next = { ...current };
            delete next.image;

            return next;
        });

        if (!file) {
            setValues((current) => ({ ...current, image: null }));
            setImagePreview(assetUrl(product?.image_url ?? null));

            return;
        }

        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            setClientErrors((current) => ({
                ...current,
                image: 'Use a JPG, PNG, or WebP image.',
            }));

            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setClientErrors((current) => ({
                ...current,
                image: 'The image must be 5 MB or smaller.',
            }));

            return;
        }

        setValues((current) => ({ ...current, image: file }));
        setImagePreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors: Record<string, string> = {};
        const price = Number(values.price);
        const stock = Number(values.stock);

        if (values.name.trim() === '') {
            nextErrors.name = 'Give the product a name.';
        }

        if (values.category_id === '') {
            nextErrors.category_id = 'Choose a collection.';
        }

        if (values.price === '' || Number.isNaN(price) || price < 0) {
            nextErrors.price = 'Enter a price of zero or more.';
        }

        if (
            values.stock === '' ||
            Number.isNaN(stock) ||
            !Number.isInteger(stock) ||
            stock < 0
        ) {
            nextErrors.stock = 'Enter a whole stock quantity of zero or more.';
        }

        values.variants.forEach((variant, index) => {
            const variantPrice = Number(variant.price);
            const variantStock = Number(variant.stock);

            if (variant.name.trim() === '') {
                nextErrors[`variants.${index}.name`] =
                    'Give the variant a name.';
            }

            if (
                variant.price === '' ||
                Number.isNaN(variantPrice) ||
                variantPrice < 0
            ) {
                nextErrors[`variants.${index}.price`] =
                    'Enter a valid variant price.';
            }

            if (
                variant.stock === '' ||
                Number.isNaN(variantStock) ||
                !Number.isInteger(variantStock) ||
                variantStock < 0
            ) {
                nextErrors[`variants.${index}.stock`] =
                    'Enter a valid variant stock.';
            }
        });

        setClientErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            return;
        }

        await onSubmit(values);
    };

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]"
        >
            <section className="border border-atelier-border bg-atelier-surface p-5 sm:p-6">
                <div className="grid gap-5 md:grid-cols-2">
                    <label className="text-sm">
                        <span className={adminLabelClass}>Name</span>
                        <input
                            type="text"
                            value={values.name}
                            onChange={(event) =>
                                setValues((current) => ({
                                    ...current,
                                    name: event.target.value,
                                }))
                            }
                            className={`mt-1 ${adminInputClass}`}
                        />
                        {errorFor('name') ? (
                            <p className="mt-1 text-xs text-[#8a4b3a]">
                                {errorFor('name')}
                            </p>
                        ) : null}
                    </label>

                    <label className="text-sm">
                        <span className={adminLabelClass}>Collection</span>
                        <select
                            value={values.category_id}
                            onChange={(event) =>
                                setValues((current) => ({
                                    ...current,
                                    category_id: event.target.value,
                                }))
                            }
                            className={`mt-1 ${adminInputClass}`}
                        >
                            <option value="">Select a collection</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        {errorFor('category_id') ? (
                            <p className="mt-1 text-xs text-[#8a4b3a]">
                                {errorFor('category_id')}
                            </p>
                        ) : null}
                    </label>

                    <label className="text-sm">
                        <span className={adminLabelClass}>Product type</span>
                        <select
                            value={values.product_type}
                            onChange={(event) =>
                                setValues((current) => ({
                                    ...current,
                                    product_type: event.target.value,
                                }))
                            }
                            className={`mt-1 ${adminInputClass}`}
                        >
                            <option value="art_print">Art print</option>
                            <option value="sticker">Sticker</option>
                            <option value="pin">Enamel pin</option>
                        </select>
                        {errorFor('product_type') ? (
                            <p className="mt-1 text-xs text-[#8a4b3a]">
                                {errorFor('product_type')}
                            </p>
                        ) : null}
                    </label>

                    <label className="text-sm">
                        <span className={adminLabelClass}>Slug</span>
                        <input
                            type="text"
                            value={values.slug}
                            onChange={(event) =>
                                setValues((current) => ({
                                    ...current,
                                    slug: event.target.value,
                                }))
                            }
                            placeholder="Generated from the name if blank"
                            className={`mt-1 ${adminInputClass}`}
                        />
                        {errorFor('slug') ? (
                            <p className="mt-1 text-xs text-[#8a4b3a]">
                                {errorFor('slug')}
                            </p>
                        ) : null}
                    </label>

                    <label className="text-sm">
                        <span className={adminLabelClass}>Price</span>
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={values.price}
                            onChange={(event) =>
                                setValues((current) => ({
                                    ...current,
                                    price: event.target.value,
                                }))
                            }
                            placeholder="0.00"
                            className={`mt-1 ${adminInputClass}`}
                        />
                        {errorFor('price') ? (
                            <p className="mt-1 text-xs text-[#8a4b3a]">
                                {errorFor('price')}
                            </p>
                        ) : null}
                    </label>

                    <label className="text-sm">
                        <span className={adminLabelClass}>Base stock</span>
                        <input
                            type="number"
                            min="0"
                            step="1"
                            value={values.stock}
                            onChange={(event) =>
                                setValues((current) => ({
                                    ...current,
                                    stock: event.target.value,
                                }))
                            }
                            placeholder="0"
                            className={`mt-1 ${adminInputClass}`}
                        />
                        {errorFor('stock') ? (
                            <p className="mt-1 text-xs text-[#8a4b3a]">
                                {errorFor('stock')}
                            </p>
                        ) : null}
                    </label>

                    <label className="text-sm md:col-span-2">
                        <span className={adminLabelClass}>Description</span>
                        <textarea
                            rows={5}
                            value={values.description}
                            onChange={(event) =>
                                setValues((current) => ({
                                    ...current,
                                    description: event.target.value,
                                }))
                            }
                            placeholder="Materials, dimensions, and care details"
                            className={`mt-1 ${adminInputClass}`}
                        />
                        {errorFor('description') ? (
                            <p className="mt-1 text-xs text-[#8a4b3a]">
                                {errorFor('description')}
                            </p>
                        ) : null}
                    </label>

                    <label className="flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={values.is_active}
                            onChange={(event) =>
                                setValues((current) => ({
                                    ...current,
                                    is_active: event.target.checked,
                                }))
                            }
                            className="h-4 w-4"
                        />
                        <span>Active and visible in the storefront</span>
                    </label>

                    <label className="flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={values.is_featured}
                            onChange={(event) =>
                                setValues((current) => ({
                                    ...current,
                                    is_featured: event.target.checked,
                                }))
                            }
                            className="h-4 w-4"
                        />
                        <span>Feature on the storefront</span>
                    </label>
                </div>
            </section>

            <aside className="border border-atelier-border bg-atelier-surface p-5 sm:p-6">
                <p className="text-sm font-medium">Product image</p>
                <p className="mt-1 text-xs leading-5 text-atelier-muted">
                    JPG, PNG, or WebP. Maximum 5 MB.
                </p>

                <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImage}
                    className="mt-4 block w-full text-sm text-atelier-muted file:mr-3 file:rounded-[2px] file:border-0 file:bg-atelier-ink file:px-4 file:py-2 file:text-sm file:text-atelier-bg"
                />
                {errorFor('image') ? (
                    <p className="mt-1 text-xs text-[#8a4b3a]">
                        {errorFor('image')}
                    </p>
                ) : null}

                <div className="mt-5 aspect-[4/3] overflow-hidden border border-atelier-border bg-atelier-bg">
                    {imagePreview ? (
                        <img
                            src={imagePreview}
                            alt="Product image preview"
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center px-6 text-center text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                            No image selected
                        </div>
                    )}
                </div>

                {product?.image_source === 'repository' ? (
                    <p className="mt-3 text-xs leading-5 text-atelier-muted">
                        Bundled with the SPA build. Uploading a new file
                        replaces it only in this database.
                    </p>
                ) : product?.image_source === 'upload' ? (
                    <p className="mt-3 text-xs leading-5 text-atelier-muted">
                        Uploaded at runtime. On hosts with an ephemeral
                        filesystem, this file may disappear after a redeploy.
                    </p>
                ) : null}

                {product?.image_url ? (
                    <p className="mt-1 text-xs leading-5 text-atelier-muted">
                        Leave the file input empty to keep the current image.
                    </p>
                ) : null}
            </aside>

            <section className="border border-atelier-border bg-atelier-surface p-5 sm:p-6 xl:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <p className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                            Options
                        </p>
                        <h2 className="mt-1 text-2xl font-medium tracking-[-0.03em]">
                            Variants
                        </h2>
                        <p className="mt-1 max-w-xl text-xs leading-5 text-atelier-muted">
                            Leave empty for a simple product. Existing variants
                            are deactivated rather than removed so order history
                            stays intact.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={addVariant}
                        className="rounded-[2px] border border-atelier-border px-4 py-2 text-sm text-atelier-muted hover:border-atelier-ink hover:text-atelier-ink"
                    >
                        Add variant
                    </button>
                </div>

                {values.variants.length === 0 ? (
                    <p className="mt-5 border border-dashed border-atelier-border px-4 py-6 text-center text-sm text-atelier-muted">
                        This product uses its base price and stock.
                    </p>
                ) : (
                    <div className="mt-5 space-y-4">
                        {values.variants.map((variant, index) => (
                            <div
                                key={
                                    variant.id
                                        ? `variant-${variant.id}`
                                        : `new-variant-${index}`
                                }
                                className="grid gap-3 border border-atelier-border bg-atelier-bg p-4 md:grid-cols-[1.4fr_0.8fr_0.8fr_0.6fr_auto_auto] md:items-end"
                            >
                                <label className="text-sm">
                                    <span className={adminLabelClass}>
                                        Name
                                    </span>
                                    <input
                                        type="text"
                                        value={variant.name}
                                        onChange={(event) =>
                                            updateVariant(index, {
                                                name: event.target.value,
                                            })
                                        }
                                        placeholder="A4 or Holographic"
                                        className={`mt-1 ${adminInputClass}`}
                                    />
                                    {variantError(index, 'name') ? (
                                        <p className="mt-1 text-xs text-[#8a4b3a]">
                                            {variantError(index, 'name')}
                                        </p>
                                    ) : null}
                                </label>

                                <label className="text-sm">
                                    <span className={adminLabelClass}>
                                        Price
                                    </span>
                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={variant.price}
                                        onChange={(event) =>
                                            updateVariant(index, {
                                                price: event.target.value,
                                            })
                                        }
                                        className={`mt-1 ${adminInputClass}`}
                                    />
                                    {variantError(index, 'price') ? (
                                        <p className="mt-1 text-xs text-[#8a4b3a]">
                                            {variantError(index, 'price')}
                                        </p>
                                    ) : null}
                                </label>

                                <label className="text-sm">
                                    <span className={adminLabelClass}>
                                        Stock
                                    </span>
                                    <input
                                        type="number"
                                        min="0"
                                        step="1"
                                        value={variant.stock}
                                        onChange={(event) =>
                                            updateVariant(index, {
                                                stock: event.target.value,
                                            })
                                        }
                                        className={`mt-1 ${adminInputClass}`}
                                    />
                                    {variantError(index, 'stock') ? (
                                        <p className="mt-1 text-xs text-[#8a4b3a]">
                                            {variantError(index, 'stock')}
                                        </p>
                                    ) : null}
                                </label>

                                <label className="text-sm">
                                    <span className={adminLabelClass}>
                                        Order
                                    </span>
                                    <input
                                        type="number"
                                        min="0"
                                        step="1"
                                        value={variant.sort_order}
                                        onChange={(event) =>
                                            updateVariant(index, {
                                                sort_order: event.target.value,
                                            })
                                        }
                                        className={`mt-1 ${adminInputClass}`}
                                    />
                                </label>

                                <label className="flex items-center gap-2 pb-2 text-xs text-atelier-muted">
                                    <input
                                        type="checkbox"
                                        checked={variant.is_active}
                                        onChange={(event) =>
                                            updateVariant(index, {
                                                is_active: event.target.checked,
                                            })
                                        }
                                        className="h-4 w-4"
                                    />
                                    Active
                                </label>

                                {variant.id ? (
                                    <span className="pb-2 text-[10px] tracking-[0.12em] text-atelier-muted uppercase">
                                        Existing
                                    </span>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => removeVariant(index)}
                                        className="pb-2 text-[10px] tracking-[0.14em] text-[#8a4b3a] uppercase"
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {errorFor('variants') ? (
                    <p className="mt-3 text-xs text-[#8a4b3a]">
                        {errorFor('variants')}
                    </p>
                ) : null}
            </section>

            <div className="flex flex-wrap items-center gap-3 xl:col-span-2">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-[2px] border border-atelier-ink bg-atelier-ink px-6 py-2.5 text-sm text-atelier-bg transition-colors hover:bg-atelier-bg hover:text-atelier-ink disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isSubmitting ? 'Saving…' : submitLabel}
                </button>
                <Link
                    to="/admin/products"
                    className="rounded-[2px] border border-atelier-border px-6 py-2.5 text-sm text-atelier-muted"
                >
                    Cancel
                </Link>
            </div>
        </form>
    );
}
