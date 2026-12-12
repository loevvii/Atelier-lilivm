import { Head } from '@inertiajs/react';
import { PlaceholderPanel } from '@/components/storefront/placeholder-panel';

export default function About() {
    return (
        <>
            <Head title="About the artist" />

            <div className="mx-auto max-w-4xl px-6 py-12">
                <PlaceholderPanel
                    title="About the artist"
                    description="Editable artist biography placeholder. Replace this text with approved background information, the artist's process, and studio notes."
                >
                    <div className="space-y-6 text-sm leading-7 text-[#6f6558]">
                        <section>
                            <h2 className="font-serif text-2xl text-[#2f2a24]">
                                The practice
                            </h2>
                            <p className="mt-2">
                                Placeholder paragraph about the artist's work,
                                materials, and recurring themes. Do not publish
                                invented personal details.
                            </p>
                        </section>
                        <section>
                            <h2 className="font-serif text-2xl text-[#2f2a24]">
                                The atelier
                            </h2>
                            <p className="mt-2">
                                Placeholder paragraph about where the work is
                                made and how small-batch pieces are prepared and
                                packed.
                            </p>
                        </section>
                        <section>
                            <h2 className="font-serif text-2xl text-[#2f2a24]">
                                The collections
                            </h2>
                            <p className="mt-2">
                                Placeholder paragraph describing the art print,
                                sticker, and enamel pin collections. Replace with
                                the artist's own words.
                            </p>
                        </section>
                    </div>
                </PlaceholderPanel>
            </div>
        </>
    );
}
