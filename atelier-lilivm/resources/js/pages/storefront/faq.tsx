import { Head } from '@inertiajs/react';
import { PlaceholderPanel } from '@/components/storefront/placeholder-panel';

export default function Faq() {
    return (
        <>
            <Head title="FAQ & shop policies" />

            <div className="mx-auto max-w-4xl px-6 py-12">
                <PlaceholderPanel
                    title="FAQ & shop policies"
                    description="Editable shipping, returns, and product-care placeholders. Replace these answers with the artist's approved shop policies."
                >
                    <div className="space-y-3">
                        <details className="rounded-xl border border-[#e2d9cb] p-5">
                            <summary className="cursor-pointer font-medium text-[#2f2a24]">
                                How are prints shipped?
                            </summary>
                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                Shipping policy placeholder. Add packaging,
                                carrier, dispatch time, and tracking details.
                            </p>
                        </details>
                        <details className="rounded-xl border border-[#e2d9cb] p-5">
                            <summary className="cursor-pointer font-medium text-[#2f2a24]">
                                Do you accept returns?
                            </summary>
                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                Returns policy placeholder. Add eligibility,
                                timelines, and contact instructions.
                            </p>
                        </details>
                        <details className="rounded-xl border border-[#e2d9cb] p-5">
                            <summary className="cursor-pointer font-medium text-[#2f2a24]">
                                How should I care for enamel pins?
                            </summary>
                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                Product-care placeholder. Add care guidance for
                                prints, stickers, and enamel pins.
                            </p>
                        </details>
                        <details className="rounded-xl border border-[#e2d9cb] p-5">
                            <summary className="cursor-pointer font-medium text-[#2f2a24]">
                                Are commissions open?
                            </summary>
                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                Commission policy placeholder. Add availability,
                                pricing approach, and turnaround expectations.
                            </p>
                        </details>
                    </div>
                </PlaceholderPanel>
            </div>
        </>
    );
}
