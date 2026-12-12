import { Head, router } from '@inertiajs/react';
import { CartItemRow } from '@/components/cart/cart-item';
import { CartSummary } from '@/components/cart/cart-summary';
import { Container } from '@/components/storefront/container';
import { EmptyState } from '@/components/storefront/empty-state';
import { useTemporaryCart } from '@/hooks/use-temporary-cart';
import {
    calculateCartSubtotal,
    hasUnavailableCartItems,
} from '@/lib/cart';

export default function Cart() {
    const { items, itemCount, hasLoaded, updateQuantity, removeItem } =
        useTemporaryCart();
    const subtotal = calculateCartSubtotal(items);
    const hasUnavailableItems = hasUnavailableCartItems(items);

    return (
        <>
            <Head title="Cart" />

            <section className="border-b border-atelier-border">
                <Container className="py-12 lg:py-16">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                        Cart
                    </p>
                    <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                        <h1 className="text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                            Your cart.
                        </h1>
                        {hasLoaded && items.length > 0 ? (
                            <p className="text-sm text-atelier-muted">
                                {itemCount}{' '}
                                {itemCount === 1 ? 'item' : 'items'}
                            </p>
                        ) : null}
                    </div>
                </Container>
            </section>

            <section>
                <Container className="py-10 lg:py-14">
                    {!hasLoaded ? (
                        <div className="border border-atelier-border bg-atelier-surface px-6 py-16 text-center text-sm text-atelier-muted">
                            Loading your cart…
                        </div>
                    ) : items.length === 0 ? (
                        <EmptyState
                            title="Your cart is empty."
                            description="Browse the shop to find a print, sticker, or pin to take home."
                            action={{
                                label: 'Continue shopping',
                                onClick: () => router.visit('/shop'),
                            }}
                        />
                    ) : (
                        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.65fr)]">
                            <div>
                                {hasUnavailableItems ? (
                                    <div className="mb-6 border border-[#b06a54] bg-[#f7ece7] px-4 py-3 text-sm leading-6 text-[#8a4b3a]">
                                        Some items are no longer available.
                                        Remove them or reduce quantities
                                        before checkout.
                                    </div>
                                ) : null}

                                <div className="divide-y divide-atelier-border border-y border-atelier-border">
                                    {items.map((item) => (
                                        <CartItemRow
                                            key={item.key}
                                            item={item}
                                            onQuantityChange={(quantity) =>
                                                updateQuantity(
                                                    item.key,
                                                    quantity,
                                                )
                                            }
                                            onRemove={() =>
                                                removeItem(item.key)
                                            }
                                        />
                                    ))}
                                </div>
                            </div>

                            <CartSummary
                                items={items}
                                subtotal={subtotal}
                                hasUnavailableItems={hasUnavailableItems}
                            />
                        </div>
                    )}
                </Container>
            </section>
        </>
    );
}
