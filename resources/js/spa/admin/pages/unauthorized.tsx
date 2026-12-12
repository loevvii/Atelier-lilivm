import { Container } from '@/components/storefront/container';

export default function AdminUnauthorizedPage() {
    return (
        <div className="flex min-h-screen items-center bg-atelier-bg text-atelier-ink">
            <Container>
                <div className="mx-auto max-w-xl border border-atelier-border bg-atelier-surface p-8">
                    <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                        403 · Administrator only
                    </p>
                    <h1 className="mt-3 text-3xl font-medium tracking-[-0.04em]">
                        This area is for the atelier administrator.
                    </h1>
                    <p className="mt-3 text-sm leading-7 text-atelier-muted">
                        Your account is signed in, but it does not have
                        administrator access. The Laravel API also enforces this
                        restriction for every admin request.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <a
                            href="#/account"
                            className="rounded-[2px] border border-atelier-ink bg-atelier-ink px-5 py-2.5 text-sm text-atelier-bg"
                        >
                            Back to account
                        </a>
                        <a
                            href="#/"
                            className="rounded-[2px] border border-atelier-border px-5 py-2.5 text-sm text-atelier-muted"
                        >
                            Return to storefront
                        </a>
                    </div>
                </div>
            </Container>
        </div>
    );
}
