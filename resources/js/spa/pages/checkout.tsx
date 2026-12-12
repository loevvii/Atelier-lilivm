import { useState, type FormEvent } from 'react';
import { CheckoutField } from '@/components/checkout/checkout-field';
import { Container } from '@/components/storefront/container';
import { EmptyState } from '@/components/storefront/empty-state';
import { PageLoading } from '@/spa/components/page-loading';
import { useAuth } from '@/spa/context/auth';
import { useCart } from '@/spa/context/cart';
import { Link, navigate } from '@/spa/router';
import { ApiError } from '@/spa/services/api';
import { checkoutRequest } from '@/spa/services/orders';
import type { CheckoutPayload } from '@/spa/types';
import { formatPrice } from '@/lib/format';
import { toast } from 'sonner';

type CheckoutErrors = Partial<Record<keyof CheckoutPayload | 'form', string>>;

function initialValues(
    name: string,
    contactNumber: string | null,
): CheckoutPayload {
    return {
        shipping_name: name,
        shipping_phone: contactNumber ?? '',
        shipping_address: '',
        shipping_city: '',
        shipping_province: '',
        shipping_postal_code: '',
        delivery_instructions: '',
    };
}

function validate(values: CheckoutPayload): CheckoutErrors {
    const errors: CheckoutErrors = {};

    if (values.shipping_name.trim() === '') {
        errors.shipping_name = 'Please enter the recipient name.';
    }

    if (values.shipping_phone.trim() === '') {
        errors.shipping_phone = 'Please enter a contact number.';
    }

    if (values.shipping_address.trim() === '') {
        errors.shipping_address = 'Please enter the shipping address.';
    }

    if (values.shipping_city.trim() === '') {
        errors.shipping_city = 'Please enter the city.';
    }

    if (values.shipping_province.trim() === '') {
        errors.shipping_province = 'Please enter the province.';
    }

    if (values.shipping_postal_code.trim() === '') {
        errors.shipping_postal_code = 'Please enter the postal code.';
    }

    return errors;
}

