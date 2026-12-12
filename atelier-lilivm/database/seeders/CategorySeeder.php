<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Art Prints',
                'slug' => 'art-prints',
                'description' => 'Limited art prints and paper goods.',
            ],
            [
                'name' => 'Stickers',
                'slug' => 'stickers',
                'description' => 'Vinyl stickers and sticker sheets.',
            ],
            [
                'name' => 'Enamel Pins',
                'slug' => 'enamel-pins',
                'description' => 'Hard enamel pins and small wearable art.',
            ],
        ];

        foreach ($categories as $category) {
            Category::updateOrCreate(
                ['slug' => $category['slug']],
                $category,
            );
        }
    }
}
