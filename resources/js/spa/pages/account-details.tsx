import { useEffect, useState, type FormEvent } from 'react';
import { CheckoutField } from '@/components/checkout/checkout-field';
import { AccountLayout } from '@/spa/components/account-layout';
import { PageLoading } from '@/spa/components/page-loading';
import { useAuth } from '@/spa/context/auth';
import { ApiError } from '@/spa/services/api';
import type { ProfileValues } from '@/spa/types';
import { toast } from 'sonner';

type ProfileErrors = Partial<Record<keyof ProfileValues | 'form', string>>;

export default function AccountDetailsPage() {
    const { user, updateProfile } = useAuth();
    const [values, setValues] = useState<ProfileValues>({
        name: '',
        email: '',
        contact_number: '',
    });
    const [errors, setErrors] = useState<ProfileErrors>({});
    const [formError, setFormError] = useState<string | null>(null);
    const [saved, setSaved] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (!user) {
            return;
        }

        setValues({
            name: user.name,
            email: user.email,
            contact_number: user.contact_number ?? '',
        });
    }, [user]);

    if (!user) {
        return <PageLoading message="Loading your account…" />;
    }

    const updateField = (field: keyof ProfileValues, value: string) => {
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
        setSaved(false);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors: ProfileErrors = {};

        if (values.name.trim().length < 2) {
            nextErrors.name = 'Please enter your full name.';
        }

        if (values.email.trim() === '') {
            nextErrors.email = 'Please enter your email address.';
        }

        setErrors(nextErrors);
        setFormError(null);
        setSaved(false);

        if (Object.keys(nextErrors).length > 0) {
            document
                .getElementById(
                    `account-${Object.keys(nextErrors)[0] ?? 'name'}`,
                )
                ?.focus();

            return;
        }

        setIsSaving(true);

        try {
            await updateProfile(values);
            setSaved(true);
            toast.success('Account details updated.');
        } catch (saveError) {
            if (saveError instanceof ApiError && saveError.status === 422) {
                const next: ProfileErrors = {};

                (
                    Object.keys(saveError.errors) as Array<keyof ProfileValues>
                ).forEach((field) => {
                    if (field in values) {
                        next[field] = saveError.errors[field][0];
                    }
                });

                setErrors(next);
            } else {
                setFormError(
                    saveError instanceof Error
                        ? saveError.message
                        : 'Your details could not be saved.',
                );
            }
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <AccountLayout>
            <div className="max-w-xl">
                <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                    Account details
                </p>
                <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-atelier-ink sm:text-3xl">
                    Edit your details.
                </h2>
                <p className="mt-3 text-sm leading-7 text-atelier-muted">
                    Your profile is saved by the Laravel API. Password changes
                    and email verification are outside this demo.
                </p>

                <form
                    onSubmit={handleSubmit}
                    noValidate
                    aria-busy={isSaving}
                    className="mt-6 space-y-5 border border-atelier-border bg-atelier-surface p-6"
                >
                    <CheckoutField
                        id="account-name"
                        label="Full name"
                        value={values.name}
                        onChange={(value) => updateField('name', value)}
                        error={errors.name}
                        required
                        autoComplete="name"
                        maxLength={100}
                    />
                    <CheckoutField
                        id="account-email"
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
                        id="account-contact_number"
                        label="Contact number"
                        value={values.contact_number}
                        onChange={(value) =>
                            updateField('contact_number', value)
                        }
                        error={errors.contact_number}
                        hint="Optional."
                        type="tel"
                        autoComplete="tel"
                        maxLength={30}
                    />

                    {formError ? (
                        <div
                            role="alert"
                            className="border border-[#b06a54] bg-[#f7ece7] px-4 py-3 text-sm leading-6 text-[#8a4b3a]"
                        >
                            {formError}
                        </div>
                    ) : null}

                    {saved ? (
                        <div
                            role="status"
                            className="border border-atelier-ink px-4 py-3 text-sm text-atelier-ink"
                        >
                            Your account details have been updated.
                        </div>
                    ) : null}

                    <button
                        type="submit"
                        disabled={isSaving}
                        className="w-full rounded-[2px] border border-atelier-ink bg-atelier-ink px-6 py-3 text-sm text-atelier-bg transition-colors hover:bg-atelier-bg hover:text-atelier-ink disabled:cursor-not-allowed disabled:border-atelier-border disabled:bg-atelier-surface disabled:text-atelier-muted"
                    >
                        {isSaving ? 'Saving…' : 'Save changes'}
                    </button>
                </form>
            </div>
        </AccountLayout>
    );
}
