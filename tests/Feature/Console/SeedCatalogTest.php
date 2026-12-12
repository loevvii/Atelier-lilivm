<?php

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductVariant;

test('the catalog seed command seeds the demo catalog once', function () {
    $this->artisan('app:seed-catalog')->assertSuccessful();

    expect(Category::query()->count())->toBe(3)
        ->and(Product::query()->count())->toBe(14)
        ->and(ProductVariant::query()->count())->toBe(29);

    $this->artisan('app:seed-catalog')->assertSuccessful();

    expect(Category::query()->count())->toBe(3)
        ->and(Product::query()->count())->toBe(14)
        ->and(ProductVariant::query()->count())->toBe(29);
});

test('the catalog seed command does not overwrite an existing catalog', function () {
    $product = Product::factory()->create([
        'name' => 'Custom Product',
    ]);

    $this->artisan('app:seed-catalog')->assertSuccessful();

    expect(Product::query()->count())->toBe(1)
        ->and($product->fresh()->name)->toBe('Custom Product');
});
