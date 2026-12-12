import { useEffect, useState, type FormEvent } from 'react';
import { CheckoutField } from '@/components/checkout/checkout-field';
import { Container } from '@/components/storefront/container';
import { PageLoading } from '@/spa/components/page-loading';
import { useAuth } from '@/spa/context/auth';
import { Link, getSafeRedirect, navigate, useHashLocation } from '@/spa/router';
import { ApiError } from '@/spa/services/api';

type RegisterErrors = Partial<
    Record<'name' | 'email' | 'password' | 'password_confirmation' | 'form', string>
>;

export default function RegisterPage() {
    const { user, isLoading, register } = useAuth();
    const location = useHashLocation();
    const redirect = getSafeRedirect(location.query.get('redirect'));
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [errors, setErrors] = useState<RegisterErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (!isLoading && user) {
            navigate(redirect, true);
        }
    }, [user, isLoading, redirect]);

    if (isLoading || user) {
        return (
            <PageLoading
                message={
                    user ? 'Redirecting to your account…' : 'Loading account…'
                }
            />
        );
    }

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors: RegisterErrors = {};

        if (name.trim().length < 2) {
            nextErrors.name = 'Please enter your full name.';
        }

        if (email.trim() === '') {
            nextErrors.email = 'Please enter your email address.';
        }

        if (password.length < 8) {
            nextErrors.password = 'Password must be at least 8 characters.';
        }

        if (passwordConfirmation !== password) {
            nextErrors.password_confirmation = 'Passwords do not match.';
        }

        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            document
                .getElementById(
                    `auth-${Object.keys(nextErrors)[0] ?? 'name'}`,
                )
                ?.focus();

            return;
        }

        setIsSubmitting(true);

        try {
            await register({
                name,
                email,
                password,
                password_confirmation: passwordConfirmation,
            });
            navigate(redirect, true);
        } catch (registerError) {
            if (
                registerError instanceof ApiError &&
                registerError.status === 422
            ) {
                const next: RegisterErrors = {};

                (
                    Object.keys(registerError.errors) as Array<
                        keyof RegisterErrors
                    >
                ).forEach((field) => {
                    const message = registerError.errors[field]?.[0];

                    if (message && field !== 'form') {
                        next[field] = message;
                    }
                });

                setErrors(
                    Object.keys(next).length > 0
                        ? next
                        : { form: 'Registration failed. Please try again.' },
                );
            } else {
                setErrors({
                    form:
                        registerError instanceof Error
                            ? registerError.message
                            : 'Registration failed. Please try again.',
                });
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Container className="py-12 lg:py-20">
            <div className="mx-auto max-w-lg">
                <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                    Account
                </p>
                <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                    Create an account.
                </h1>
                <p className="mt-4 text-sm leading-7 text-atelier-muted">
                    Keep your cart, order history, and account details together.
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
                            value={name}
                            onChange={setName}
                            error={errors.name}
                            required
                            autoComplete="name"
                            maxLength={100}
                        />
                        <CheckoutField
                            id="auth-email"
                            label="Email address"
                            value={email}
                            onChange={setEmail}
                            error={errors.email}
                            required
                            type="email"
                            autoComplete="email"
                            maxLength={150}
                        />
                        <CheckoutField
                            id="auth-password"
                            label="Password"
                            value={password}
                            onChange={setPassword}
                            error={errors.password}
                            hint="At least 8 characters."
                            required
                            type="password"
                            autoComplete="new-password"
                            maxLength={100}
                        />
                        <CheckoutField
                            id="auth-password_confirmation"
                            label="Confirm password"
                            value={passwordConfirmation}
                            onChange={setPasswordConfirmation}
                            error={errors.password_confirmation}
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
                            to={`/account/login?redirect=${encodeURIComponent(redirect)}`}
                            className="text-atelier-ink underline underline-offset-4"
                        >
                            Sign in
                        </Link>
                    </p>
                </form>

                <p className="mt-6 border border-atelier-border bg-atelier-surface px-4 py-3 text-xs leading-5 text-atelier-muted">
                    Customer accounts are handled by the Laravel API with
                    Sanctum bearer tokens. Use a test password in this demo
                    environment.
                </p>
            </div>
        </Container>
    );
}
