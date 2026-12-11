import { useEffect, useState } from 'react';
import { AddToCartButton } from '@/components/storefront/add-to-cart-button';
import { Container } from '@/components/storefront/container';
import { EmptyState } from '@/components/storefront/empty-state';
import { ProductGallery } from '@/components/storefront/product-gallery';
import { QuantitySelector } from '@/components/storefront/quantity-selector';
import { VariantSelector } from '@/components/storefront/variant-selector';
import { Reveal } from '@/components/reveal';
import { PageLoading } from '@/spa/components/page-loading';
import { ProductGrid } from '@/spa/components/product-grid';
import { SectionHeading } from '@/spa/components/section-heading';
import { useAuth } from '@/spa/context/auth';
import { useCart } from '@/spa/context/cart';
import { Link, navigate } from '@/spa/router';
import { ApiError, assetUrl } from '@/spa/services/api';
import { getProduct, getProducts } from '@/spa/services/products';
import type { ApiProduct } from '@/spa/types';
import { formatLabel, formatPrice } from '@/lib/format';
import { toast } from 'sonner';
import type { ProductVariant as SharedVariant } from '@/types';

type Props = {
    slug: string;
};

function variantsFor(product: ApiProduct | null): SharedVariant[] {
    return (product?.variants ?? []).map((variant) => ({
        id: String(variant.id),
        label: variant.name,
        price: Number(variant.price),
        stock: variant.stock,
    }));
}

export default function ProductPage({ slug }: Props) {
    const { user } = useAuth();
    const { addItem } = useCart();
    const [product, setProduct] = useState<ApiProduct | null>(null);
    const [related, setRelated] = useState<ApiProduct[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [notFound, setNotFound] = useState(false);
    const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
        null,
    );
    const [quantity, setQuantity] = useState(1);
    const [isAdding, setIsAdding] = useState(false);

    useEffect(() => {
        let active = true;
        setIsLoading(true);
        setNotFound(false);

        getProduct(slug)
            .then(async (loadedProduct) => {
                if (!active) {
                    return;
                }

                setProduct(loadedProduct);
                setError(null);

                if (loadedProduct.category?.slug) {
                    try {
                        const relatedPage = await getProducts({
                            category: loadedProduct.category.slug,
                            per_page: 4,
                        });

                        if (active) {
                            setRelated(
                                relatedPage.data.filter(
                                    (candidate) =>
                                        candidate.id !== loadedProduct.id,
                                ),
                            );
                        }
                    } catch {
                        if (active) {
                            setRelated([]);
                        }
                    }
                }
            })
            .catch((loadError: unknown) => {
                if (!active) {
                    return;
                }

                if (loadError instanceof ApiError && loadError.status === 404) {
                    setNotFound(true);
                    setProduct(null);
                } else {
                    setError(
                        loadError instanceof Error
                            ? loadError.message
                            : 'The piece could not be loaded.',
                    );
                }
            })
            .finally(() => {
                if (active) {
                    setIsLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, [slug]);

    const variants = variantsFor(product);

    useEffect(() => {
        const firstAvailable =
            variants.find((variant) => variant.stock > 0) ??
            variants[0] ??
            null;

        setSelectedVariantId(firstAvailable?.id ?? null);
        setQuantity(1);
    }, [product]);

    if (isLoading) {
        return <PageLoading message="Loading the piece…" />;
    }

    if (notFound || (!product && !error)) {
        return (
            <Container className="py-16">
                <EmptyState
                    title="We couldn't find that piece."
                    description="It may have been moved, sold, or is no longer available."
                    action={{
                        label: 'Browse the shop',
                        onClick: () => navigate('/shop'),
                    }}
                />
            </Container>
        );
    }

    if (error || !product) {
        return (
            <Container className="py-16">
                <div className="border border-[#b06a54] bg-[#f7ece7] px-4 py-4 text-sm text-[#8a4b3a]">
                    {error ?? 'The piece could not be loaded.'}
                </div>
            </Container>
        );
    }

    const selectedVariant =
        variants.find((variant) => variant.id === selectedVariantId) ?? null;
    const stock = selectedVariant?.stock ?? product.stock;
    const unitPrice = selectedVariant?.price ?? Number(product.price);
    const outOfStock = stock < 1;
    const image = assetUrl(product.image_url);
    const galleryImages = image ? [image] : [];

    const handleAdd = async () => {
        if (!user) {
            navigate(
                `/account/login?redirect=${encodeURIComponent(`/shop/${product.slug}`)}`,
            );

            return;
        }

        if (outOfStock) {
            return;
        }

        setIsAdding(true);

        try {
            await addItem(
                product.id,
                selectedVariant ? Number(selectedVariant.id) : null,
                quantity,
            );
            toast.success(
                `${product.name}${
                    selectedVariant ? ` — ${selectedVariant.label}` : ''
                } added to cart.`,
            );
        } catch (addError) {
            toast.error(
                addError instanceof Error
                    ? addError.message
                    : 'The item could not be added to your cart.',
            );
        } finally {
            setIsAdding(false);
        }
    };

    return (
        <>
            <Container className="py-8 lg:py-12">
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-atelier-muted">
                    <Link to="/shop" className="hover:text-atelier-ink">
                        Shop
                    </Link>
                    {product.category ? (
                        <>
                            <span>/</span>
                            <Link
                                to={`/collections/${product.category.slug}`}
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
                        <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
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
                                    outOfStock
                                        ? 'rounded-[2px] border border-atelier-border px-3 py-1 text-atelier-muted'
                                        : 'rounded-[2px] border border-atelier-ink px-3 py-1 text-atelier-ink'
                                }
                            >
                                {outOfStock
                                    ? 'Out of stock'
                                    : `${stock} available`}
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
                                variants={variants}
                                selectedId={selectedVariantId}
                                onSelect={setSelectedVariantId}
                            />
                            <QuantitySelector
                                value={quantity}
                                max={stock}
                                onChange={setQuantity}
                                disabled={outOfStock || isAdding}
                            />
                            <AddToCartButton
                                disabled={outOfStock || isAdding}
                                onAdd={handleAdd}
                                label={
                                    outOfStock
                                        ? 'Out of stock'
                                        : isAdding
                                          ? 'Adding…'
                                          : 'Add to cart'
                                }
                            />
                            <p className="text-xs leading-5 text-atelier-muted">
                                {user
                                    ? 'Your cart is stored in your Laravel account.'
                                    : 'Sign in to add this piece to your cart.'}
                            </p>
                        </div>
                    </Reveal>
                </div>
            </Container>

            {related.length > 0 ? (
                <section className="border-t border-atelier-border">
                    <Container className="py-12 lg:py-16">
                        <Reveal>
                            <SectionHeading
                                eyebrow="More from this collection"
                                title="You may also like"
                            />
                        </Reveal>
                        <ProductGrid
                            products={related}
                            compact
                            className="mt-8 lg:grid-cols-4"
                        />
                    </Container>
                </section>
            ) : null}
        </>
    );
}
