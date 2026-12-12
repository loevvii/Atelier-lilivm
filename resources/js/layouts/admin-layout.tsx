import { Link, usePage } from '@inertiajs/react';
import { Menu } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navItems = [
    { title: 'Dashboard', href: '/admin' },
    { title: 'Products', href: '/admin/products' },
    { title: 'Collections', href: '/admin/categories' },
    { title: 'Inventory', href: '/admin/inventory' },
    { title: 'Orders', href: '/admin/orders' },
    { title: 'Storefront', href: '/' },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
    const page = usePage();
    const { auth } = page.props;
    const [mobileOpen, setMobileOpen] = useState(false);
    const user = auth.user as { name?: string } | null | undefined;

    const currentPath = page.url.split('?')[0];
    const isActive = (href: string) =>
        href === '/'
            ? currentPath === '/'
            : currentPath === href || currentPath.startsWith(`${href}/`);

    return (
        <div className="min-h-screen overflow-x-clip bg-[#f3efe7] text-[#2f2a24]">
            <header className="sticky top-0 z-40 border-b border-[#d9cfc0] bg-[#2f2a24] text-[#f6f1e8]">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-6">
                    <Link href="/admin" className="font-serif text-xl">
                        Atelier Lilivm Admin
                    </Link>

                    <nav className="hidden items-center gap-4 text-xs tracking-[0.18em] uppercase lg:flex">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    'transition-colors',
                                    isActive(item.href)
                                        ? 'text-white'
                                        : 'text-[#d9cfc0] hover:text-white',
                                )}
                            >
                                {item.title}
                            </Link>
                        ))}
                    </nav>

                    <span className="hidden text-xs text-[#d9cfc0] lg:inline">
                        {user?.name}
                    </span>

                    <button
                        type="button"
                        onClick={() => setMobileOpen(true)}
                        aria-label="Open admin menu"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#4a4238] text-[#f6f1e8] transition-colors hover:bg-[#3d372f] focus-visible:ring-2 focus-visible:ring-[#d9cfc0] focus-visible:outline-none lg:hidden"
                    >
                        <Menu className="h-5 w-5" />
                    </button>
                </div>
            </header>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetContent
                    side="right"
                    className="w-[86vw] max-w-sm border-l border-[#4a4238] bg-[#2f2a24] p-0 text-[#f6f1e8] [&>button]:text-[#f6f1e8]"
                >
                    <SheetHeader className="border-b border-[#4a4238] px-6 py-5 pr-12 text-left">
                        <SheetTitle className="font-serif text-2xl text-[#f6f1e8]">
                            Atelier Lilivm
                        </SheetTitle>
                        <SheetDescription className="text-xs tracking-[0.2em] text-[#d9cfc0] uppercase">
                            Admin menu
                        </SheetDescription>
                    </SheetHeader>

                    <nav className="flex flex-col gap-1 overflow-y-auto px-4 py-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className={cn(
                                    'rounded-xl px-4 py-3 text-base transition-colors',
                                    isActive(item.href)
                                        ? 'bg-[#f6f1e8] text-[#2f2a24]'
                                        : 'text-[#d9cfc0] hover:bg-[#3d372f] hover:text-white',
                                )}
                            >
                                {item.title}
                            </Link>
                        ))}

                        <div className="my-3 border-t border-[#4a4238]" />

                        <p className="px-4 py-2 text-xs tracking-[0.2em] text-[#a08f79] uppercase">
                            {user?.name}
                        </p>
                    </nav>
                </SheetContent>
            </Sheet>

            <main
                key={page.url}
                className="page-enter mx-auto max-w-7xl px-5 py-10 sm:px-6"
            >
                {children}
            </main>
        </div>
    );
}
