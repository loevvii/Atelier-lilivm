export type StorefrontLink = {
    label: string;
    href: string;
};

export type StorefrontContent = {
    hero: {
        eyebrow: string;
        heading: string;
        description: string;
        primaryCta: StorefrontLink;
        secondaryCta: StorefrontLink;
        image: string;
        imageAlt: string;
    };
    selectedWorks: {
        eyebrow: string;
        title: string;
        action: StorefrontLink;
    };
    categories: {
        eyebrow: string;
        title: string;
    };
    artist: {
        eyebrow: string;
        title: string;
        body: string;
        image: string | null;
        imageAlt: string;
        action: StorefrontLink;
    };
};

/**
 * Storefront order used by the homepage category grid.
 * Extra categories returned by the API are appended alphabetically.
 */
export const preferredCategoryOrder: readonly string[] = [
    'art-prints',
    'stickers',
    'enamel-pins',
];

/**
 * Editable homepage copy. Product and category data comes from the API;
 * this file holds only placeholder storefront copy.
 */
export const storefrontContent: StorefrontContent = {
    hero: {
        eyebrow: 'Prints, stickers, and enamel pins',
        heading: 'Atelier',
        description:
            'Here you will find a selection of prints, stickers, and small pins created by me.',
        primaryCta: {
            label: 'Shop the collection',
            href: '/shop',
        },
        secondaryCta: {
            label: 'About the artist',
            href: '/about',
        },
        image: '/images/homepage/hero.png',
        imageAlt: 'Featured artwork',
    },
    selectedWorks: {
        eyebrow: 'Selected works',
        title: 'New & noteworthy',
        action: {
            label: 'View all works',
            href: '/shop',
        },
    },
    categories: {
        eyebrow: 'Browse',
        title: 'Product categories',
    },
    artist: {
        eyebrow: 'The artist',
        title: 'A note from the atelier',
        body: 'A Freelance artist trying to earn a living through my artworks. Currently open for commissions.',
        image: '/images/homepage/profile.png',
        imageAlt: 'Artist portrait placeholder',
        action: {
            label: "Read the artist's story",
            href: '/about',
        },
    },
};
