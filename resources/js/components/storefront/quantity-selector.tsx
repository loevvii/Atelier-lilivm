import { useEffect, useState } from 'react';

type QuantitySelectorProps = {
    value: number;
    max: number;
    onChange: (value: number) => void;
    disabled?: boolean;
};

export function QuantitySelector({
    value,
    max,
    onChange,
    disabled = false,
}: QuantitySelectorProps) {
    const effectiveMax = Math.max(max, 1);
    const [draft, setDraft] = useState(String(value));

    useEffect(() => {
        setDraft(String(value));
    }, [value]);

    const currentValue = (): number => {
        const parsed = Number(draft);

        if (!Number.isFinite(parsed)) {
            return value;
        }

        return Math.min(
            Math.max(Math.trunc(parsed), 1),
            effectiveMax,
        );
    };

    const commitDraft = () => {
        const next = currentValue();

        onChange(next);
        setDraft(String(next));
    };

    return (
        <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-atelier-muted">
                Quantity
            </p>
            <div className="mt-3 inline-flex items-center border border-atelier-border">
                <button
                    type="button"
                    onClick={() => onChange(Math.max(1, currentValue() - 1))}
                    disabled={disabled || value <= 1}
                    aria-label="Decrease quantity"
                    className="inline-flex h-10 w-10 items-center justify-center text-lg text-atelier-ink transition-colors hover:bg-atelier-surface disabled:cursor-not-allowed disabled:opacity-40"
                >
                    −
                </button>
                <input
                    type="text"
                    inputMode="numeric"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onBlur={commitDraft}
                    onFocus={(event) => event.currentTarget.select()}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                            event.preventDefault();
                            commitDraft();
                            event.currentTarget.blur();
                        }

                        if (event.key === 'Escape') {
                            setDraft(String(value));
                            event.currentTarget.blur();
                        }
                    }}
                    disabled={disabled}
                    aria-label="Quantity"
                    className="h-10 w-12 border-x border-atelier-border bg-transparent text-center text-sm text-atelier-ink outline-none disabled:cursor-not-allowed disabled:opacity-40"
                />
                <button
                    type="button"
                    onClick={() =>
                        onChange(
                            Math.min(effectiveMax, currentValue() + 1),
                        )
                    }
                    disabled={disabled || value >= effectiveMax}
                    aria-label="Increase quantity"
                    className="inline-flex h-10 w-10 items-center justify-center text-lg text-atelier-ink transition-colors hover:bg-atelier-surface disabled:cursor-not-allowed disabled:opacity-40"
                >
                    +
                </button>
            </div>
        </div>
    );
}
