import type { ReactNode } from 'react';
import { formatLabel } from '@/lib/format';
import { cn } from '@/lib/utils';

export const adminInputClass =
    'w-full border border-atelier-border bg-white px-3 py-2.5 text-sm text-atelier-ink outline-none transition-colors focus:border-atelier-ink disabled:bg-atelier-surface disabled:text-atelier-muted';

export const adminLabelClass =
    'block text-[11px] uppercase tracking-[0.14em] text-atelier-muted';

export function AdminPageHeader({
    eyebrow = 'Atelier operations',
    title,
    description,
    actions,
}: {
    eyebrow?: string;
    title: string;
    description?: string;
    actions?: ReactNode;
}) {
    return (
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-atelier-border pb-6">
            <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.2em] text-atelier-muted">
                    {eyebrow}
                </p>
                <h1 className="mt-2 text-3xl font-medium tracking-[-0.04em] text-atelier-ink sm:text-4xl">
                    {title}
                </h1>
                {description ? (
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-atelier-muted">
                        {description}
                    </p>
                ) : null}
            </div>
            {actions ? (
                <div className="flex flex-wrap items-center gap-3">
                    {actions}
                </div>
            ) : null}
        </div>
    );
}

export function AdminStatCard({
    label,
    value,
    hint,
    accent = false,
}: {
    label: string;
    value: string | number;
    hint?: string;
    accent?: boolean;
}) {
    return (
        <div
            className={cn(
                'border p-5',
                accent
                    ? 'border-atelier-ink bg-atelier-ink text-atelier-bg'
                    : 'border-atelier-border bg-atelier-surface',
            )}
        >
            <p
                className={cn(
                    'text-[10px] uppercase tracking-[0.16em]',
                    accent ? 'text-atelier-border' : 'text-atelier-muted',
                )}
            >
                {label}
            </p>
            <p className="mt-2 text-3xl font-medium tracking-[-0.04em]">
                {value}
            </p>
            {hint ? (
                <p
                    className={cn(
                        'mt-1 text-[11px]',
                        accent ? 'text-atelier-border' : 'text-atelier-muted',
                    )}
                >
                    {hint}
                </p>
            ) : null}
        </div>
    );
}

const statusStyles: Record<string, string> = {
    pending: 'border-[#d8c7a8] bg-[#f4ecdc] text-[#7a633d]',
    processing: 'border-[#c5d0d8] bg-[#eaf0f3] text-[#45616f]',
    shipped: 'border-[#c8cec3] bg-[#eef1ea] text-[#53624e]',
    delivered: 'border-[#c3d4c0] bg-[#e9f1e5] text-[#48633f]',
    cancelled: 'border-[#dec5bd] bg-[#f7ebe7] text-[#8a4b3a]',
    active: 'border-[#c3d4c0] bg-[#e9f1e5] text-[#48633f]',
    inactive: 'border-[#dcdcd5] bg-[#f0f0ec] text-[#77776f]',
    in_stock: 'border-[#c3d4c0] bg-[#e9f1e5] text-[#48633f]',
    low_stock: 'border-[#d8c7a8] bg-[#f4ecdc] text-[#7a633d]',
    out_of_stock: 'border-[#dec5bd] bg-[#f7ebe7] text-[#8a4b3a]',
};

export function AdminStatusBadge({ status }: { status: string }) {
    return (
        <span
            className={cn(
                'inline-flex border px-2.5 py-1 text-[10px] uppercase tracking-[0.12em]',
                statusStyles[status] ??
                    'border-atelier-border bg-atelier-bg text-atelier-muted',
            )}
        >
            {formatLabel(status)}
        </span>
    );
}

export function AdminErrorState({
    message,
    onRetry,
}: {
    message: string;
    onRetry?: () => void;
}) {
    return (
        <div className="mt-6 border border-[#dec5bd] bg-[#f7ebe7] px-5 py-5 text-sm text-[#8a4b3a]">
            <p>{message}</p>
            {onRetry ? (
                <button
                    type="button"
                    onClick={onRetry}
                    className="mt-3 rounded-[2px] border border-[#8a4b3a] px-3 py-2 text-[10px] uppercase tracking-[0.14em]"
                >
                    Try again
                </button>
            ) : null}
        </div>
    );
}

export function AdminEmptyState({
    title,
    description,
    action,
}: {
    title: string;
    description?: string;
    action?: ReactNode;
}) {
    return (
        <div className="mt-6 border border-atelier-border bg-atelier-surface px-6 py-12 text-center">
            <p className="text-sm font-medium text-atelier-ink">{title}</p>
            {description ? (
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-atelier-muted">
                    {description}
                </p>
            ) : null}
            {action ? <div className="mt-5">{action}</div> : null}
        </div>
    );
}

export function AdminLoading({ message = 'Loading…' }: { message?: string }) {
    return (
        <div className="mt-6 animate-pulse border border-atelier-border bg-atelier-surface px-6 py-12 text-center text-sm text-atelier-muted">
            {message}
        </div>
    );
}

export function AdminConfirmDialog({
    open,
    title,
    description,
    confirmLabel = 'Delete',
    busy = false,
    onConfirm,
    onCancel,
}: {
    open: boolean;
    title: string;
    description: string;
    confirmLabel?: string;
    busy?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}) {
    if (!open) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-atelier-ink/45 px-5"
            role="dialog"
            aria-modal="true"
            aria-label={title}
        >
            <div className="w-full max-w-md border border-atelier-border bg-atelier-bg p-6 shadow-lg">
                <h2 className="text-xl font-medium tracking-[-0.03em] text-atelier-ink">
                    {title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-atelier-muted">
                    {description}
                </p>
                <div className="mt-6 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={busy}
                        className="rounded-[2px] border border-atelier-border px-4 py-2 text-sm text-atelier-muted disabled:opacity-50"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={busy}
                        className="rounded-[2px] border border-[#8a4b3a] bg-[#8a4b3a] px-4 py-2 text-sm text-white disabled:opacity-50"
                    >
                        {busy ? 'Working…' : confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}
