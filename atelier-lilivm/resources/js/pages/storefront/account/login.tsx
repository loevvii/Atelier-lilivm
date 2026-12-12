import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { AccountLoading } from '@/components/account/account-loading';
import { CheckoutField } from '@/components/checkout/checkout-field';
import { Container } from '@/components/storefront/container';
import { useGuestOnly } from '@/hooks/use-guest-only';
import { useMockAuth } from '@/hooks/use-mock-auth';
import {
    getRedirectFromUrl,
    registerUrlFor,
} from '@/lib/auth-redirect';
import {
    validateLoginForm,
    type LoginErrors,
} from '@/lib/auth-validation';
import type { LoginValues } from '@/types';

export default function Login() {
    const page = usePage();
    const redirectPath = getRedirectFromUrl(page.url);
    const { customer, login } = useMockAuth();
    const { isLoading } = useGuestOnly();
    const [values, setValues] = useState<LoginValues>({
        email: '',
        password: '',
    });
    const [errors, setErrors] = useState<LoginErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const updateField = (field: keyof LoginValues, value: string) => {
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

        const nextErrors = validateLoginForm(values);
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            const firstField = Object.keys(nextErrors)[0];

            if (firstField === 'email' || firstField === 'password') {
                document
                    .getElementById(`auth-${firstField}`)
                    ?.focus();
            }

            return;
        }

        setIsSubmitting(true);

        const result = await login(values.email, values.password);

        if ('error' in result) {
            setErrors({ form: result.error });
            setIsSubmitting(false);

            return;
        }

        router.visit(redirectPath, { replace: true });
    };

    if (isLoading) {
        return (
            <>
                <Head title="Sign in" />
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
            <Head title="Sign in" />

            <Container className="py-12 lg:py-20">
                <div className="mx-auto max-w-lg">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                        Account
                    </p>
                    <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                        Sign in.
                    </h1>
                    <p className="mt-4 text-sm leading-7 text-atelier-muted">
                        Access your account, order history, and details.
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        aria-busy={isSubmitting}
                        className="mt-8 border border-atelier-border bg-atelier-surface p-6 sm:p-8"
                    >
                        <div className="space-y-5">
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
                                required
                                type="password"
                                autoComplete="current-password"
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
                            {isSubmitting ? 'Signing in…' : 'Sign in'}
                        </button>

                        <p className="mt-6 text-sm text-atelier-muted">
                            New here?{' '}
                            <Link
                                href={registerUrlFor(redirectPath)}
                                className="text-atelier-ink underline underline-offset-4"
                            >
                                Create an account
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
