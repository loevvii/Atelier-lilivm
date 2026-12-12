import { useState } from 'react';

type ProductGalleryProps = {
    images: string[];
    alt: string;
};

export function ProductGallery({ images, alt }: ProductGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeImage = images[activeIndex] ?? null;

    return (
        <div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] border border-atelier-border bg-atelier-surface">
                {activeImage ? (
                    <img
                        src={activeImage}
                        alt={alt}
                        decoding="async"
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center px-8 text-center text-[11px] tracking-[0.18em] text-atelier-muted uppercase">
                        Artwork image coming soon
                    </div>
                )}
            </div>

            {images.length > 1 ? (
                <div className="mt-3 flex gap-2 overflow-x-auto">
                    {images.map((image, index) => (
                        <button
                            key={`${image}-${index}`}
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            aria-label={`View image ${index + 1}`}
                            aria-pressed={index === activeIndex}
                            className={
                                index === activeIndex
                                    ? 'h-16 w-16 shrink-0 border border-atelier-ink p-0.5'
                                    : 'h-16 w-16 shrink-0 border border-atelier-border p-0.5 opacity-70 hover:opacity-100'
                            }
                        >
                            <img
                                src={image}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            ) : null}
        </div>
    );
}
