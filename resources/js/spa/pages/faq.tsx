import { Container } from '@/components/storefront/container';
import { Link } from '@/spa/router';

const questions = [
    {
        question: 'How is my order processed?',
        answer: 'Once you complete checkout, your order is sent to the studio for production and packed within 3–5 business days.',
    },
    {
        question: 'How much is shipping?',
        answer: 'Shipping rates are calculated at checkout based on your delivery location and print size.',
    },
    {
        question: 'Can I return an item?',
        answer: "Because prints are made to order, all sales are final unless your item arrives damaged or defective.",
    },
    {
        question: 'How do I contact the studio?',
        answer: "You can reach us anytime through the form on our Contact page or by emailing art.lilivm@email.com.",
    },
];

export default function FaqPage() {
    return (
        <>
            <section className="border-b border-atelier-border">
                <Container className="py-12 lg:py-20">
                    <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                        FAQ
                    </p>
                    <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-5xl">
                        Shop policies.
                    </h1>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-atelier-muted">
                        These answers are editable placeholders for the
                        portfolio build. Replace them with real studio policies
                        before launch.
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
