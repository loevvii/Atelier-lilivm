type EmptyStateProps = {
    title: string;
    description?: string;
    action?: {
        label: string;
        onClick: () => void;
    };
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
    return (
        <div className="border border-atelier-border bg-atelier-surface px-6 py-16 text-center">
            <h2 className="text-xl font-medium text-atelier-ink">{title}</h2>
            {description ? (
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-atelier-muted">
                    {description}
                </p>
            ) : null}
            {action ? (
                <button
                    type="button"
                    onClick={action.onClick}
                    className="mt-6 rounded-[2px] border border-atelier-ink px-5 py-2.5 text-sm text-atelier-ink transition-colors hover:bg-atelier-ink hover:text-atelier-bg"
                >
                    {action.label}
                </button>
            ) : null}
        </div>
    );
}
