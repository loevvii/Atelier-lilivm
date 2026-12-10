import type { CheckoutCustomer } from '@/types';

export type CheckoutErrors = Partial<Record<keyof CheckoutCustomer, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const contactPattern = /^[+()\d\s-]{7,20}$/;
const postalPattern = /^[A-Za-z0-9\s-]{3,12}$/;

export function validateCheckoutCustomer(
    values: CheckoutCustomer,
): CheckoutErrors {
    const errors: CheckoutErrors = {};
    const fullName = values.fullName.trim();
    const email = values.email.trim();
    const contactNumber = values.contactNumber.trim();
    const shippingAddress = values.shippingAddress.trim();
    const city = values.city.trim();
    const province = values.province.trim();
    const postalCode = values.postalCode.trim();
    const deliveryInstructions = values.deliveryInstructions.trim();

    if (fullName === '') {
        errors.fullName = 'Please enter your full name.';
    } else if (fullName.length < 2 || fullName.length > 100) {
        errors.fullName = 'Full name must be between 2 and 100 characters.';
    }

    if (email === '') {
        errors.email = 'Please enter your email address.';
    } else if (email.length > 150 || !emailPattern.test(email)) {
        errors.email = 'Please enter a valid email address.';
    }

    if (contactNumber === '') {
        errors.contactNumber = 'Please enter a contact number.';
    } else if (!contactPattern.test(contactNumber)) {
        errors.contactNumber =
            'Use 7–20 digits; spaces, +, - and parentheses are allowed.';
    }

    if (shippingAddress === '') {
        errors.shippingAddress = 'Please enter your shipping address.';
    } else if (
        shippingAddress.length < 5 ||
        shippingAddress.length > 255
    ) {
        errors.shippingAddress =
            'Shipping address must be between 5 and 255 characters.';
    }

    if (city === '') {
        errors.city = 'Please enter your city.';
    } else if (city.length < 2 || city.length > 100) {
        errors.city = 'City must be between 2 and 100 characters.';
    }

    if (province === '') {
        errors.province = 'Please enter your province.';
    } else if (province.length < 2 || province.length > 100) {
        errors.province = 'Province must be between 2 and 100 characters.';
    }

    if (postalCode === '') {
        errors.postalCode = 'Please enter your postal code.';
    } else if (!postalPattern.test(postalCode)) {
        errors.postalCode =
            'Use 3–12 letters, numbers, spaces, or hyphens for the postal code.';
    }

    if (deliveryInstructions.length > 500) {
        errors.deliveryInstructions =
            'Delivery instructions must be 500 characters or fewer.';
    }

    return errors;
}
