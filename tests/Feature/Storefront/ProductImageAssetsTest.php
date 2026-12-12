<?php

use App\Models\Product;
use Database\Seeders\ProductSeeder;

test('all seeded products use repository-managed placeholder images', function () {
    $this->seed();

    $products = Product::query()->get();
    $expectedFileByType = [
        Product::TYPE_ART_PRINT => 'art-print',
        Product::TYPE_STICKER => 'sticker',
        Product::TYPE_PIN => 'pin',
    ];

    expect($products)->toHaveCount(14);

    foreach ($products as $product) {
        $expectedFile = 'static:images/products/placeholders/'.$expectedFileByType[$product->product_type].'.svg';
        $expectedUrl = '/images/products/placeholders/'.$expectedFileByType[$product->product_type].'.svg';

        expect($product->image)->toBe($expectedFile)
            ->and($product->image_url)->toBe($expectedUrl)
            ->and(is_file(resource_path('js/spa/public'.$expectedUrl)))->toBeTrue();
    }
});

test('the catalog API distinguishes repository-managed and uploaded images', function () {
    $this->seed();

    $response = $this->getJson('/api/products?per_page=20')->assertOk();
    $products = $response->json('data');

    expect($products)->toHaveCount(14);

    foreach ($products as $product) {
        expect($product['image_source'])->toBe('repository')
            ->and($product['image_url'])->toStartWith('/images/products/placeholders/');
    }
});

test('the Inertia preview route serves repository product images', function () {
    $response = $this->get('/images/products/placeholders/art-print.svg')->assertOk();

    expect($response->headers->get('Content-Type'))->toContain('image/svg+xml');
});

test('the preview route rejects path traversal', function () {
    $this->get('/images/products/../404.html')->assertNotFound();
});

test('reseeding preserves a runtime-uploaded product image', function () {
    $this->seed();

    $product = Product::query()
        ->where('slug', 'moonlit-reverie-enamel-pin')
        ->firstOrFail();
    $product->forceFill(['image' => 'products/runtime-upload.png'])->save();

    $this->seed(ProductSeeder::class);

    expect($product->fresh()->image)->toBe('products/runtime-upload.png');
});
