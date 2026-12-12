import { Container } from '@/components/storefront/container';
import { Reveal } from '@/components/reveal';
import { Link } from '@/spa/router';
import { assetUrl } from '@/spa/services/api';
import { storefrontContent } from '@/data/storefront';

export default function AboutPage() {
    const image = assetUrl(storefrontContent.artist.image);

    return (
        <>
            <section className="border-b border-atelier-border">
                <Container className="py-12 lg:py-20">
                    <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                        About
                    </p>
                    <h1 className="mt-3 max-w-3xl text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                        {storefrontContent.artist.title}
                    </h1>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-atelier-muted">
                        {storefrontContent.artist.body}
                    </p>
                </Container>
            </section>

            <section>
                <Container className="grid gap-10 py-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:py-16">
                    <Reveal>
                        <div className="aspect-[4/5] overflow-hidden rounded-[2px] border border-atelier-border bg-atelier-surface">
                            {image ? (
                                <img
                                    src={image}
                                    alt={storefrontContent.artist.imageAlt}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center px-8 text-center text-[11px] tracking-[0.18em] text-atelier-muted uppercase">
                                    Artist portrait placeholder
                                </div>
                            )}
                        </div>
                    </Reveal>
                    <Reveal delay={100}>
                        <p className="text-sm leading-7 text-atelier-muted">
                            This page is intentionally written as editable
                            placeholder copy. It describes the atelier, the
                            artwork, and the commission process without
                            inventing a real artist biography.
                        </p>
                        <p className="mt-4 text-sm leading-7 text-atelier-muted">
                            The storefront is a portfolio demonstration. Product
                            data, categories, variants, prices, stock, carts,
                            and orders are served by the Laravel API and stored
                            in PostgreSQL.
                        </p>
                        <Link
                            to="/shop"
                            className="mt-7 inline-flex border-b border-atelier-ink pb-1 text-sm text-atelier-ink"
                        >
                            Browse the current collection
                        </Link>
                    </Reveal>
                </Container>
            </section>
        </>
    );
}
