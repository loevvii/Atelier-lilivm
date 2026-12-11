import { Head, Link, router } from '@inertiajs/react';
import { CheckoutForm } from '@/components/checkout/checkout-form';
import { CheckoutOrderSummary } from '@/components/checkout/order-summary';
import { Container } from '@/components/storefront/container';
import { EmptyState } from '@/components/storefront/empty-state';
import { useTemporaryCart } from '@/hooks/use-temporary-cart';
import { useMockAuth } from '@/hooks/use-mock-auth';
import { hasUnavailableCartItems } from '@/lib/cart';
import type { MockOrder } from '@/types';

export default function Checkout() {
    const { items, hasLoaded, clearCart } = useTemporaryCart();
    const { customer, isLoading: isAuthLoading } = useMockAuth();
    const hasUnavailableItems = hasUnavailableCartItems(items);

    const handlePlaced = (order: MockOrder) => {
        clearCart();
        router.visit(
            `/order-confirmation?order=${encodeURIComponent(order.orderNumber)}`,
        );
    };

    return (
        <>
            <Head title="Checkout" />

            <section className="border-b border-atelier-border">
                <Container className="py-12 lg:py-16">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                        Checkout
                    </p>
                    <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                        <h1 className="text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                            Complete your order.
                        </h1>
                        <Link
                            href="/cart"
                            className="text-[11px] uppercase tracking-[0.16em] text-atelier-muted transition-colors hover:text-atelier-ink"
                        >
                            Back to cart
                        </Link>
                    </div>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-atelier-muted">
                        Delivery details are collected here. Payment is
                        simulated for this portfolio build.
                    </p>
                </Container>
            </section>

            <section>
                <Container className="py-10 lg:py-14">
                    {!hasLoaded || isAuthLoading ? (
                        <div className="border border-atelier-border bg-atelier-surface px-6 py-16 text-center text-sm text-atelier-muted">
                            Loading checkout…
                        </div>
                    ) : items.length === 0 ? (
                        <EmptyState
                            title="Your cart is empty."
                            description="Add a piece to your cart before checking out."
                            action={{
                                label: 'Continue shopping',
                                onClick: () => router.visit('/shop'),
                            }}
                        />
                    ) : (
                        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
                            <div>
                                {hasUnavailableItems ? (
                                    <div className="border border-[#b06a54] bg-[#f7ece7] px-4 py-4 text-sm leading-6 text-[#8a4b3a]">
                                        Some items in your cart are no longer
                                        available.{' '}
                                        <Link
                                            href="/cart"
                                            className="underline underline-offset-2"
                                        >
                                            Return to your cart
                                        </Link>{' '}
                                        to update them before checking out.
                                    </div>
                                ) : (
                                    <CheckoutForm
                                        items={items}
                                        onPlaced={handlePlaced}
                                        customer={customer}
                                    />
                                )}
                            </div>

                            <CheckoutOrderSummary items={items} />
                        </div>
                    )}
                </Container>
            </section>
        </>
    );
}
