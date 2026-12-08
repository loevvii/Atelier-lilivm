import { Head, Link } from '@inertiajs/react';
import { PlaceholderPanel } from '@/components/storefront/placeholder-panel';

export default function Orders() {
    return (
        <>
            <Head title="Order history" />

            <div className="mx-auto max-w-4xl px-6 py-12">
                <PlaceholderPanel
                    title="Order history"
                    description="This local page is a placeholder for the customer order history. The API returns only the authenticated customer's orders."
                >
                    <div className="space-y-4 text-sm leading-6 text-[#6f6558]">
                        <ul className="space-y-2">
                            <li>
                                <code className="rounded bg-[#efe6d8] px-1.5 py-0.5">
                                    GET /api/orders
                                </code>{' '}
                                — paginated order history
                            </li>
                            <li>
                                <code className="rounded bg-[#efe6d8] px-1.5 py-0.5">
                                    GET /api/orders/{'{order}'}
                                </code>{' '}
                                — one order with item snapshots
                            </li>
                        </ul>

                        <p>
                            The API enforces ownership: requesting another
                            customer's order returns a 404. Administrators use
                            the separate{' '}
                            <code className="rounded bg-[#efe6d8] px-1.5 py-0.5">
                                /api/admin/orders
                            </code>{' '}
                            endpoints.
                        </p>

                        <Link
                            href="/shop"
                            className="inline-block rounded-full bg-[#2f2a24] px-5 py-2.5 text-sm text-[#f6f1e8]"
                        >
                            Continue shopping
                        </Link>
                    </div>
                </PlaceholderPanel>
            </div>
        </>
    );
}
