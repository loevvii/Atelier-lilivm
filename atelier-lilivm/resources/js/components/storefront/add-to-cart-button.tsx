type AddToCartButtonProps = {
    disabled?: boolean;
    onAdd: () => void;
    label?: string;
};

export function AddToCartButton({
    disabled = false,
    onAdd,
    label = 'Add to cart',
}: AddToCartButtonProps) {
    return (
        <button
            type="button"
            onClick={onAdd}
            disabled={disabled}
            className="w-full rounded-[2px] border border-atelier-ink bg-atelier-ink px-6 py-3 text-sm text-atelier-bg transition-colors hover:bg-atelier-bg hover:text-atelier-ink disabled:cursor-not-allowed disabled:border-atelier-border disabled:bg-atelier-surface disabled:text-atelier-muted"
        >
            {label}
        </button>
    );
}
