import { Container } from '@/components/storefront/container';
import { Link } from '@/spa/router';

export default function ContactPage() {
    return (
        <>
            <section className="border-b border-atelier-border">
                <Container className="py-12 lg:py-20">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                        Contact
                    </p>
                    <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                        Get in touch.
                    </h1>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-atelier-muted">
                        Contact channels are intentionally left as editable
                        placeholders. Replace this page with the studio&apos;s real
                        email, social links, or commission form when ready.
                    </p>
                </Container>
            </section>

            <section>
                <Container className="py-12 lg:py-16">
                    <div className="max-w-2xl border border-atelier-border bg-atelier-surface p-6">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-atelier-muted">
                            Placeholder
                        </p>
                        <p className="mt-3 text-sm leading-7 text-atelier-muted">
                            For commissions and shop questions, add your preferred
                            contact method here. No real email address, phone
                            number, or social profile is invented for this
                            portfolio build.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link
                                to="/shop"
                                className="rounded-[2px] border border-atelier-ink bg-atelier-ink px-5 py-2.5 text-sm text-atelier-bg"
                            >
                                Browse the shop
                            </Link>
                            <Link
                                to="/faq"
                                className="rounded-[2px] border border-atelier-border px-5 py-2.5 text-sm text-atelier-muted hover:border-atelier-ink hover:text-atelier-ink"
                            >
                                Read the FAQ
                            </Link>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
}
