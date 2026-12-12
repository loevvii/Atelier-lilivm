import { Menu, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { useAuth } from '@/spa/context/auth';
import { Link, navigate, useHashLocation } from '@/spa/router';

const navItems = [
    { label: 'Dashboard', href: '/admin', exact: true },
    { label: 'Products', href: '/admin/products' },
    { label: 'Categories', href: '/admin/categories' },
    { label: 'Inventory', href: '/admin/inventory' },
    { label: 'Orders', href: '/admin/orders' },
];

export function AdminLayout({ children }: { children: ReactNode }) {
    const { user, logout } = useAuth();
    const { path } = useHashLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    const isActive = (href: string, exact = false) =>
        exact ? path === href : path === href || path.startsWith(`${href}/`);

    const handleLogout = async () => {
        try {
            await logout();
        } catch {
            // The local session is cleared by the auth provider regardless.
        } finally {
            toast.success('Signed out.');
            navigate('/');
        }
    };

    return (
        <div className="min-h-screen bg-atelier-bg text-atelier-ink">
            <header className="border-b border-atelier-border bg-atelier-ink text-atelier-bg">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-6">
                    <Link to="/admin" className="min-w-0">
                        <span className="block text-[10px] tracking-[0.2em] text-atelier-border uppercase">
                            Atelier Lilivm
                        </span>
                        <span className="block text-lg font-medium tracking-[-0.03em]">
                            Store admin
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-5 text-[11px] tracking-[0.14em] uppercase lg:flex">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                to={item.href}
                                className={cn(
                                    'py-2 transition-colors',
                                    isActive(item.href, item.exact)
                                        ? 'text-white'
                                        : 'text-atelier-border hover:text-white',
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-4 lg:flex">
                        <div className="text-right">
                            <p className="text-xs text-atelier-bg">
                                {user?.name}
                            </p>
                            <p className="text-[10px] text-atelier-border">
                                {user?.email}
                            </p>
                        </div>
                        <Link
                            to="/"
                            className="text-[10px] tracking-[0.14em] text-atelier-border uppercase hover:text-white"
                        >
                            Storefront
                        </Link>
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="rounded-[2px] border border-atelier-border/60 px-3 py-2 text-[10px] tracking-[0.14em] text-atelier-bg uppercase transition-colors hover:bg-atelier-bg hover:text-atelier-ink"
                        >
                            Log out
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-label={
                            menuOpen ? 'Close admin menu' : 'Open admin menu'
                        }
                        aria-expanded={menuOpen}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-atelier-border/60 text-atelier-bg lg:hidden"
                    >
                        {menuOpen ? (
                            <X className="h-5 w-5" />
                        ) : (
                            <Menu className="h-5 w-5" />
                        )}
                    </button>
                </div>

                {menuOpen ? (
                    <div className="border-t border-atelier-border/40 px-5 pb-5 lg:hidden">
                        <nav className="flex flex-col py-2">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    to={item.href}
                                    onClick={() => setMenuOpen(false)}
                                    className={cn(
                                        'border-b border-atelier-border/20 px-1 py-3 text-sm',
                                        isActive(item.href, item.exact)
                                            ? 'text-white'
                                            : 'text-atelier-border',
                                    )}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
                            <div>
                                <p className="text-sm text-atelier-bg">
                                    {user?.name}
                                </p>
                                <p className="text-[10px] text-atelier-border">
                                    {user?.email}
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Link
                                    to="/"
                                    onClick={() => setMenuOpen(false)}
                                    className="text-[10px] tracking-[0.14em] text-atelier-border uppercase"
                                >
                                    Storefront
                                </Link>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="rounded-[2px] border border-atelier-border/60 px-3 py-2 text-[10px] tracking-[0.14em] text-atelier-bg uppercase"
                                >
                                    Log out
                                </button>
                            </div>
                        </div>
                    </div>
                ) : null}
            </header>

            <main className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:py-10">
                {children}
            </main>
        </div>
    );
}
