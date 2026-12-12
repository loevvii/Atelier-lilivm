import { Container } from '@/components/storefront/container';
import { Link } from '@/spa/router';

const questions = [
    {
        question: 'How is my order processed?',
        answer: 'Checkout is simulated for this portfolio build. The Laravel API creates an order, stores item snapshots, and deducts the selected variant stock, but no payment is processed.',
    },
    {
        question: 'How much is shipping?',
        answer: 'Shipping is not calculated in this demo. Delivery is arranged separately after an order is placed.',
    },
    {
        question: 'Can I return an item?',
        answer: 'Return and exchange details are intentionally left as editable placeholders. Add the studio\'s final policy here.',
    },
    {
        question: 'How do I contact the studio?',
        answer: 'Add the studio\'s preferred contact channel on the contact page. No real contact information is invented for this demo.',
    },
];

export default function FaqPage() {
    return (
        <>
            <section className="border-b border-atelier-border">
                <Container className="py-12 lg:py-20">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                        FAQ
                    </p>
                    <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                        Shop policies.
                    </h1>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-atelier-muted">
                        These answers are editable placeholders for the portfolio
                        build. Replace them with real studio policies before
                        launch.
                    </p>
                </Container>
            </section>

            <section>
                <Container className="py-12 lg:py-16">
                    <div className="max-w-3xl divide-y divide-atelier-border border-y border-atelier-border">
                        {questions.map((item) => (
                            <div key={item.question} className="py-6">
                                <h2 className="text-lg font-medium text-atelier-ink">
                                    {item.question}
                                </h2>
                                <p className="mt-2 text-sm leading-7 text-atelier-muted">
                                    {item.answer}
                                </p>
                            </div>
                        ))}
                    </div>
                    <Link
                        to="/contact"
                        className="mt-8 inline-flex border-b border-atelier-ink pb-1 text-sm text-atelier-ink"
                    >
                        Contact the studio
                    </Link>
                </Container>
            </section>
        </>
    );
}
