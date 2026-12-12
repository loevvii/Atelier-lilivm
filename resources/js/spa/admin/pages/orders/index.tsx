import { useEffect, useState, type FormEvent } from 'react';
import { formatDate, formatLabel, formatPrice } from '@/lib/format';
import { Link } from '@/spa/router';
import { Pagination } from '@/spa/components/pagination';
import {
    AdminEmptyState,
    AdminErrorState,
    AdminLoading,
    AdminPageHeader,
    AdminStatusBadge,
    adminInputClass,
} from '@/spa/admin/components/admin-ui';
import { ORDER_STATUSES, type AdminOrderQuery } from '@/spa/admin/types';
import { getAdminOrders } from '@/spa/services/admin';
import type { ApiOrder, Paginated } from '@/spa/types';

type FilterForm = {
    search: string;
    status: string;
    sort: 'newest' | 'oldest';
};

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<Paginated<ApiOrder> | null>(null);
    const [filters, setFilters] = useState<AdminOrderQuery>({
        page: 1,
        per_page: 15,
        sort: 'newest',
    });
    const [filterForm, setFilterForm] = useState<FilterForm>({
        search: '',
        status: '',
        sort: 'newest',
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        let active = true;

        setLoading(true);
        setError(null);

        getAdminOrders(filters)
            .then((data) => {
                if (active) {
                    setOrders(data);
                }
            })
            .catch((requestError: unknown) => {
                if (active) {
                    setOrders(null);
                    setError(
                        requestError instanceof Error
                            ? requestError.message
                            : 'Unable to load orders.',
                    );
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, [filters, refreshKey]);

    const applyFilters = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setFilters({
            search: filterForm.search.trim() || undefined,
            status: filterForm.status || undefined,
            sort: filterForm.sort,
            page: 1,
            per_page: 15,
        });
    };

    const resetFilters = () => {
        setFilterForm({ search: '', status: '', sort: 'newest' });
        setFilters({ page: 1, per_page: 15, sort: 'newest' });
    };

    const rows = orders?.data ?? [];

    return (
        <>
            <AdminPageHeader
                eyebrow="Operations"
                title="Orders"
                description="Review customer orders, saved item snapshots, delivery details, and the simulated status lifecycle."
            />

            <form
                onSubmit={applyFilters}
                className="mt-6 grid gap-3 border border-atelier-border bg-atelier-surface p-4 md:grid-cols-2 xl:grid-cols-4"
            >
                <input
                    type="search"
                    value={filterForm.search}
                    onChange={(event) =>
                        setFilterForm((current) => ({
                            ...current,
                            search: event.target.value,
                        }))
                    }
                    placeholder="Search order number or customer"
                    aria-label="Search orders"
                    className={adminInputClass}
                />
                <select
                    value={filterForm.status}
                    onChange={(event) =>
                        setFilterForm((current) => ({
                            ...current,
                            status: event.target.value,
                        }))
                    }
                    aria-label="Filter orders by status"
                    className={adminInputClass}
                >
                    <option value="">All statuses</option>
                    {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                            {formatLabel(status)}
                        </option>
                    ))}
                </select>
                <select
                    value={filterForm.sort}
                    onChange={(event) =>
                        setFilterForm((current) => ({
                            ...current,
                            sort: event.target.value as 'newest' | 'oldest',
                        }))
                    }
                    aria-label="Sort orders"
                    className={adminInputClass}
                >
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                </select>
                <div className="flex gap-2">
                    <button
                        type="submit"
                        className="flex-1 rounded-[2px] border border-atelier-ink bg-atelier-ink px-4 py-2.5 text-sm text-atelier-bg"
                    >
                        Apply
                    </button>
                    <button
                        type="button"
                        onClick={resetFilters}
                        className="rounded-[2px] border border-atelier-border px-4 py-2.5 text-sm text-atelier-muted"
                    >
                        Reset
                    </button>
                </div>
            </form>

            {loading && !orders ? (
                <AdminLoading message="Loading orders…" />
            ) : error ? (
                <AdminErrorState
                    message={error}
                    onRetry={() => setRefreshKey((key) => key + 1)}
                />
            ) : rows.length === 0 ? (
                <AdminEmptyState
                    title="No orders found"
                    description="Orders will appear here after customers complete the simulated checkout."
                />
            ) : (
                <>
                    <div className="mt-6 overflow-x-auto border border-atelier-border bg-atelier-surface">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-atelier-border text-[10px] tracking-[0.14em] text-atelier-muted uppercase">
                                <tr>
                                    <th className="px-4 py-3">Order</th>
                                    <th className="px-4 py-3">Customer</th>
                                    <th className="px-4 py-3">Placed</th>
                                    <th className="px-4 py-3 text-right">
                                        Items
                                    </th>
                                    <th className="px-4 py-3 text-right">
                                        Total
                                    </th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3 text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-atelier-border">
                                {rows.map((order) => (
                                    <tr key={order.id}>
                                        <td className="px-4 py-4 font-medium">
                                            {order.order_number}
                                        </td>
                                        <td className="px-4 py-4">
                                            <p>
                                                {order.user?.name ?? 'Unknown'}
                                            </p>
                                            <p className="text-[11px] text-atelier-muted">
                                                {order.user?.email}
                                            </p>
                                        </td>
                                        <td className="px-4 py-4 text-[11px] text-atelier-muted">
                                            {formatDate(order.created_at)}
                                        </td>
                                        <td className="px-4 py-4 text-right">
                                            {order.items_count ??
                                                order.items?.length ??
                                                0}
                                        </td>
                                        <td className="px-4 py-4 text-right">
                                            {formatPrice(order.total)}
                                        </td>
                                        <td className="px-4 py-4">
                                            <AdminStatusBadge
                                                status={order.status}
                                            />
                                        </td>
                                        <td className="px-4 py-4 text-right">
                                            <Link
                                                to={`/admin/orders/${order.order_number}`}
                                                className="text-[10px] tracking-[0.14em] text-atelier-muted uppercase hover:text-atelier-ink"
                                            >
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <Pagination
                        page={orders?.meta.current_page ?? 1}
                        lastPage={orders?.meta.last_page ?? 1}
                        onPageChange={(page) =>
                            setFilters((current) => ({ ...current, page }))
                        }
                    />
                </>
            )}
        </>
    );
}
