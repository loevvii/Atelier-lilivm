import { Head, Link } from '@inertiajs/react';
import { PlaceholderPanel } from '@/components/storefront/placeholder-panel';

export default function Checkout() {
    return (
        <>
            <Head title="Checkout" />

            <div className="mx-auto max-w-4xl px-6 py-12">
                <PlaceholderPanel
                    title="Checkout"
                    description="This is a placeholder for the checkout form. Checkout is simulated for the portfolio build; no payment gateway is connected."
                >
                    <div className="space-y-4 text-sm leading-6 text-[#6f6558]">
                        <p>
                            The backend endpoint is{' '}
                            <code className="rounded bg-[#efe6d8] px-1.5 py-0.5">
                                POST /api/checkout
                            </code>
                            . It requires authentication and a shipping address.
                        </p>

                        <div className="rounded-xl bg-[#efe6d8] p-4">
                            <p className="text-xs uppercase tracking-[0.2em] text-[#a08f79]">
                                Example payload
                            </p>
                            <pre className="mt-2 overflow-x-auto text-xs text-[#2f2a24]">{`{
  "shipping_address": "123 Gallery Street, Manila"
}`}</pre>
                        </div>

                        <ul className="list-disc space-y-1 pl-5">
                            <li>Prices and totals are recalculated on the backend.</li>
                            <li>Product and price snapshots are stored on the order.</li>
                            <li>Stock is locked, checked, and deducted in a transaction.</li>
                            <li>The cart is cleared only after a successful order.</li>
                        </ul>

                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/cart"
                                className="rounded-full border border-[#d9cfc0] px-5 py-2.5 text-sm text-[#6f6558]"
                            >
                                Back to cart
                            </Link>
                            <Link
                                href="/orders"
                                className="rounded-full bg-[#2f2a24] px-5 py-2.5 text-sm text-[#f6f1e8]"
                            >
                                View orders
                            </Link>
                        </div>
                    </div>
                </PlaceholderPanel>
            </div>
        </>
    );
}
