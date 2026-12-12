import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { Container } from '@/components/storefront/container';
import { ProductGrid } from '@/components/storefront/product-grid';
import { SectionHeader } from '@/components/storefront/section-header';
import {
    preferredCategoryOrder,
    storefrontContent,
} from '@/data/storefront';
import type { Category, Product } from '@/types';

type Props = {
    categories: Category[];
    featuredProducts: Product[];
};

export default function Home({ categories, featuredProducts }: Props) {
    const content = storefrontContent;

    const orderedCategories = [...categories].sort((a, b) => {
        const aIndex = preferredCategoryOrder.indexOf(a.slug);
        const bIndex = preferredCategoryOrder.indexOf(b.slug);

        if (aIndex === -1 && bIndex === -1) {
            return a.name.localeCompare(b.name);
        }

        if (aIndex === -1) {
            return 1;
        }

        if (bIndex === -1) {
            return -1;
        }

        return aIndex - bIndex;
    });

    return (
        <>
            <Head title="Home">
                <meta name="description" content={content.hero.description} />
            </Head>

            <section className="border-b border-atelier-border">
                <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:py-24">
                    <Reveal>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                            {content.hero.eyebrow}
                        </p>
                        <h1 className="mt-6 max-w-xl text-5xl font-medium tracking-[-0.045em] text-atelier-ink sm:text-6xl lg:text-7xl">
                            {content.hero.heading}
                        </h1>
                        <p className="mt-6 max-w-md text-base leading-8 text-atelier-muted">
                            {content.hero.description}
                        </p>
                        <div className="mt-8 flex flex-wrap items-center gap-5">
                            <Link
                                href={content.hero.primaryCta.href}
                                className="inline-flex items-center gap-2 rounded-[2px] border border-atelier-ink bg-atelier-ink px-6 py-3 text-sm text-atelier-bg transition-colors hover:bg-atelier-bg hover:text-atelier-ink"
                            >
                                {content.hero.primaryCta.label}
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                            <Link
                                href={content.hero.secondaryCta.href}
                                className="text-sm text-atelier-muted underline-offset-4 transition-colors hover:text-atelier-ink hover:underline"
                            >
                                {content.hero.secondaryCta.label}
                            </Link>
                        </div>
                    </Reveal>

                    <Reveal delay={120}>
                        <div className="border border-atelier-border bg-atelier-surface p-4 sm:p-6">
                            <img
                                src={content.hero.image}
                                alt={content.hero.imageAlt}
                                className="h-auto w-full object-contain"
                            />
                        </div>
                    </Reveal>
                </Container>
            </section>

            <section className="border-b border-atelier-border">
                <Container className="py-16 lg:py-24">
                    <Reveal>
                        <SectionHeader
                            eyebrow={content.selectedWorks.eyebrow}
                            title={content.selectedWorks.title}
                            action={content.selectedWorks.action}
                        />
                    </Reveal>

                    <div className="mt-10">
                        <ProductGrid products={featuredProducts} />
                    </div>
                </Container>
            </section>

            <section className="border-b border-atelier-border bg-atelier-surface">
                <Container className="py-16 lg:py-24">
                    <Reveal>
                        <SectionHeader
                            eyebrow={content.categories.eyebrow}
                            title={content.categories.title}
                        />
                    </Reveal>

                    {orderedCategories.length > 0 ? (
                        <div className="mt-10 grid gap-4 md:grid-cols-3">
                            {orderedCategories.map((category, index) => (
                                <Reveal
                                    key={category.id}
                                    delay={index * 80}
                                    className="h-full"
                                >
                                    <Link
                                        href={`/collections/${category.slug}`}
                                        className="group flex h-full flex-col justify-between border border-atelier-border bg-atelier-bg p-6 transition-colors hover:bg-atelier-surface"
                                    >
                                        <div>
                                            <p className="text-[11px] uppercase tracking-[0.16em] text-atelier-muted">
                                                {category.products_count ?? 0}{' '}
                                                pieces
                                            </p>
                                            <h3 className="mt-4 text-xl font-medium text-atelier-ink">
                                                {category.name}
                                            </h3>
                                            <p className="mt-3 text-sm leading-6 text-atelier-muted">
                                                {category.description ??
                                                    'Editable category description.'}
                                            </p>
                                        </div>
                                        <span className="mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-atelier-muted transition-colors group-hover:text-atelier-ink">
                                            Browse
                                            <ArrowUpRight className="h-3.5 w-3.5" />
                                        </span>
                                    </Link>
                                </Reveal>
                            ))}
                        </div>
                    ) : (
                        <div className="mt-10 border border-atelier-border bg-atelier-bg p-10 text-center text-sm text-atelier-muted">
                            Collections are being prepared.
                        </div>
                    )}
                </Container>
            </section>

            <section className="border-b border-atelier-border">
                <Container className="grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-24">
                    <Reveal>
                        {content.artist.image ? (
                            <img
                                src={content.artist.image}
                                alt={content.artist.imageAlt}
                                className="h-full w-full border border-atelier-border object-cover"
                            />
                        ) : (
                            <div className="flex aspect-[4/5] items-center justify-center border border-atelier-border bg-atelier-surface p-8 text-center text-[11px] uppercase tracking-[0.18em] text-atelier-muted">
                                {content.artist.imageAlt}
                            </div>
                        )}
                    </Reveal>

                    <Reveal delay={120}>
                        <SectionHeader
                            eyebrow={content.artist.eyebrow}
                            title={content.artist.title}
                        />
                        <p className="mt-6 max-w-xl text-base leading-8 text-atelier-muted">
                            {content.artist.body}
                        </p>
                        <Link
                            href={content.artist.action.href}
                            className="group mt-8 inline-flex items-center gap-2 text-sm text-atelier-muted transition-colors hover:text-atelier-ink"
                        >
                            {content.artist.action.label}
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                    </Reveal>
                </Container>
            </section>
        </>
    );
}
