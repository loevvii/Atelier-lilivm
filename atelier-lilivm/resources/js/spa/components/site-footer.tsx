import { Container } from '@/components/storefront/container';
import { Link } from '@/spa/router';

export function SiteFooter() {
    return (
        <footer className="border-t border-atelier-border">
            <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                    <Link
                        to="/"
                        className="text-sm font-semibold uppercase tracking-[0.18em] text-atelier-ink"
                    >
                        Atelier Lilivm
                    </Link>
                    <p className="mt-4 max-w-xs text-sm leading-6 text-atelier-muted">
                        Prints, stickers, and small pins from an independent
                        artist&apos;s atelier.
                    </p>
                </div>
                <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-atelier-ink">
                        Shop
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-atelier-muted">
                        <li>
                            <Link
                                to="/shop"
                                className="hover:text-atelier-ink"
                            >
                                All products
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/collections/art-prints"
                                className="hover:text-atelier-ink"
                            >
                                Art prints
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/collections/stickers"
                                className="hover:text-atelier-ink"
                            >
                                Stickers
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/collections/enamel-pins"
                                className="hover:text-atelier-ink"
                            >
                                Enamel pins
                            </Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-atelier-ink">
                        Studio
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-atelier-muted">
                        <li>
                            <Link
                                to="/about"
                                className="hover:text-atelier-ink"
                            >
                                About
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/contact"
                                className="hover:text-atelier-ink"
                            >
                                Contact
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/faq"
                                className="hover:text-atelier-ink"
                            >
                                FAQ
                            </Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-atelier-ink">
                        Account
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-atelier-muted">
                        <li>
                            <Link
                                to="/account"
                                className="hover:text-atelier-ink"
                            >
                                Account
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/account/orders"
                                className="hover:text-atelier-ink"
                            >
                                Order history
                            </Link>
                        </li>
                    </ul>
                </div>
            </Container>
            <div className="border-t border-atelier-border">
                <Container className="py-5 text-xs text-atelier-muted">
                    © {new Date().getFullYear()} Atelier Lilivm. Portfolio demo.
                </Container>
            </div>
        </footer>
    );
}
