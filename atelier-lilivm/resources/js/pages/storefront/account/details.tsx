import { Head } from '@inertiajs/react';
import { useEffect, useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { AccountLoading } from '@/components/account/account-loading';
import { AccountShell } from '@/components/account/account-shell';
import { CheckoutField } from '@/components/checkout/checkout-field';
import { useMockAuth } from '@/hooks/use-mock-auth';
import { useRequireCustomer } from '@/hooks/use-require-customer';
import {
    validateProfileForm,
    type ProfileErrors,
} from '@/lib/auth-validation';
import type { CustomerProfileValues } from '@/types';

const emptyValues: CustomerProfileValues = {
    name: '',
    email: '',
    contactNumber: '',
};

export default function AccountDetails() {
    const { customer, isLoading } = useRequireCustomer();
    const { updateProfile } = useMockAuth();
    const [values, setValues] =
        useState<CustomerProfileValues>(emptyValues);
    const [errors, setErrors] = useState<ProfileErrors>({});
    const [formError, setFormError] = useState<string | null>(null);
    const [saved, setSaved] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (!customer) {
            return;
        }

        setValues({
            name: customer.name,
            email: customer.email,
            contactNumber: customer.contactNumber ?? '',
        });
    }, [customer]);

    const updateField = (
        field: keyof CustomerProfileValues,
        value: string,
    ) => {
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

        const nextErrors = validateProfileForm(values);
        setErrors(nextErrors);
        setFormError(null);
        setSaved(false);

        if (Object.keys(nextErrors).length > 0) {
            const firstField = Object.keys(nextErrors)[0];

            if (firstField) {
                document
                    .getElementById(`account-${firstField}`)
                    ?.focus();
            }

            return;
        }

        setIsSaving(true);
        const result = await updateProfile(values);

        if ('error' in result) {
            if (result.field === 'name') {
                setErrors({ name: result.error });
            } else if (result.field === 'email') {
                setErrors({ email: result.error });
            } else if (result.field === 'contactNumber') {
                setErrors({ contactNumber: result.error });
            } else {
                setFormError(result.error);
            }

            setIsSaving(false);

            return;
        }

        setIsSaving(false);
        setSaved(true);
        toast.success('Account details updated.');
    };

    if (isLoading || !customer) {
        return (
            <>
                <Head title="Account details" />
                <AccountLoading />
            </>
        );
    }

    return (
        <>
            <Head title="Account details" />
            <AccountShell customer={customer}>
                <div className="max-w-xl">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                        Account details
                    </p>
                    <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-atelier-ink sm:text-3xl">
                        Edit your details.
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-atelier-muted">
                        These details are stored in this browser for the
                        portfolio demonstration.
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
                            onChange={(value) =>
                                updateField('name', value)
                            }
                            error={errors.name}
                            required
                            autoComplete="name"
                            maxLength={100}
                        />
                        <CheckoutField
                            id="account-email"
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
                            id="account-contactNumber"
                            label="Contact number"
                            value={values.contactNumber}
                            onChange={(value) =>
                                updateField('contactNumber', value)
                            }
                            error={errors.contactNumber}
                            hint="Optional. Use 7–20 digits; spaces, +, - and parentheses are allowed."
                            type="tel"
                            autoComplete="tel"
                            maxLength={20}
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

                        <p className="text-xs leading-5 text-atelier-muted">
                            Password changes and email verification are not part
                            of this demo.
                        </p>
                    </form>
                </div>
            </AccountShell>
        </>
    );
}
