import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

type StorefrontLayoutProps = {
    children: ReactNode;
};

const navItems = [
    { title: 'Shop', href: '/shop' },
    { title: 'About', href: '/about' },
    { title: 'FAQ', href: '/faq' },
    { title: 'Contact', href: '/contact' },
];

export default function StorefrontLayout({ children }: StorefrontLayoutProps) {
    const { auth } = usePage().props;
    const user = auth.user as
        | { name: string; role?: string }
        | null
        | undefined;

    return (
        <div className="min-h-screen bg-[#f6f1e8] text-[#2f2a24]">
            <header className="border-b border-[#e2d9cb] bg-[#f6f1e8]/95 backdrop-blur">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
                    <Link
                        href="/"
                        className="font-serif text-2xl tracking-tight"
                    >
                        Atelier Lilivm
                    </Link>
                    <nav className="flex flex-wrap items-center gap-5 text-sm text-[#6f6558]">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="hover:text-[#2f2a24]"
                            >
                                {item.title}
                            </Link>
                        ))}
                        <Link href="/cart" className="hover:text-[#2f2a24]">
                            Cart
                        </Link>
                        <Link href="/orders" className="hover:text-[#2f2a24]">
                            Orders
                        </Link>
                        {user?.role === 'admin' ? (
                            <Link
                                href="/admin"
                                className="rounded-full border border-[#b9a98f] px-4 py-1.5 text-xs uppercase tracking-[0.2em]"
                            >
                                Admin
                            </Link>
                        ) : null}
                        {user ? (
                            <span className="text-xs text-[#8a7f70]">
                                {user.name}
                            </span>
                        ) : (
                            <Link
                                href="/login"
                                className="rounded-full border border-[#2f2a24] px-4 py-1.5 text-xs uppercase tracking-[0.2em]"
                            >
                                Log in
                            </Link>
                        )}
                    </nav>
                </div>
            </header>
            <main>{children}</main>
            <footer className="border-t border-[#e2d9cb] px-6 py-8 text-center text-xs text-[#8a7f70]">
                <p>Atelier Lilivm — independent artist storefront placeholder.</p>
                <p className="mt-2">
                    Replace this footer with your shipping, contact, and policy
                    details.
                </p>
            </footer>
        </div>
    );
}
