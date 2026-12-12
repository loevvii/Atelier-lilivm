import { useEffect, useState, type FormEvent } from 'react';
import { CheckoutField } from '@/components/checkout/checkout-field';
import { Container } from '@/components/storefront/container';
import { PageLoading } from '@/spa/components/page-loading';
import { useAuth } from '@/spa/context/auth';
import { Link, getSafeRedirect, navigate, useHashLocation } from '@/spa/router';
import { ApiError } from '@/spa/services/api';

type LoginErrors = Partial<Record<'email' | 'password' | 'form', string>>;

export default function LoginPage() {
    const { user, isLoading, login } = useAuth();
    const location = useHashLocation();
    const fallback = user?.role === 'admin' ? '/admin' : '/account';
    const redirect = getSafeRedirect(location.query.get('redirect'), fallback);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<LoginErrors>({});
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
                    user?.role === 'admin'
                        ? 'Opening the admin dashboard…'
                        : 'Redirecting to your account…'
                }
            />
        );
    }

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors: LoginErrors = {};

        if (email.trim() === '') {
            nextErrors.email = 'Please enter your email address.';
        }

        if (password === '') {
            nextErrors.password = 'Please enter your password.';
        }

        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            document
                .getElementById(
                    `auth-${Object.keys(nextErrors)[0] ?? 'email'}`,
                )
                ?.focus();

            return;
        }

        setIsSubmitting(true);

        try {
            const loggedInUser = await login(email, password);
            const requestedRedirect = location.query.get('redirect');
            const destination = requestedRedirect
                ? getSafeRedirect(
                      requestedRedirect,
                      loggedInUser.role === 'admin' ? '/admin' : '/account',
                  )
                : loggedInUser.role === 'admin'
                  ? '/admin'
                  : '/account';

            navigate(destination, true);
        } catch (loginError) {
            if (loginError instanceof ApiError && loginError.status === 422) {
                const emailError = loginError.errors.email?.[0];

                setErrors(
                    emailError
                        ? { email: emailError }
                        : { form: 'Email or password is incorrect.' },
                );
            } else {
                setErrors({
                    form:
                        loginError instanceof Error
                            ? loginError.message
                            : 'Sign in failed. Please try again.',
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
                    Sign in.
                </h1>
                <p className="mt-4 text-sm leading-7 text-atelier-muted">
                    Access your cart, order history, and account details.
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
                            to={`/account/register?redirect=${encodeURIComponent(redirect)}`}
                            className="text-atelier-ink underline underline-offset-4"
                        >
                            Create an account
                        </Link>
                    </p>
                </form>

                <p className="mt-6 border border-atelier-border bg-atelier-surface px-4 py-3 text-xs leading-5 text-atelier-muted">
                    Customer accounts are handled by the Laravel API with
                    Sanctum bearer tokens. Use a test account in this demo
                    environment.
                </p>
            </div>
        </Container>
    );
}
