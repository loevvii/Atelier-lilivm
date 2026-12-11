import { router, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { useMockAuth } from '@/hooks/use-mock-auth';
import { getRedirectFromUrl } from '@/lib/auth-redirect';

export function useGuestOnly(): { isLoading: boolean } {
    const { customer, isLoading } = useMockAuth();
    const page = usePage();
    const redirectPath = getRedirectFromUrl(page.url);

    useEffect(() => {
        if (!isLoading && customer) {
            router.visit(redirectPath, { replace: true });
        }
    }, [customer, isLoading, redirectPath]);

    return { isLoading: isLoading || customer !== null };
}
