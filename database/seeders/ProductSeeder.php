<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;
use RuntimeException;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $legacyProductSlugs = [
            'vergiss-poster',
            'mechanical-keyboard',
            'wireless-mouse',
            'classic-hoodie',
            'canvas-backpack',
            'ceramic-coffee-mug',
            'desk-lamp',
            'gaming-controller',
            'gaming-mouse-pad',
        ];

        Product::query()->whereIn('slug', $legacyProductSlugs)->delete();

        $featuredSlugs = [
            'moonlit-reverie-enamel-pin',
            'little-star-enamel-pin',
            'dreamscape-enamel-pin',
            'midnight-garden-enamel-pin',
            'soft-cloud-club-matte-sticker',
            'honeyed-afternoon-holographic-sticker',
        ];

        /** @var array<int, array<string, mixed>> $products */
        $products = [
            [
                'category' => 'art-prints',
                'name' => 'I Miss You — A4 Art Print',
                'slug' => 'i-miss-you-a4-art-print',
                'image' => 'static:images/products/prints/i miss you.jpg',
                'description' => 'An A4 art print of Vergiss with Lune.',
                'product_type' => Product::TYPE_ART_PRINT,
                'price' => 850.00,
                'stock' => 24,
            ],
            [
                'category' => 'art-prints',
                'name' => 'boquet — A4 Art Print',
                'slug' => 'boquet-a4-art-print',
                'image' => 'static:images/products/prints/lissia_boquet.png',
                'description' => 'An A4 art print of Lissia.',
                'product_type' => Product::TYPE_ART_PRINT,
                'price' => 850.00,
                'stock' => 18,
            ],
            [
                'category' => 'art-prints',
                'name' => 'LOVE — A3 Art Print',
                'slug' => 'love-a3-art-print',
                'image' => 'static:images/products/prints/LOVE.png',
                'description' => 'An A3 art print of Vergiss.',
                'product_type' => Product::TYPE_ART_PRINT,
                'price' => 1200.00,
                'stock' => 15,
            ],
            [
                'category' => 'art-prints',
                'name' => 'mina — A5 Art Print',
                'slug' => 'mina-a5-art-print',
                'image' => 'static:images/products/prints/minaphone.png',
                'description' => 'A small A5 art print featuring mina from deadlock.',
                'product_type' => Product::TYPE_ART_PRINT,
                'price' => 550.00,
                'stock' => 30,
            ],
            [
                'category' => 'art-prints',
                'name' => 'Sariah — A3 Art Print',
                'slug' => 'sariah-a3-art-print',
                'image' => 'static:images/products/prints/sariah.jpg',
                'description' => 'A print of sariah.',
                'product_type' => Product::TYPE_ART_PRINT,
                'price' => 1200.00,
                'stock' => 12,
            ],
            [
                'category' => 'stickers',
                'name' => 'Celestial Bloom — Sticker',
                'slug' => 'celestial-bloom-sticker',
                'description' => 'A placeholder die-cut sticker with a celestial bloom design.',
                'product_type' => Product::TYPE_STICKER,
                'price' => 180.00,
                'stock' => 60,
            ],
            [
                'category' => 'stickers',
                'name' => 'Little Star Collection — Sticker Sheet',
                'slug' => 'little-star-collection-sticker-sheet',
                'description' => 'A placeholder sticker sheet of small stars and companion details.',
                'product_type' => Product::TYPE_STICKER,
                'price' => 280.00,
                'stock' => 40,
            ],
            [
                'category' => 'stickers',
                'name' => 'Midnight Garden — Sticker Sheet',
                'slug' => 'midnight-garden-sticker-sheet',
                'description' => 'A placeholder sticker sheet inspired by a garden after dark.',
                'product_type' => Product::TYPE_STICKER,
                'price' => 280.00,
                'stock' => 35,
            ],
            [
                'category' => 'stickers',
                'name' => 'Honeyed Afternoon — Holographic Sticker',
                'slug' => 'honeyed-afternoon-holographic-sticker',
                'description' => 'A placeholder holographic sticker with a warm afternoon palette.',
                'product_type' => Product::TYPE_STICKER,
                'price' => 220.00,
                'stock' => 45,
            ],
            [
                'category' => 'stickers',
                'name' => 'Soft Cloud Club — Matte Sticker',
                'slug' => 'soft-cloud-club-matte-sticker',
                'description' => 'A placeholder matte sticker from the Soft Cloud Club series.',
                'product_type' => Product::TYPE_STICKER,
                'price' => 180.00,
                'stock' => 50,
            ],
            [
                'category' => 'enamel-pins',
                'name' => 'Midnight Garden — Enamel Pin',
                'slug' => 'midnight-garden-enamel-pin',
                'description' => 'A placeholder hard enamel pin inspired by a midnight garden.',
                'product_type' => Product::TYPE_PIN,
                'price' => 380.00,
                'stock' => 25,
            ],
            [
                'category' => 'enamel-pins',
                'name' => 'Dreamscape — Enamel Pin',
                'slug' => 'dreamscape-enamel-pin',
                'description' => 'A placeholder hard enamel pin with a dreamscape motif.',
                'product_type' => Product::TYPE_PIN,
                'price' => 380.00,
                'stock' => 20,
            ],
            [
                'category' => 'enamel-pins',
                'name' => 'Little Star — Enamel Pin',
                'slug' => 'little-star-enamel-pin',
                'description' => 'A placeholder hard enamel pin featuring a small star.',
                'product_type' => Product::TYPE_PIN,
                'price' => 350.00,
                'stock' => 30,
            ],
            [
                'category' => 'enamel-pins',
                'name' => 'Moonlit Reverie — Enamel Pin',
                'slug' => 'moonlit-reverie-enamel-pin',
                'description' => 'A placeholder hard enamel pin from the Moonlit Reverie series.',
                'product_type' => Product::TYPE_PIN,
                'price' => 380.00,
                'stock' => 22,
            ],
        ];

        $categoryIds = Category::query()
            ->whereIn('slug', array_values(array_unique(array_column($products, 'category'))))
            ->pluck('id', 'slug');

        foreach ($products as $seedProduct) {
            $categoryId = $categoryIds->get($seedProduct['category']);

            if ($categoryId === null) {
                throw new RuntimeException(
                    "Missing category [{$seedProduct['category']}] for product [{$seedProduct['slug']}].",
                );
            }

            $product = Product::query()->firstOrNew(['slug' => $seedProduct['slug']]);

            $product->fill([
                'category_id' => $categoryId,
                'name' => $seedProduct['name'],
                'slug' => $seedProduct['slug'],
                'description' => $seedProduct['description'],
                'product_type' => $seedProduct['product_type'],
                'price' => $seedProduct['price'],
                'stock' => $seedProduct['stock'],
                'is_active' => true,
                'is_featured' => in_array($seedProduct['slug'], $featuredSlugs, true),
            ]);

            $hasExplicitImage = isset($seedProduct['image']);

            if (
                $hasExplicitImage
                || ! $product->exists
                || $product->image === null
                || $product->image === ''
                || $product->isRepositoryImage()
            ) {
                $product->image = $this->repositoryImageFor($seedProduct);
            }

            $product->save();
        }

        $obsoleteCategorySlugs = [
            'prints',
            'pins',
            'commissions',
            'fashion',
            'home-living',
            'gaming',
        ];

        Category::query()
            ->whereIn('slug', $obsoleteCategorySlugs)
            ->whereDoesntHave('products')
            ->delete();
    }

    /**
     * Return the repository image for a seeded product.
     *
     * A product entry may provide an explicit `image` such as
     * `static:images/products/prints/quiet-bloom-a3-art-print.jpg`.
     * Without one, the category placeholder is used.
     *
     * @param  array<string, mixed>  $seedProduct
     */
    private function repositoryImageFor(array $seedProduct): string
    {
        $image = $seedProduct['image']
            ?? $this->placeholderImageFor((string) $seedProduct['product_type']);

        if (! is_string($image) || ! str_starts_with($image, 'static:images/products/')) {
            throw new RuntimeException(
                "Product [{$seedProduct['slug']}] must use a static:images/products/... image.",
            );
        }

        $relativePath = substr($image, strlen('static:'));
        $publicPath = resource_path('js/spa/public/'.$relativePath);

        if (! is_file($publicPath)) {
            throw new RuntimeException(
                "Missing repository image [{$relativePath}] for product [{$seedProduct['slug']}].",
            );
        }

        return $image;
    }

    /**
     * Return the repository-managed placeholder for a product type.
     */
    private function placeholderImageFor(string $productType): string
    {
        $placeholder = match ($productType) {
            Product::TYPE_ART_PRINT => 'art-print',
            Product::TYPE_STICKER => 'sticker',
            Product::TYPE_PIN => 'pin',
            default => throw new RuntimeException(
                "Unsupported product type [{$productType}].",
            ),
        };

        return 'static:images/products/placeholders/'.$placeholder.'.svg';
    }
}
