export function Pagination({
    page,
    lastPage,
    onPageChange,
}: {
    page: number;
    lastPage: number;
    onPageChange: (page: number) => void;
}) {
    if (lastPage <= 1) {
        return null;
    }

    return (
        <div className="mt-10 flex items-center justify-between border-t border-atelier-border pt-5 text-sm text-atelier-muted">
            <button
                type="button"
                onClick={() => onPageChange(page - 1)}
                disabled={page <= 1}
                className="rounded-[2px] border border-atelier-border px-4 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors hover:border-atelier-ink hover:text-atelier-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
                Previous
            </button>
            <span className="text-[11px] uppercase tracking-[0.14em]">
                Page {page} of {lastPage}
            </span>
            <button
                type="button"
                onClick={() => onPageChange(page + 1)}
                disabled={page >= lastPage}
                className="rounded-[2px] border border-atelier-border px-4 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors hover:border-atelier-ink hover:text-atelier-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
                Next
            </button>
        </div>
    );
}
