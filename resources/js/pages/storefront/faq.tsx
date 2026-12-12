import { Head } from '@inertiajs/react';
import { PlaceholderPanel } from '@/components/storefront/placeholder-panel';

export default function Faq() {
    return (
        <>
            <Head title="FAQ" />

            <div className="mx-auto max-w-4xl px-6 py-12">
                <PlaceholderPanel
                    title="FAQ & shop policies"
                    description="Please refer to the sections below for information about our shipping, returns, and product-care policies before sending an email."
                >
                    <div className="space-y-3">
                        <details className="rounded-xl border border-[#e2d9cb] p-5">
                            <summary className="cursor-pointer font-medium text-[#2f2a24]">
                                How are prints shipped?
                            </summary>
                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                <b>Packaging:</b> Prints up to{' '}
                                <b>[e.g., 11×14 inches / A3]</b> are sealed in a
                                protective archival sleeve and shipped flat in a
                                rigid, bend-resistant mailer. Larger prints are
                                wrapped in acid-free tissue paper and shipped in
                                heavy-duty reinforced cardboard tubes.
                            </p>
                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                <b>Dispatch Time:</b> All prints are made to
                                order. Please allow <b>[3–5 business days]</b>{' '}
                                for printing, quality inspection, and careful
                                packing before your order ships.
                            </p>
                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                <b>Carriers & Delivery:</b> Orders are shipped
                                via{' '}
                                <b>
                                    [USPS / Royal Mail / DHL / FedEx / your
                                    carrier].
                                </b>{' '}
                                Standard domestic delivery typically takes{' '}
                                <b>[3–7 business days]</b> after dispatch, while
                                international orders take{' '}
                                <b>[7–21 business days]</b> depending on
                                destination and customs processing.
                            </p>
                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                <b>Tracking:</b> As soon as your order leaves
                                the studio, you will receive a shipping
                                confirmation email containing your tracking
                                number and a direct link to monitor your
                                delivery's progress.
                            </p>
                        </details>
                        <details className="rounded-xl border border-[#e2d9cb] p-5">
                            <summary className="cursor-pointer font-medium text-[#2f2a24]">
                                Do you accept returns?
                            </summary>
                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                <b>Returns & Exchanges:</b> Because every print
                                is custom-made to order just for you, we cannot
                                accept returns or exchanges for change of mind
                                or incorrect size selection. However, your
                                satisfaction is guaranteed, and we will gladly
                                make things right if there is an issue with your
                                order:
                            </p>
                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                <b>Damaged or Defective Prints:</b> If your
                                print arrives damaged in transit or has a
                                printing defect, please contact us at{' '}
                                <b>arts.loevvi@gmail.com</b> within{' '}
                                <b>[7–14 days]</b> of delivery. Include your
                                order number along with clear photos of the
                                damage to both the print and the outer
                                packaging, and we will send a free replacement
                                or issue a full refund.
                            </p>
                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                <b>Lost Packages:</b> If your tracking shows no
                                movement for more than{' '}
                                <b>
                                    [10 business days](domestic) or [21 business
                                    days](international)
                                </b>
                                , reach out to us and we will arrange a
                                replacement shipment.
                            </p>
                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                <b>Order Cancellations:</b> Need to cancel or
                                change your order? Contact us within{' '}
                                <b>[24 hours]</b> of placing your order before
                                printing begins. Once production starts, orders
                                can no longer be canceled.
                            </p>
                        </details>
                        <details className="rounded-xl border border-[#e2d9cb] p-5">
                            <summary className="cursor-pointer font-medium text-[#2f2a24]">
                                How should I care for enamel pins?
                            </summary>
                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                <b>Cleaning:</b> Gently wipe away fingerprints,
                                dust, or smudges using a soft, dry microfiber
                                cloth (like the kind used for eyeglasses). Avoid
                                water, harsh chemical cleaners, or abrasive
                                fabrics, as moisture and solvents can tarnish
                                the metal plating or dull the enamel finish.
                            </p>

                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                <b>Wearing & Security:</b> If you wear your pins
                                on jackets, backpacks, or lanyards, consider
                                upgrading the standard rubber clutches to
                                locking pin backs (metal clasp or hex-screw
                                locks) so they don't fall off during daily wear.
                            </p>
                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                <b>Storage & Display:</b> Store or display your
                                collection on a corkboard, fabric banner, or
                                felt-lined display case away from direct
                                sunlight—prolonged UV exposure can cause enamel
                                colors to fade over time. Avoid tossing loose
                                pins into a drawer or pouch together, as the
                                metal edges can scratch the enamel faces.
                            </p>
                            <p className="mt-3 text-sm leading-6 text-[#6f6558]">
                                <b>Moisture & Chemicals:</b> Remove pins from
                                clothing before washing, and avoid spraying
                                perfume, hairspray, or harsh chemicals directly
                                onto the metal plating.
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
