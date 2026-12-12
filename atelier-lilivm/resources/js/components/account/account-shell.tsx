import { Link, router, usePage } from '@inertiajs/react';
import { LogOut } from 'lucide-react';
import type { ReactNode } from 'react';
import { Container } from '@/components/storefront/container';
import { useMockAuth } from '@/hooks/use-mock-auth';
import { cn } from '@/lib/utils';
import type { Customer } from '@/types';

type AccountNavItem = {
    label: string;
    href: string;
    exact?: boolean;
};

const navItems: AccountNavItem[] = [
    { label: 'Overview', href: '/account', exact: true },
    { label: 'Order history', href: '/account/orders' },
    { label: 'Account details', href: '/account/details' },
];

export function AccountShell({
    customer,
    children,
}: {
    customer: Customer;
    children: ReactNode;
}) {
    const page = usePage();
    const { logout } = useMockAuth();
    const currentPath = page.url.split('?')[0];

    const isActive = (href: string, exact = false) =>
        exact
            ? currentPath === href
            : currentPath === href || currentPath.startsWith(`${href}/`);

    const handleLogout = () => {
        logout();
        router.visit('/');
    };

    return (
        <Container className="py-10 lg:py-14">
            <div className="border-b border-atelier-border pb-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                    Account
                </p>
                <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                    <div className="min-w-0">
                        <h1 className="truncate text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                            {customer.name}
                        </h1>
                        <p className="mt-2 break-all text-sm text-atelier-muted">
                            {customer.email}
                        </p>
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-atelier-muted">
                        Simulated account
                    </p>
                </div>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
                <aside className="lg:border-r lg:border-atelier-border lg:pr-6">
                    <nav className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    'whitespace-nowrap rounded-[2px] border px-3 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors lg:rounded-none lg:border-0 lg:border-l-2 lg:px-4 lg:py-3',
                                    isActive(item.href, item.exact)
                                        ? 'border-atelier-ink bg-atelier-ink text-atelier-bg lg:border-atelier-ink lg:bg-transparent lg:text-atelier-ink'
                                        : 'border-atelier-border text-atelier-muted hover:border-atelier-ink hover:text-atelier-ink lg:border-atelier-border',
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="mt-6 inline-flex items-center gap-2 rounded-[2px] border border-atelier-border px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-atelier-muted transition-colors hover:border-atelier-ink hover:text-atelier-ink lg:px-4"
                    >
                        <LogOut className="h-3.5 w-3.5" />
                        Log out
                    </button>
                </aside>

                <div className="min-w-0">{children}</div>
            </div>
        </Container>
    );
}
