import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

const navItems = [
    { title: 'Dashboard', href: '/admin' },
    { title: 'Products', href: '/admin/products' },
    { title: 'Collections', href: '/admin/categories' },
    { title: 'Inventory', href: '/admin/inventory' },
    { title: 'Orders', href: '/admin/orders' },
    { title: 'Storefront', href: '/' },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
    const { auth } = usePage().props;
    const user = auth.user as { name?: string } | null | undefined;

    return (
        <div className="min-h-screen bg-[#f3efe7] text-[#2f2a24]">
            <header className="border-b border-[#d9cfc0] bg-[#2f2a24] text-[#f6f1e8]">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
                    <Link href="/admin" className="font-serif text-xl">
                        Atelier Lilivm Admin
                    </Link>
                    <nav className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em]">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-[#d9cfc0] hover:text-white"
                            >
                                {item.title}
                            </Link>
                        ))}
                    </nav>
                    <span className="text-xs text-[#d9cfc0]">{user?.name}</span>
                </div>
            </header>
            <main className="mx-auto max-w-7xl px-6 py-10">{children}</main>
        </div>
    );
}
