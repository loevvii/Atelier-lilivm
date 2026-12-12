import { Head } from '@inertiajs/react';
import { PlaceholderPanel } from '@/components/storefront/placeholder-panel';

export default function About() {
    return (
        <>
            <Head title="About the artist" />

            <div className="mx-auto max-w-4xl px-6 py-12">
                <PlaceholderPanel
                    title="About the artist"
                    description="Hi, I'm LILIVM, a digital artist specializing in illustrations and character design. I'm currently trying to make a living from my art and I hope you enjoy my work!"
                >
                    <div className="space-y-6 text-sm leading-7 text-[#6f6558]">
                        <section>
                            <h2 className="font-serif text-2xl text-[#2f2a24]">
                                The practice
                            </h2>
                            <p className="mt-2">
                                Usually uses digital mediums. Specifically Clip Studio Paint and Photoshop.
                            </p>
                        </section>
                        <section>
                            <h2 className="font-serif text-2xl text-[#2f2a24]">
                                The atelier
                            </h2>
                            <p className="mt-2">
                                My Bedroom.
                            </p>
                        </section>
                        <section>
                            <h2 className="font-serif text-2xl text-[#2f2a24]">
                                The collections
                            </h2>
                            <p className="mt-2">
                                We use High-quality paper and materials for our prints, stickers, and enamel pins. Each piece is carefully crafted to ensure the best quality for our customers.
                            </p>
                        </section>
                    </div>
                </PlaceholderPanel>
            </div>
        </>
    );
}
