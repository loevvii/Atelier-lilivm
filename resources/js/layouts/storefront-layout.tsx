import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/storefront/site-footer';
import { SiteHeader } from '@/components/storefront/site-header';

export default function StorefrontLayout({
    children,
}: {
    children: ReactNode;
}) {
    const page = usePage();

    return (
        <div className="min-h-screen overflow-x-clip bg-atelier-bg font-storefront text-atelier-ink">
            <SiteHeader />

            <main key={page.url} className="page-enter">
                {children}
            </main>

            <SiteFooter />
        </div>
    );
}