export default function CheckoutPage() {
    const { user } = useAuth();
    const { cart, isLoading, refresh } = useCart();
    const [values, setValues] = useState<CheckoutPayload>(() =>
        initialValues(user?.name ?? '', user?.contact_number ?? null),
    );
    const [errors, setErrors] = useState<CheckoutErrors>({});
    const [formError, setFormError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!user) {
        return <PageLoading message="Loading your account…" />;
    }

    if (isLoading && !cart) {
        return <PageLoading message="Loading checkout…" />;
    }

    if (!cart || cart.items.length === 0) {
        return (
            <Container className="py-12 lg:py-20">
                <div className="mx-auto max-w-3xl">
                    <EmptyState
                        title="Your cart is empty."
                        description="Add a piece to your cart before checking out."
                        action={{
                            label: 'Continue shopping',
                            onClick: () => navigate('/shop'),
                        }}
                    />
                </div>
            </Container>
        );
    }

    const updateField = (field: keyof CheckoutPayload, value: string) => {
        setValues((current) => ({ ...current, [field]: value }));
        setErrors((current) => {
            if (!current[field]) {
                return current;
            }

            const next = { ...current };
            delete next[field];

            return next;
        });
        setFormError(null);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors = validate(values);
        setErrors(nextErrors);
        setFormError(null);

        if (Object.keys(nextErrors).length > 0) {
            const firstField = Object.keys(nextErrors)[0];

            if (firstField) {
                document.getElementById(`checkout-${firstField}`)?.focus();
            }

            return;
        }

        setIsSubmitting(true);

        try {
            const order = await checkoutRequest({
                ...values,
                delivery_instructions:
                    values.delivery_instructions?.trim() || undefined,
            });

            await refresh().catch(() => undefined);
            toast.success('Order placed.');
            navigate(
                `/order-confirmation?order=${encodeURIComponent(order.order_number)}`,
            );
        } catch (submitError) {
            if (submitError instanceof ApiError && submitError.status === 422) {
                const next: CheckoutErrors = {};

                (
                    Object.keys(submitError.errors) as Array<
                        keyof CheckoutPayload
                    >
                ).forEach((field) => {
                    if (field in values) {
                        next[field] = submitError.errors[field][0];
                    }
                });

                setErrors(next);
            } else {
                setFormError(
                    submitError instanceof Error
                        ? submitError.message
                        : 'The order could not be placed.',
                );
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <section className="border-b border-atelier-border">
                <Container className="py-12 lg:py-16">
                    <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                        Checkout
                    </p>
                    <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                        <h1 className="text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                            Complete your order.
                        </h1>
                        <Link
                            to="/cart"
                            className="text-[11px] tracking-[0.16em] text-atelier-muted uppercase transition-colors hover:text-atelier-ink"
                        >
                            Back to cart
                        </Link>
                    </div>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-atelier-muted">
                        Delivery details are sent to the Laravel API. Payment is
                        simulated for this portfolio build.
                    </p>
                </Container>
            </section>

            <section>
                <Container className="py-10 lg:py-14">
                    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
                        <form
                            onSubmit={handleSubmit}
                            noValidate
                            aria-busy={isSubmitting}
                            className="space-y-8"
                        >
                            <div>
                                <h2 className="text-xl font-medium text-atelier-ink">
                                    Delivery details
                                </h2>
                                <p className="mt-2 text-sm leading-6 text-atelier-muted">
                                    Your account email is{' '}
                                    <span className="text-atelier-ink">
                                        {user.email}
                                    </span>
                                    . All delivery fields marked with an
                                    asterisk are required.
                                </p>

                                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                                    <CheckoutField
                                        id="checkout-shipping_name"
                                        label="Recipient name"
                                        value={values.shipping_name}
                                        onChange={(value) =>
                                            updateField('shipping_name', value)
                                        }
                                        error={errors.shipping_name}
                                        required
                                        autoComplete="name"
                                        maxLength={255}
                                    />
                                    <CheckoutField
                                        id="checkout-shipping_phone"
                                        label="Contact number"
                                        value={values.shipping_phone}
                                        onChange={(value) =>
                                            updateField('shipping_phone', value)
                                        }
                                        error={errors.shipping_phone}
                                        required
                                        type="tel"
                                        autoComplete="tel"
                                        maxLength={30}
                                    />
                                    <CheckoutField
                                        id="checkout-shipping_postal_code"
                                        label="Postal code"
                                        value={values.shipping_postal_code}
                                        onChange={(value) =>
                                            updateField(
                                                'shipping_postal_code',
                                                value,
                                            )
                                        }
                                        error={errors.shipping_postal_code}
                                        required
                                        autoComplete="postal-code"
                                        maxLength={20}
                                    />
                                    <CheckoutField
                                        id="checkout-shipping_city"
                                        label="City"
                                        value={values.shipping_city}
                                        onChange={(value) =>
                                            updateField('shipping_city', value)
                                        }
                                        error={errors.shipping_city}
                                        required
                                        autoComplete="address-level2"
                                        maxLength={100}
                                    />
                                    <CheckoutField
                                        id="checkout-shipping_province"
                                        label="Province"
                                        value={values.shipping_province}
                                        onChange={(value) =>
                                            updateField(
                                                'shipping_province',
                                                value,
                                            )
                                        }
                                        error={errors.shipping_province}
                                        required
                                        autoComplete="address-level1"
                                        maxLength={100}
                                    />
                                    <CheckoutField
                                        id="checkout-shipping_address"
                                        label="Shipping address"
                                        value={values.shipping_address}
                                        onChange={(value) =>
                                            updateField(
                                                'shipping_address',
                                                value,
                                            )
                                        }
                                        error={errors.shipping_address}
                                        required
                                        multiline
                                        rows={2}
                                        autoComplete="street-address"
                                        maxLength={1000}
                                        className="sm:col-span-2"
                                    />
                                    <CheckoutField
                                        id="checkout-delivery_instructions"
                                        label="Additional delivery instructions (optional)"
                                        value={
                                            values.delivery_instructions ?? ''
                                        }
                                        onChange={(value) =>
                                            updateField(
                                                'delivery_instructions',
                                                value,
                                            )
                                        }
                                        error={errors.delivery_instructions}
                                        multiline
                                        rows={3}
                                        maxLength={500}
                                        className="sm:col-span-2"
                                    />
                                </div>
                            </div>

                            {formError ? (
                                <div
                                    role="alert"
                                    className="border border-[#b06a54] bg-[#f7ece7] px-4 py-3 text-sm leading-6 text-[#8a4b3a]"
                                >
                                    {formError}
                                </div>
                            ) : null}

                            <div className="space-y-3 border-t border-atelier-border pt-6">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full rounded-[2px] border border-atelier-ink bg-atelier-ink px-6 py-3 text-sm text-atelier-bg transition-colors hover:bg-atelier-bg hover:text-atelier-ink disabled:cursor-not-allowed disabled:border-atelier-border disabled:bg-atelier-surface disabled:text-atelier-muted"
                                >
                                    {isSubmitting
                                        ? 'Placing order…'
                                        : 'Place simulated order'}
                                </button>
                                <p className="text-center text-xs leading-5 text-atelier-muted">
                                    This is a demonstration checkout. No payment
                                    will be processed.
                                </p>
                            </div>
                        </form>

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

                            <div className="mt-6 space-y-4">
                                {cart.items.map((item) => (
                                    <div key={item.id} className="flex gap-3">
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm leading-5 font-medium text-atelier-ink">
                                                {item.product.name}
                                            </p>
                                            {item.variant ? (
                                                <p className="mt-0.5 text-xs text-atelier-muted">
                                                    {item.variant.name}
                                                </p>
                                            ) : null}
                                            <p className="mt-1 text-xs text-atelier-muted">
                                                Qty {item.quantity} ×{' '}
                                                {formatPrice(item.unit_price)}
                                            </p>
                                        </div>
                                        <p className="shrink-0 text-sm text-atelier-ink">
                                            {formatPrice(item.subtotal)}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <dl className="mt-6 space-y-3 border-t border-atelier-border pt-4 text-sm">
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
                        </aside>
                    </div>
                </Container>
            </section>
        </>
    );
}
