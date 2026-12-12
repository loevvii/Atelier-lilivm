export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
    return (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: count }, (_, index) => (
                <div key={index} className="animate-pulse">
                    <div className="aspect-[4/5] border border-atelier-border bg-atelier-surface" />
                    <div className="mt-4 h-3 w-1/3 bg-atelier-surface" />
                    <div className="mt-2 h-4 w-2/3 bg-atelier-surface" />
                </div>
            ))}
        </div>
    );
}
