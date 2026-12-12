import { Head } from '@inertiajs/react';
import { PlaceholderPanel } from '@/components/storefront/placeholder-panel';

export default function Contact() {
    return (
        <>
            <Head title="Contact" />

            <div className="mx-auto max-w-4xl px-6 py-12">
                <PlaceholderPanel
                    title="Contact"
                    description="Editable contact details placeholder. Add the artist's approved email address, social profiles, and any studio-visit or commission contact policy."
                >
                    <div className="grid gap-4 text-sm leading-6 text-[#6f6558] md:grid-cols-3">
                        <div className="rounded-xl border border-[#e2d9cb] p-5">
                            <p className="text-xs tracking-[0.2em] text-[#a08f79] uppercase">
                                Email
                            </p>
                            <p className="mt-2 text-[#2f2a24]">
                                hello@example.com
                            </p>
                            <p className="mt-1 text-xs">
                                Replace with the approved contact address.
                            </p>
                        </div>
                        <div className="rounded-xl border border-[#e2d9cb] p-5">
                            <p className="text-xs tracking-[0.2em] text-[#a08f79] uppercase">
                                Social
                            </p>
                            <p className="mt-2 text-[#2f2a24]">@placeholder</p>
                            <p className="mt-1 text-xs">
                                Add the artist's social profile links.
                            </p>
                        </div>
                        <div className="rounded-xl border border-[#e2d9cb] p-5">
                            <p className="text-xs tracking-[0.2em] text-[#a08f79] uppercase">
                                Commissions
                            </p>
                            <p className="mt-2 text-[#2f2a24]">
                                Status placeholder
                            </p>
                            <p className="mt-1 text-xs">
                                Add commission availability and response times.
                            </p>
                        </div>
                    </div>
                </PlaceholderPanel>
            </div>
        </>
    );
}
