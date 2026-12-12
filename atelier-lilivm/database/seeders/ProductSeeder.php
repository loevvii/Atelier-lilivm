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

        $products = [
            [
                'category' => 'art-prints',
                'name' => 'Moonlit Reverie — A4 Art Print',
                'slug' => 'moonlit-reverie-a4-art-print',
                'description' => 'A placeholder A4 art print from the Moonlit Reverie series. Replace this copy with final artwork details.',
                'product_type' => Product::TYPE_ART_PRINT,
                'price' => 850.00,
                'stock' => 24,
            ],
            [
                'category' => 'art-prints',
                'name' => 'Garden of Memories — A4 Art Print',
                'slug' => 'garden-of-memories-a4-art-print',
                'description' => 'A placeholder A4 art print inspired by a quiet garden of memories.',
                'product_type' => Product::TYPE_ART_PRINT,
                'price' => 850.00,
                'stock' => 18,
            ],
            [
                'category' => 'art-prints',
                'name' => 'Starlit Conservatory — A3 Art Print',
                'slug' => 'starlit-conservatory-a3-art-print',
                'description' => 'A placeholder A3 art print of a conservatory under a star-filled sky.',
                'product_type' => Product::TYPE_ART_PRINT,
                'price' => 1200.00,
                'stock' => 15,
            ],
            [
                'category' => 'art-prints',
                'name' => 'Paper Moon — A5 Art Print',
                'slug' => 'paper-moon-a5-art-print',
                'description' => 'A small placeholder A5 art print featuring a paper moon motif.',
                'product_type' => Product::TYPE_ART_PRINT,
                'price' => 550.00,
                'stock' => 30,
            ],
            [
                'category' => 'art-prints',
                'name' => 'Quiet Bloom — A3 Art Print',
                'slug' => 'quiet-bloom-a3-art-print',
                'description' => 'A placeholder A3 art print built around a single quiet bloom.',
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

        foreach ($products as $product) {
            $categoryId = $categoryIds->get($product['category']);

            if ($categoryId === null) {
                throw new RuntimeException(
                    "Missing category [{$product['category']}] for product [{$product['slug']}].",
                );
            }

            Product::updateOrCreate(
                ['slug' => $product['slug']],
                [
                    'category_id' => $categoryId,
                    'name' => $product['name'],
                    'slug' => $product['slug'],
                    'description' => $product['description'],
                    'product_type' => $product['product_type'],
                    'price' => $product['price'],
                    'stock' => $product['stock'],
                    'is_active' => true,
                    'is_featured' => in_array($product['slug'], $featuredSlugs, true),
                ],
            );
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
}
