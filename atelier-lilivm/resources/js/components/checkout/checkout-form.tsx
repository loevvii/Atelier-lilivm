import { useState, type FormEvent } from 'react';
import { CheckoutField } from '@/components/checkout/checkout-field';
import { hasUnavailableCartItems } from '@/lib/cart';
import {
    validateCheckoutCustomer,
    type CheckoutErrors,
} from '@/lib/checkout-validation';
import { placeMockOrder } from '@/lib/mock-orders';
import type {
    CartItem,
    CheckoutCustomer,
    Customer,
    MockOrder,
} from '@/types';

type CheckoutFormProps = {
    items: CartItem[];
    onPlaced: (order: MockOrder) => void;
    customer: Customer | null;
};

function createInitialValues(customer: Customer | null): CheckoutCustomer {
    return {
        fullName: customer?.name ?? '',
        email: customer?.email ?? '',
        contactNumber: customer?.contactNumber ?? '',
        shippingAddress: '',
        city: '',
        province: '',
        postalCode: '',
        deliveryInstructions: '',
    };
}

export function CheckoutForm({
    items,
    onPlaced,
    customer,
}: CheckoutFormProps) {
    const [values, setValues] = useState<CheckoutCustomer>(() =>
        createInitialValues(customer),
    );
    const [errors, setErrors] = useState<CheckoutErrors>({});
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const updateField = (field: keyof CheckoutCustomer, value: string) => {
        setValues((current) => ({ ...current, [field]: value }));
        setErrors((current) => {
            if (!current[field]) {
                return current;
            }

            const next = { ...current };
            delete next[field];

            return next;
        });
        setSubmitError(null);
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors = validateCheckoutCustomer(values);
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            const firstField = Object.keys(nextErrors)[0];

            if (firstField) {
                document
                    .getElementById(`checkout-${firstField}`)
                    ?.focus();
            }

            return;
        }

        if (items.length === 0) {
            setSubmitError(
                'Your cart is empty. Add a piece before checking out.',
            );

            return;
        }

        if (hasUnavailableCartItems(items)) {
            setSubmitError(
                'Some items are no longer available. Return to your cart to update them.',
            );

            return;
        }

        setSubmitError(null);
        setIsSubmitting(true);

        window.setTimeout(() => {
            const result = placeMockOrder(
                items,
                values,
                customer?.id ?? null,
            );

            if ('error' in result) {
                setSubmitError(result.error);
                setIsSubmitting(false);

                return;
            }

            onPlaced(result.order);
        }, 350);
    };

    return (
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
                    Fields marked with an asterisk are required. This
                    information stays on this device for the demonstration.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <CheckoutField
                        id="checkout-fullName"
                        label="Full name"
                        value={values.fullName}
                        onChange={(value) => updateField('fullName', value)}
                        error={errors.fullName}
                        required
                        autoComplete="name"
                        maxLength={100}
                    />
                    <CheckoutField
                        id="checkout-email"
                        label="Email address"
                        value={values.email}
                        onChange={(value) => updateField('email', value)}
                        error={errors.email}
                        required
                        type="email"
                        autoComplete="email"
                        maxLength={150}
                    />
                    <CheckoutField
                        id="checkout-contactNumber"
                        label="Contact number"
                        value={values.contactNumber}
                        onChange={(value) =>
                            updateField('contactNumber', value)
                        }
                        error={errors.contactNumber}
                        required
                        type="tel"
                        autoComplete="tel"
                        maxLength={20}
                    />
                    <CheckoutField
                        id="checkout-postalCode"
                        label="Postal code"
                        value={values.postalCode}
                        onChange={(value) =>
                            updateField('postalCode', value)
                        }
                        error={errors.postalCode}
                        required
                        autoComplete="postal-code"
                        maxLength={12}
                    />
                    <CheckoutField
                        id="checkout-shippingAddress"
                        label="Shipping address"
                        value={values.shippingAddress}
                        onChange={(value) =>
                            updateField('shippingAddress', value)
                        }
                        error={errors.shippingAddress}
                        required
                        multiline
                        rows={2}
                        autoComplete="street-address"
                        maxLength={255}
                        className="sm:col-span-2"
                    />
                    <CheckoutField
                        id="checkout-city"
                        label="City"
                        value={values.city}
                        onChange={(value) => updateField('city', value)}
                        error={errors.city}
                        required
                        autoComplete="address-level2"
                        maxLength={100}
                    />
                    <CheckoutField
                        id="checkout-province"
                        label="Province"
                        value={values.province}
                        onChange={(value) =>
                            updateField('province', value)
                        }
                        error={errors.province}
                        required
                        autoComplete="address-level1"
                        maxLength={100}
                    />
                    <CheckoutField
                        id="checkout-deliveryInstructions"
                        label="Additional delivery instructions (optional)"
                        value={values.deliveryInstructions}
                        onChange={(value) =>
                            updateField('deliveryInstructions', value)
                        }
                        error={errors.deliveryInstructions}
                        multiline
                        rows={3}
                        maxLength={500}
                        className="sm:col-span-2"
                    />
                </div>
            </div>

            {submitError ? (
                <div
                    role="alert"
                    className="border border-[#b06a54] bg-[#f7ece7] px-4 py-3 text-sm leading-6 text-[#8a4b3a]"
                >
                    {submitError}
                </div>
            ) : null}

            <div className="space-y-3 border-t border-atelier-border pt-6">
                <button
                    type="submit"
                    disabled={isSubmitting || hasUnavailableCartItems(items)}
                    className="w-full rounded-[2px] border border-atelier-ink bg-atelier-ink px-6 py-3 text-sm text-atelier-bg transition-colors hover:bg-atelier-bg hover:text-atelier-ink disabled:cursor-not-allowed disabled:border-atelier-border disabled:bg-atelier-surface disabled:text-atelier-muted"
                >
                    {isSubmitting
                        ? 'Placing simulated order…'
                        : 'Place simulated order'}
                </button>
                <p className="text-center text-xs leading-5 text-atelier-muted">
                    This is a demonstration checkout. No payment will be
                    processed.
                </p>
            </div>
        </form>
    );
}
