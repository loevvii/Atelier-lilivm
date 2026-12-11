import { cn } from '@/lib/utils';

type CheckoutFieldProps = {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    required?: boolean;
    type?: string;
    autoComplete?: string;
    placeholder?: string;
    multiline?: boolean;
    rows?: number;
    maxLength?: number;
    hint?: string;
    className?: string;
};

export function CheckoutField({
    id,
    label,
    value,
    onChange,
    error,
    required = false,
    type = 'text',
    autoComplete,
    placeholder,
    multiline = false,
    rows = 3,
    maxLength,
    hint,
    className,
}: CheckoutFieldProps) {
    const describedBy = error ? `${id}-error` : undefined;
    const fieldClasses = cn(
        'mt-2 w-full rounded-[2px] border bg-atelier-bg px-3 text-sm text-atelier-ink outline-none placeholder:text-atelier-muted focus:border-atelier-ink',
        error ? 'border-[#b06a54]' : 'border-atelier-border',
        multiline ? 'min-h-28 py-3' : 'h-11',
    );

    return (
        <div className={className}>
            <label
                htmlFor={id}
                className="text-[11px] uppercase tracking-[0.16em] text-atelier-muted"
            >
                {label}
                {required ? (
                    <span aria-hidden="true" className="ml-1 text-atelier-ink">
                        *
                    </span>
                ) : null}
            </label>

            {multiline ? (
                <textarea
                    id={id}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    required={required}
                    aria-invalid={Boolean(error)}
                    aria-describedby={describedBy}
                    placeholder={placeholder}
                    rows={rows}
                    maxLength={maxLength}
                    className={fieldClasses}
                />
            ) : (
                <input
                    id={id}
                    type={type}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    required={required}
                    autoComplete={autoComplete}
                    aria-invalid={Boolean(error)}
                    aria-describedby={describedBy}
                    placeholder={placeholder}
                    maxLength={maxLength}
                    inputMode={type === 'tel' ? 'tel' : undefined}
                    className={fieldClasses}
                />
            )}

            {error ? (
                <p
                    id={`${id}-error`}
                    className="mt-1.5 text-xs leading-5 text-[#8a4b3a]"
                >
                    {error}
                </p>
            ) : hint ? (
                <p className="mt-1.5 text-xs leading-5 text-atelier-muted">
                    {hint}
                </p>
            ) : null}
        </div>
    );
}
