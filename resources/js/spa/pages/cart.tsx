import { useState } from 'react';
import { Container } from '@/components/storefront/container';
import { EmptyState } from '@/components/storefront/empty-state';
import { QuantitySelector } from '@/components/storefront/quantity-selector';
import { PageLoading } from '@/spa/components/page-loading';
import { Link, navigate } from '@/spa/router';
import { useCart } from '@/spa/context/cart';
import { assetUrl } from '@/spa/services/api';
import { formatPrice } from '@/lib/format';
import { toast } from 'sonner';

export default function CartPage() {
    const { cart, isLoading, error, updateQuantity, removeItem } = useCart();
    const [busyId, setBusyId] = useState<number | null>(null);

    const handleQuantity = async (itemId: number, quantity: number) => {
        setBusyId(itemId);

        try {
            await updateQuantity(itemId, quantity);
        } catch (updateError) {
            toast.error(
                updateError instanceof Error
                    ? updateError.message
                    : 'The quantity could not be updated.',
            );
        } finally {
            setBusyId(null);
        }
    };

    const handleRemove = async (itemId: number) => {
        setBusyId(itemId);

        try {
            await removeItem(itemId);
            toast.success('Item removed from your cart.');
        } catch (removeError) {
            toast.error(
                removeError instanceof Error
                    ? removeError.message
                    : 'The item could not be removed.',
            );
        } finally {
            setBusyId(null);
        }
    };

    if (isLoading && !cart) {
        return <PageLoading message="Loading your cart…" />;
    }

    if (!cart || cart.items.length === 0) {
        return (
            <Container className="py-12 lg:py-20">
                <div className="mx-auto max-w-3xl">
                    <EmptyState
                        title="Your cart is empty."
                        description="Browse the shop to find a print, sticker, or pin to take home."
                        action={{
                            label: 'Continue shopping',
                            onClick: () => navigate('/shop'),
                        }}
                    />
                </div>
            </Container>
        );
    }

    return (
        <>
            <section className="border-b border-atelier-border">
                <Container className="py-12 lg:py-16">
                    <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                        Cart
                    </p>
                    <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                        Your cart.
                    </h1>
                    <p className="mt-2 text-sm text-atelier-muted">
                        {cart.item_count}{' '}
                        {cart.item_count === 1 ? 'item' : 'items'}
                    </p>
                </Container>
            </section>

            <section>
                <Container className="py-10 lg:py-14">
                    {error ? (
                        <div className="mb-6 border border-[#b06a54] bg-[#f7ece7] px-4 py-3 text-sm text-[#8a4b3a]">
                            {error}
                        </div>
                    ) : null}

                    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.65fr)]">
                        <div className="divide-y divide-atelier-border border-y border-atelier-border">
                            {cart.items.map((item) => {
                                const image = assetUrl(item.product.image_url);
                                const max =
                                    item.variant?.stock ?? item.product.stock;

                                return (
                                    <div
                                        key={item.id}
                                        className="flex flex-col gap-5 py-6 sm:flex-row"
                                    >
                                        <div className="h-32 w-24 shrink-0 overflow-hidden border border-atelier-border bg-atelier-surface">
                                            {image ? (
                                                <img
                                                    src={image}
                                                    alt={item.product.name}
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center p-2 text-center text-[9px] tracking-[0.14em] text-atelier-muted uppercase">
                                                    Image soon
                                                </div>
                                            )}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-start justify-between gap-3">
                                                <div className="min-w-0">
                                                    <Link
                                                        to={`/shop/${item.product.slug}`}
                                                        className="text-sm font-medium text-atelier-ink hover:underline"
                                                    >
                                                        {item.product.name}
                                                    </Link>
                                                    {item.variant ? (
                                                        <p className="mt-1 text-sm text-atelier-muted">
                                                            {item.variant.name}
                                                        </p>
                                                    ) : null}
                                                    <p className="mt-2 text-sm text-atelier-muted">
                                                        {formatPrice(
                                                            item.unit_price,
                                                        )}{' '}
                                                        each
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                                                        Subtotal
                                                    </p>
                                                    <p className="mt-1 text-sm text-atelier-ink">
                                                        {formatPrice(
                                                            item.subtotal,
                                                        )}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                                                <QuantitySelector
                                                    value={item.quantity}
                                                    max={max}
                                                    onChange={(quantity) =>
                                                        handleQuantity(
                                                            item.id,
                                                            quantity,
                                                        )
                                                    }
                                                    disabled={
                                                        busyId === item.id
                                                    }
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleRemove(item.id)
                                                    }
                                                    disabled={
                                                        busyId === item.id
                                                    }
                                                    className="pb-2 text-[10px] tracking-[0.16em] text-atelier-muted uppercase transition-colors hover:text-atelier-ink disabled:opacity-40"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <aside className="h-fit border border-atelier-border bg-atelier-surface p-6 lg:sticky lg:top-24">
                            <div className="flex items-baseline justify-between gap-4">
                                <h2 className="text-xl font-medium text-atelier-ink">
                                    Order summary
                                </h2>
                                <p className="text-xs text-atelier-muted">
                                    {cart.item_count}{' '}
                                    {cart.item_count === 1 ? 'item' : 'items'}
                                </p>
                            </div>

                            <dl className="mt-6 space-y-3 text-sm">
                                <div className="flex items-start justify-between gap-4">
                                    <dt className="text-atelier-muted">
                                        Subtotal
                                    </dt>
                                    <dd className="text-atelier-ink">
                                        {formatPrice(cart.total)}
                                    </dd>
                                </div>
                                <div className="flex items-start justify-between gap-4">
                                    <dt className="text-atelier-muted">
                                        Shipping
                                    </dt>
                                    <dd className="max-w-40 text-right text-xs leading-5 text-atelier-muted">
                                        Arranged separately
                                    </dd>
                                </div>
                                <div className="flex items-start justify-between gap-4 border-t border-atelier-border pt-3">
                                    <dt className="font-medium text-atelier-ink">
                                        Total
                                    </dt>
                                    <dd className="font-medium text-atelier-ink">
                                        {formatPrice(cart.total)}
                                    </dd>
                                </div>
                            </dl>

                            <p className="mt-3 text-xs leading-5 text-atelier-muted">
                                Shipping is not included. Delivery will be
                                arranged separately after your order is placed.
                            </p>

                            <div className="mt-6 space-y-3">
                                <Link
                                    to="/checkout"
                                    className="block w-full rounded-[2px] border border-atelier-ink bg-atelier-ink px-5 py-3 text-center text-sm text-atelier-bg transition-colors hover:bg-atelier-bg hover:text-atelier-ink"
                                >
                                    Proceed to checkout
                                </Link>
                                <Link
                                    to="/shop"
                                    className="block w-full rounded-[2px] border border-atelier-border px-5 py-3 text-center text-sm text-atelier-muted transition-colors hover:border-atelier-ink hover:text-atelier-ink"
                                >
                                    Continue shopping
                                </Link>
                            </div>
                        </aside>
                    </div>
                </Container>
            </section>
        </>
    );
}
