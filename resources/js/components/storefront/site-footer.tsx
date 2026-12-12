import { Link } from '@inertiajs/react';
import { Container } from '@/components/storefront/container';

const shopLinks = [
    { label: 'All products', href: '/shop' },
    { label: 'Art prints', href: '/collections/art-prints' },
    { label: 'Stickers', href: '/collections/stickers' },
    { label: 'Enamel pins', href: '/collections/enamel-pins' },
];

const studioLinks = [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'FAQ', href: '/faq' },
];

export function SiteFooter() {
    return (
        <footer className="border-t border-atelier-border bg-atelier-bg">
            <Container className="grid gap-10 py-12 md:grid-cols-[1.3fr_1fr]">
                <div>
                    <Link
                        href="/"
                        className="text-sm font-semibold tracking-[0.18em] text-atelier-ink uppercase"
                    >
                        Atelier Lilivm
                    </Link>
                    <p className="mt-4 max-w-sm text-sm leading-6 text-atelier-muted">
                        <b>LILIVM's WORKS</b>
                    </p>
                    <p className="mt-4 text-sm leading-6 text-atelier-muted">
                        All original works are owned by the artist, LILIVM.
                        Unauthorized reproduction or distribution of these works
                        is strictly prohibited. All fanart works are owned by
                        the respective copyright holders. Unauthorized
                        reproduction or distribution of these works is strictly
                        prohibited.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-8 text-sm">
                    <div>
                        <p className="text-[11px] tracking-[0.18em] text-atelier-muted uppercase">
                            Shop
                        </p>
                        <ul className="mt-4 space-y-2">
                            {shopLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-atelier-muted transition-colors hover:text-atelier-ink"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <p className="text-[11px] tracking-[0.18em] text-atelier-muted uppercase">
                            Studio
                        </p>
                        <ul className="mt-4 space-y-2">
                            {studioLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-atelier-muted transition-colors hover:text-atelier-ink"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Container>

            <Container className="flex flex-col gap-2 border-t border-atelier-border py-6 text-xs text-atelier-muted sm:flex-row sm:items-center sm:justify-between">
                <p>© 2026 Atelier Lilivm. Portfolio Website.</p>
                <p>artist storefront.</p>
            </Container>
        </footer>
    );
}
