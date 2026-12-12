import { Container } from '@/components/storefront/container';
import { Link } from '@/spa/router';

export default function NotFoundPage() {
    return (
        <Container className="flex min-h-[60vh] flex-col items-start justify-center py-16 lg:py-24">
            <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                404
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                We couldn&apos;t find that piece.
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-7 text-atelier-muted">
                The page may have moved, the artwork may no longer be available,
                or the link may be incomplete.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
                <Link
                    to="/shop"
                    className="rounded-[2px] border border-atelier-ink bg-atelier-ink px-6 py-3 text-sm text-atelier-bg transition-colors hover:bg-atelier-bg hover:text-atelier-ink"
                >
                    Browse the shop
                </Link>
                <Link
                    to="/"
                    className="rounded-[2px] border border-atelier-border px-6 py-3 text-sm text-atelier-muted transition-colors hover:border-atelier-ink hover:text-atelier-ink"
                >
                    Return home
                </Link>
            </div>
        </Container>
    );
}
