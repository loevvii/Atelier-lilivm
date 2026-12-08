import { Head, Link } from '@inertiajs/react';
import { PlaceholderPanel } from '@/components/storefront/placeholder-panel';

export default function Cart() {
    return (
        <>
            <Head title="Cart" />

            <div className="mx-auto max-w-4xl px-6 py-12">
                <PlaceholderPanel
                    title="Your cart"
                    description="This local page is a shell for the cart UI. The real cart is provided by the authenticated API and supports adding products, changing quantities, and removing items."
                >
                    <div className="space-y-4 text-sm leading-6 text-[#6f6558]">
                        <p className="font-medium text-[#2f2a24]">
                            API endpoints
                        </p>
                        <ul className="space-y-2">
                            <li>
                                <code className="rounded bg-[#efe6d8] px-1.5 py-0.5">
                                    GET /api/cart
                                </code>{' '}
                                — read the cart and totals
                            </li>
                            <li>
                                <code className="rounded bg-[#efe6d8] px-1.5 py-0.5">
                                    POST /api/cart/items
                                </code>{' '}
                                — add a product
                            </li>
                            <li>
                                <code className="rounded bg-[#efe6d8] px-1.5 py-0.5">
                                    PATCH /api/cart/items/{'{item}'}
                                </code>{' '}
                                — change a quantity
                            </li>
                            <li>
                                <code className="rounded bg-[#efe6d8] px-1.5 py-0.5">
                                    DELETE /api/cart/items/{'{item}'}
                                </code>{' '}
                                — remove an item
                            </li>
                        </ul>

                        <div className="rounded-xl bg-[#efe6d8] p-4">
                            <p className="text-xs uppercase tracking-[0.2em] text-[#a08f79]">
                                Example payload
                            </p>
                            <pre className="mt-2 overflow-x-auto text-xs text-[#2f2a24]">{`{
  "product_id": 1,
  "quantity": 2
}`}</pre>
                        </div>

                        <p>
                            Connect the UI to these endpoints with a Sanctum
                            bearer token. Stock and prices are validated on the
                            server.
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
