import { Link } from '@/spa/router';
import type { ApiOrder } from '@/spa/types';
import { formatDate, formatLabel, formatPrice } from '@/lib/format';

export function OrderRow({ order }: { order: ApiOrder }) {
    const itemCount =
        order.items_count ??
        order.items?.reduce((count, item) => count + item.quantity, 0) ??
        0;

    return (
        <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                    <p className="text-sm font-medium text-atelier-ink">
                        {order.order_number}
                    </p>
                    <span className="border border-atelier-border px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-atelier-muted">
                        {formatLabel(order.status)}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-atelier-muted">
                        Simulated
                    </span>
                </div>
                <p className="mt-2 text-xs text-atelier-muted">
                    {formatDate(order.created_at)} · {itemCount}{' '}
                    {itemCount === 1 ? 'item' : 'items'}
                </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 sm:justify-end">
                <p className="text-sm text-atelier-ink">
                    {formatPrice(order.total)}
                </p>
                <Link
                    to={`/account/orders/${order.order_number}`}
                    className="rounded-[2px] border border-atelier-ink px-4 py-2 text-[10px] uppercase tracking-[0.14em] text-atelier-ink transition-colors hover:bg-atelier-ink hover:text-atelier-bg"
                >
                    View order
                </Link>
            </div>
        </div>
    );
}
