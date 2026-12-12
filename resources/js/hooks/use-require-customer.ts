import { router, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { useMockAuth } from '@/hooks/use-mock-auth';
import { loginUrlFor } from '@/lib/auth-redirect';
import type { Customer } from '@/types';

export function useRequireCustomer(): {
    customer: Customer | null;
    isLoading: boolean;
} {
    const { customer, isLoading } = useMockAuth();
    const page = usePage();

    useEffect(() => {
        if (!isLoading && !customer) {
            router.visit(loginUrlFor(page.url), { replace: true });
        }
    }, [customer, isLoading, page.url]);

    return {
        customer,
        isLoading: isLoading || customer === null,
    };
}
