import { Head, Link } from '@inertiajs/react';
import { PlaceholderPanel } from '@/components/storefront/placeholder-panel';

export default function OrderConfirmation() {
    return (
        <>
            <Head title="Order confirmation" />

            <div className="mx-auto max-w-4xl px-6 py-12">
                <PlaceholderPanel
                    title="Order confirmation"
                    description="This page is a placeholder for the post-checkout confirmation screen. Display the order number, purchased items, shipping address, and total here."
                >
                    <div className="space-y-4 text-sm leading-6 text-[#6f6558]">
                        <div className="rounded-xl border border-dashed border-[#d9cfc0] p-6">
                            <p className="text-xs uppercase tracking-[0.2em] text-[#a08f79]">
                                Order number
                            </p>
                            <p className="mt-2 font-serif text-2xl text-[#2f2a24]">
                                AL-YYYYMMDD-XXXXXXXX
                            </p>
                            <p className="mt-2">
                                Replace with the `order_number` returned by{' '}
                                <code className="rounded bg-[#efe6d8] px-1.5 py-0.5">
                                    POST /api/checkout
                                </code>
                                .
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/orders"
                                className="rounded-full bg-[#2f2a24] px-5 py-2.5 text-sm text-[#f6f1e8]"
                            >
                                View order history
                            </Link>
                            <Link
                                href="/shop"
                                className="rounded-full border border-[#d9cfc0] px-5 py-2.5 text-sm text-[#6f6558]"
                            >
                                Back to the shop
                            </Link>
                        </div>
                    </div>
                </PlaceholderPanel>
            </div>
        </>
    );
}
