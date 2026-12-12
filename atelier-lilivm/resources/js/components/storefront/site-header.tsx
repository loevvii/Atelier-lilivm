import { Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, Menu } from 'lucide-react';
import { useState } from 'react';
import { Container } from '@/components/storefront/container';
import { useMockAuth } from '@/hooks/use-mock-auth';
import { useTemporaryCart } from '@/hooks/use-temporary-cart';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const primaryNavItems = [
    { title: 'Shop', href: '/shop' },
    { title: 'About', href: '/about' },
    { title: 'Cart', href: '/cart' },
];

export function SiteHeader() {
    const page = usePage();
    const backendAuth = page.props.auth as
        | { user?: { name: string; role?: string } | null }
        | undefined;
    const { customer, isLoading: isAuthLoading } = useMockAuth();
    const { itemCount } = useTemporaryCart();
    const [mobileOpen, setMobileOpen] = useState(false);
    const backendUser = backendAuth?.user ?? null;
    const cartLabel = itemCount > 0 ? `Cart (${itemCount})` : 'Cart';

    const currentPath = page.url.split('?')[0];
    const isActive = (href: string) =>
        href === '/'
            ? currentPath === '/'
            : currentPath === href || currentPath.startsWith(`${href}/`);

    return (
        <header className="sticky top-0 z-40 border-b border-atelier-border bg-atelier-bg/95 backdrop-blur">
            <Container className="flex h-16 items-center justify-between gap-6">
                <Link
                    href="/"
                    className="text-sm font-semibold uppercase tracking-[0.18em] text-atelier-ink"
                >
                    Lilivm
                </Link>

                <nav className="hidden items-center gap-8 text-sm text-atelier-muted lg:flex">
                    {primaryNavItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                'transition-colors hover:text-atelier-ink',
                                isActive(item.href) && 'text-atelier-ink',
                            )}
                        >
                            {item.href === '/cart' ? cartLabel : item.title}
                        </Link>
                    ))}
                </nav>

                <div className="hidden items-center gap-4 text-xs uppercase tracking-[0.14em] text-atelier-muted lg:flex">
                    {customer ? (
                        <Link
                            href="/account/orders"
                            className="transition-colors hover:text-atelier-ink"
                        >
                            Orders
                        </Link>
                    ) : null}
                    {backendUser?.role === 'admin' ? (
                        <Link
                            href="/admin"
                            className="transition-colors hover:text-atelier-ink"
                        >
                            Admin
                        </Link>
                    ) : null}
                    {customer ? (
                        <>
                            <Link
                                href="/account"
                                className="transition-colors hover:text-atelier-ink"
                            >
                                Account
                            </Link>
                            <span className="max-w-[10rem] truncate text-atelier-muted">
                                {customer.name}
                            </span>
                        </>
                    ) : !isAuthLoading ? (
                        <>
                            <Link
                                href="/account/login"
                                className="transition-colors hover:text-atelier-ink"
                            >
                                Log in
                            </Link>
                            <Link
                                href="/account/register"
                                className="transition-colors hover:text-atelier-ink"
                            >
                                Register
                            </Link>
                        </>
                    ) : null}
                </div>

                <button
                    type="button"
                    onClick={() => setMobileOpen(true)}
                    aria-label="Open navigation"
                    className="inline-flex h-10 w-10 items-center justify-center border border-atelier-border text-atelier-ink transition-colors hover:bg-atelier-surface focus-visible:ring-2 focus-visible:ring-atelier-ink focus-visible:outline-none lg:hidden"
                >
                    <Menu className="h-4 w-4" />
                </button>
            </Container>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetContent
                    side="right"
                    className="w-[86vw] max-w-sm border-l border-atelier-border bg-atelier-bg p-0 text-atelier-ink"
                >
                    <SheetHeader className="border-b border-atelier-border px-6 py-5 pr-12 text-left">
                        <SheetTitle className="text-sm font-semibold uppercase tracking-[0.18em] text-atelier-ink">
                            Atelier Lilivm
                        </SheetTitle>
                        <SheetDescription className="text-[11px] uppercase tracking-[0.18em] text-atelier-muted">
                            Menu
                        </SheetDescription>
                    </SheetHeader>

                    <nav className="flex flex-col px-4 py-4">
                        {primaryNavItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className={cn(
                                    'flex items-center justify-between border-b border-atelier-border px-2 py-4 text-base transition-colors',
                                    isActive(item.href)
                                        ? 'text-atelier-ink'
                                        : 'text-atelier-muted hover:text-atelier-ink',
                                )}
                            >
                                {item.href === '/cart'
                                    ? cartLabel
                                    : item.title}
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        ))}

                        <div className="mt-4 flex flex-col gap-3 px-2 text-xs uppercase tracking-[0.16em] text-atelier-muted">
                            {customer ? (
                                <Link
                                    href="/account/orders"
                                    onClick={() => setMobileOpen(false)}
                                    className="transition-colors hover:text-atelier-ink"
                                >
                                    Orders
                                </Link>
                            ) : null}
                            {backendUser?.role === 'admin' ? (
                                <Link
                                    href="/admin"
                                    onClick={() => setMobileOpen(false)}
                                    className="transition-colors hover:text-atelier-ink"
                                >
                                    Admin dashboard
                                </Link>
                            ) : null}
                            {customer ? (
                                <>
                                    <Link
                                        href="/account"
                                        onClick={() => setMobileOpen(false)}
                                        className="transition-colors hover:text-atelier-ink"
                                    >
                                        Account
                                    </Link>
                                    <span>Signed in as {customer.name}</span>
                                </>
                            ) : !isAuthLoading ? (
                                <>
                                    <Link
                                        href="/account/login"
                                        onClick={() => setMobileOpen(false)}
                                        className="transition-colors hover:text-atelier-ink"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href="/account/register"
                                        onClick={() => setMobileOpen(false)}
                                        className="transition-colors hover:text-atelier-ink"
                                    >
                                        Register
                                    </Link>
                                </>
                            ) : null}
                        </div>
                    </nav>
                </SheetContent>
            </Sheet>
        </header>
    );
}
