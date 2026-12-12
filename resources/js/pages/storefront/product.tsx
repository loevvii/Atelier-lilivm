import { Head, Link } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { Reveal } from '@/components/reveal';
import { AddToCartButton } from '@/components/storefront/add-to-cart-button';
import { Container } from '@/components/storefront/container';
import { ProductGallery } from '@/components/storefront/product-gallery';
import { ProductGrid } from '@/components/storefront/product-grid';
import { QuantitySelector } from '@/components/storefront/quantity-selector';
import { SectionHeader } from '@/components/storefront/section-header';
import { VariantSelector } from '@/components/storefront/variant-selector';
import { useTemporaryCart } from '@/hooks/use-temporary-cart';
import { formatLabel, formatPrice } from '@/lib/format';
import { toCatalogProduct } from '@/lib/product-catalog';
import type { Product } from '@/types';

type Props = {
    product: Product;
    relatedProducts: Product[];
};

export default function ProductDetails({ product, relatedProducts }: Props) {
    const catalogProduct = useMemo(() => toCatalogProduct(product), [product]);
    const { addItem } = useTemporaryCart();
    const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
        catalogProduct.defaultVariantId,
    );
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        setSelectedVariantId(catalogProduct.defaultVariantId);
    }, [catalogProduct.defaultVariantId]);

    const selectedVariant =
        catalogProduct.variants.find(
            (variant) => variant.id === selectedVariantId,
        ) ?? null;
    const effectiveStock = selectedVariant?.stock ?? catalogProduct.stock;
    const unitPrice = selectedVariant?.price ?? catalogProduct.numericPrice;
    const isOutOfStock = effectiveStock < 1;

    useEffect(() => {
        setQuantity((current) =>
            Math.min(Math.max(current, 1), Math.max(effectiveStock, 1)),
        );
    }, [effectiveStock]);

    const galleryImages = catalogProduct.image_url
        ? [catalogProduct.image_url]
        : [];
    const relatedCatalogProducts = relatedProducts.filter(
        (related) => related.id !== product.id,
    );

    const handleAddToCart = () => {
        if (isOutOfStock) {
            return;
        }

        addItem({
            key: `${catalogProduct.id}:${selectedVariant?.id ?? 'default'}`,
            productId: catalogProduct.id,
            productSlug: catalogProduct.slug,
            productName: catalogProduct.name,
            variantId: selectedVariant?.id ?? null,
            variantLabel: selectedVariant?.label ?? null,
            unitPrice,
            quantity,
            availableStock: effectiveStock,
            imageUrl: catalogProduct.image_url,
        });

        toast.success(
            `${catalogProduct.name}${
                selectedVariant ? ` — ${selectedVariant.label}` : ''
            } added to cart.`,
        );
    };

    return (
        <>
            <Head title={product.name}>
                <meta
                    name="description"
                    content={
                        product.description ??
                        `View ${product.name} at Atelier Lilivm.`
                    }
                />
            </Head>

            <Container className="py-8 lg:py-12">
                <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.16em] text-atelier-muted uppercase">
                    <Link href="/shop" className="hover:text-atelier-ink">
                        Shop
                    </Link>
                    {product.category ? (
                        <>
                            <span>/</span>
                            <Link
                                href={`/collections/${product.category.slug}`}
                                className="hover:text-atelier-ink"
                            >
                                {product.category.name}
                            </Link>
                        </>
                    ) : null}
                    <span>/</span>
                    <span className="text-atelier-ink">{product.name}</span>
                </div>

                <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
                    <Reveal>
                        <ProductGallery
                            images={galleryImages}
                            alt={product.name}
                        />
                    </Reveal>

                    <Reveal delay={100} className="lg:pt-6">
                        <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                            {product.category?.name ??
                                formatLabel(product.product_type)}
                        </p>
                        <h1 className="mt-3 text-4xl font-medium tracking-[-0.03em] text-atelier-ink sm:text-5xl">
                            {product.name}
                        </h1>
                        <p className="mt-4 text-2xl text-atelier-ink">
                            {formatPrice(unitPrice)}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                            <span
                                className={
                                    isOutOfStock
                                        ? 'rounded-[2px] border border-atelier-border px-3 py-1 text-atelier-muted'
                                        : 'rounded-[2px] border border-atelier-ink px-3 py-1 text-atelier-ink'
                                }
                            >
                                {isOutOfStock
                                    ? 'Out of stock'
                                    : `${effectiveStock} available`}
                            </span>
                            <span className="text-atelier-muted">
                                {formatLabel(product.product_type)}
                            </span>
                        </div>

                        <p className="mt-6 text-sm leading-7 text-atelier-muted">
                            {product.description ??
                                'Product description coming soon.'}
                        </p>

                        <div className="mt-8 space-y-6 border-t border-atelier-border pt-6">
                            <VariantSelector
                                variants={catalogProduct.variants}
                                selectedId={selectedVariantId}
                                onSelect={setSelectedVariantId}
                            />

                            <QuantitySelector
                                value={quantity}
                                max={effectiveStock}
                                onChange={setQuantity}
                                disabled={isOutOfStock}
                            />

                            <AddToCartButton
                                disabled={isOutOfStock}
                                onAdd={handleAddToCart}
                                label={
                                    isOutOfStock
                                        ? 'Out of stock'
                                        : 'Add to cart'
                                }
                            />

                            <p className="text-xs leading-5 text-atelier-muted">
                                This is a temporary cart stored on this device.
                                The Laravel cart API will replace it in a later
                                phase.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </Container>

            {relatedCatalogProducts.length > 0 ? (
                <section className="border-t border-atelier-border">
                    <Container className="py-12 lg:py-16">
                        <Reveal>
                            <SectionHeader
                                eyebrow="More from this collection"
                                title="You may also like"
                            />
                        </Reveal>
                        <ProductGrid
                            products={relatedCatalogProducts}
                            compact
                            className="mt-8 lg:grid-cols-4"
                        />
                    </Container>
                </section>
            ) : null}
        </>
    );
}
