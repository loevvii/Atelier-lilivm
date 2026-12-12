import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { AccountLoading } from '@/components/account/account-loading';
import { CheckoutField } from '@/components/checkout/checkout-field';
import { Container } from '@/components/storefront/container';
import { useGuestOnly } from '@/hooks/use-guest-only';
import { useMockAuth } from '@/hooks/use-mock-auth';
import { getRedirectFromUrl, loginUrlFor } from '@/lib/auth-redirect';
import {
    validateRegistrationForm,
    type RegistrationErrors,
    type RegistrationFormValues,
} from '@/lib/auth-validation';

export default function Register() {
    const page = usePage();
    const redirectPath = getRedirectFromUrl(page.url);
    const { customer, register } = useMockAuth();
    const { isLoading } = useGuestOnly();
    const [values, setValues] = useState<RegistrationFormValues>({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState<RegistrationErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const updateField = (
        field: keyof RegistrationFormValues,
        value: string,
    ) => {
        setValues((current) => ({ ...current, [field]: value }));
        setErrors((current) => {
            if (!current[field] && !current.form) {
                return current;
            }

            const next = { ...current };
            delete next[field];
            delete next.form;

            return next;
        });
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors = validateRegistrationForm(values);
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            const firstField = Object.keys(nextErrors)[0];

            if (firstField) {
                document
                    .getElementById(`auth-${firstField}`)
                    ?.focus();
            }

            return;
        }

        setIsSubmitting(true);

        const result = await register({
            name: values.name,
            email: values.email,
            password: values.password,
        });

        if ('error' in result) {
            if (result.field === 'name') {
                setErrors({ name: result.error });
            } else if (result.field === 'email') {
                setErrors({ email: result.error });
            } else if (result.field === 'password') {
                setErrors({ password: result.error });
            } else {
                setErrors({ form: result.error });
            }

            setIsSubmitting(false);

            return;
        }

        router.visit(redirectPath, { replace: true });
    };

    if (isLoading) {
        return (
            <>
                <Head title="Create account" />
                <AccountLoading
                    message={
                        customer
                            ? 'Redirecting to your account…'
                            : 'Loading account…'
                    }
                />
            </>
        );
    }

    return (
        <>
            <Head title="Create account" />

            <Container className="py-12 lg:py-20">
                <div className="mx-auto max-w-lg">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                        Account
                    </p>
                    <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                        Create an account.
                    </h1>
                    <p className="mt-4 text-sm leading-7 text-atelier-muted">
                        Keep your order history and account details in one
                        place.
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        aria-busy={isSubmitting}
                        className="mt-8 border border-atelier-border bg-atelier-surface p-6 sm:p-8"
                    >
                        <div className="space-y-5">
                            <CheckoutField
                                id="auth-name"
                                label="Full name"
                                value={values.name}
                                onChange={(value) =>
                                    updateField('name', value)
                                }
                                error={errors.name}
                                required
                                autoComplete="name"
                                maxLength={100}
                            />
                            <CheckoutField
                                id="auth-email"
                                label="Email address"
                                value={values.email}
                                onChange={(value) =>
                                    updateField('email', value)
                                }
                                error={errors.email}
                                required
                                type="email"
                                autoComplete="email"
                                maxLength={150}
                            />
                            <CheckoutField
                                id="auth-password"
                                label="Password"
                                value={values.password}
                                onChange={(value) =>
                                    updateField('password', value)
                                }
                                error={errors.password}
                                hint="At least 8 characters."
                                required
                                type="password"
                                autoComplete="new-password"
                                maxLength={100}
                            />
                            <CheckoutField
                                id="auth-confirmPassword"
                                label="Confirm password"
                                value={values.confirmPassword}
                                onChange={(value) =>
                                    updateField('confirmPassword', value)
                                }
                                error={errors.confirmPassword}
                                required
                                type="password"
                                autoComplete="new-password"
                                maxLength={100}
                            />
                        </div>

                        {errors.form ? (
                            <div
                                role="alert"
                                className="mt-5 border border-[#b06a54] bg-[#f7ece7] px-4 py-3 text-sm leading-6 text-[#8a4b3a]"
                            >
                                {errors.form}
                            </div>
                        ) : null}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="mt-6 w-full rounded-[2px] border border-atelier-ink bg-atelier-ink px-6 py-3 text-sm text-atelier-bg transition-colors hover:bg-atelier-bg hover:text-atelier-ink disabled:cursor-not-allowed disabled:border-atelier-border disabled:bg-atelier-surface disabled:text-atelier-muted"
                        >
                            {isSubmitting
                                ? 'Creating account…'
                                : 'Create account'}
                        </button>

                        <p className="mt-6 text-sm text-atelier-muted">
                            Already have an account?{' '}
                            <Link
                                href={loginUrlFor(redirectPath)}
                                className="text-atelier-ink underline underline-offset-4"
                            >
                                Sign in
                            </Link>
                        </p>
                    </form>

                    <p className="mt-6 border border-atelier-border bg-atelier-surface px-4 py-3 text-xs leading-5 text-atelier-muted">
                        Demo authentication only. Accounts are stored in this
                        browser. Use a test password, never a real one.
                    </p>
                </div>
            </Container>
        </>
    );
}
