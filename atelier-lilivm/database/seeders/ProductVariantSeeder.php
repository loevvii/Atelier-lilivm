<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Database\Seeder;

class ProductVariantSeeder extends Seeder
{
    public function run(): void
    {
        $products = Product::query()->orderBy('id')->get();

        foreach ($products as $product) {
            foreach ($this->templatesFor($product) as $sortOrder => $template) {
                ProductVariant::updateOrCreate(
                    [
                        'product_id' => $product->id,
                        'name' => $template['name'],
                    ],
                    [
                        'price' => $template['price'],
                        'stock' => $template['stock'],
                        'is_active' => true,
                        'sort_order' => $sortOrder,
                    ],
                );
            }
        }
    }

    /**
     * Build the placeholder variant set for a product.
     *
     * @return array<int, array{name: string, price: float, stock: int}>
     */
    private function templatesFor(Product $product): array
    {
        $basePrice = (float) $product->price;
        $baseStock = $product->stock;

        if ($product->product_type === Product::TYPE_ART_PRINT) {
            return [
                [
                    'name' => 'A5',
                    'price' => max(0, $basePrice - 300),
                    'stock' => $baseStock,
                ],
                [
                    'name' => 'A4',
                    'price' => $basePrice,
                    'stock' => $baseStock,
                ],
                [
                    'name' => 'A3',
                    'price' => $basePrice + 350,
                    'stock' => min($baseStock, 40),
                ],
            ];
        }

        if ($product->product_type === Product::TYPE_STICKER) {
            if (str_contains($product->name, 'Sticker Sheet')) {
                return [];
            }

            return [
                [
                    'name' => 'Matte',
                    'price' => $basePrice,
                    'stock' => $baseStock,
                ],
                [
                    'name' => 'Holographic',
                    'price' => $basePrice + 50,
                    'stock' => min($baseStock, 60),
                ],
            ];
        }

        if ($product->product_type === Product::TYPE_PIN) {
            return [
                [
                    'name' => 'Individual',
                    'price' => $basePrice,
                    'stock' => $baseStock,
                ],
                [
                    'name' => 'Pair',
                    'price' => $basePrice + 300,
                    'stock' => min($baseStock, 40),
                ],
            ];
        }

        return [];
    }
}
