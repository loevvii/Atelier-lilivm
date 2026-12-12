import type {
    CustomerProfileValues,
    LoginValues,
    RegistrationValues,
} from '@/types';

export type LoginErrors = Partial<
    Record<'email' | 'password' | 'form', string>
>;

export type RegistrationFormValues = RegistrationValues & {
    confirmPassword: string;
};

export type RegistrationErrors = Partial<
    Record<
        'name' | 'email' | 'password' | 'confirmPassword' | 'form',
        string
    >
>;

export type ProfileErrors = Partial<
    Record<'name' | 'email' | 'contactNumber' | 'form', string>
>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const contactPattern = /^[+()\d\s-]{7,20}$/;

export function validateLoginForm(values: LoginValues): LoginErrors {
    const errors: LoginErrors = {};
    const email = values.email.trim();

    if (email === '') {
        errors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(email)) {
        errors.email = 'Please enter a valid email address.';
    }

    if (values.password === '') {
        errors.password = 'Please enter your password.';
    }

    return errors;
}

export function validateRegistrationForm(
    values: RegistrationFormValues,
): RegistrationErrors {
    const errors: RegistrationErrors = {};
    const name = values.name.trim();
    const email = values.email.trim();

    if (name === '') {
        errors.name = 'Please enter your full name.';
    } else if (name.length < 2 || name.length > 100) {
        errors.name = 'Full name must be between 2 and 100 characters.';
    }

    if (email === '') {
        errors.email = 'Please enter your email address.';
    } else if (email.length > 150 || !emailPattern.test(email)) {
        errors.email = 'Please enter a valid email address.';
    }

    if (values.password === '') {
        errors.password = 'Please create a password.';
    } else if (values.password.length < 8) {
        errors.password = 'Password must be at least 8 characters.';
    }

    if (values.confirmPassword === '') {
        errors.confirmPassword = 'Please confirm your password.';
    } else if (values.confirmPassword !== values.password) {
        errors.confirmPassword = 'Passwords do not match.';
    }

    return errors;
}

export function validateProfileForm(
    values: CustomerProfileValues,
): ProfileErrors {
    const errors: ProfileErrors = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const contactNumber = values.contactNumber.trim();

    if (name === '') {
        errors.name = 'Please enter your full name.';
    } else if (name.length < 2 || name.length > 100) {
        errors.name = 'Full name must be between 2 and 100 characters.';
    }

    if (email === '') {
        errors.email = 'Please enter your email address.';
    } else if (email.length > 150 || !emailPattern.test(email)) {
        errors.email = 'Please enter a valid email address.';
    }

    if (contactNumber !== '' && !contactPattern.test(contactNumber)) {
        errors.contactNumber =
            'Use 7–20 digits; spaces, +, - and parentheses are allowed.';
    }

    return errors;
}
