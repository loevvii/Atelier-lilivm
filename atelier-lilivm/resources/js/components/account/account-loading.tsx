import { Container } from '@/components/storefront/container';

export function AccountLoading({
    message = 'Loading your account…',
}: {
    message?: string;
}) {
    return (
        <Container className="py-16">
            <div className="border border-atelier-border bg-atelier-surface px-6 py-16 text-center text-sm text-atelier-muted">
                {message}
            </div>
        </Container>
    );
}
