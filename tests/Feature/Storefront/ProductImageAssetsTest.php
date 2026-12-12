<?php

use App\Models\Product;
use Database\Seeders\ProductSeeder;
use ReflectionMethod;

test('all seeded products use valid repository-managed images', function () {
    $this->seed();

    $products = Product::query()->get();
    $expectedArtwork = [
        'i-miss-you-a4-art-print' => 'static:images/products/prints/i miss you.jpg',
        'boquet-a4-art-print' => 'static:images/products/prints/lissia_boquet.png',
        'love-a3-art-print' => 'static:images/products/prints/LOVE.png',
        'mina-a5-art-print' => 'static:images/products/prints/minaphone.png',
        'sariah-a3-art-print' => 'static:images/products/prints/sariah.jpg',
    ];

    expect($products)->toHaveCount(14);

    foreach ($products as $product) {
        expect($product->image)->toStartWith('static:images/products/')
            ->and($product->image_url)->toStartWith('/images/products/')
            ->and(is_file(resource_path('js/spa/public'.$product->image_url)))->toBeTrue();
    }

    foreach ($expectedArtwork as $slug => $image) {
        expect($products->firstWhere('slug', $slug)?->image)->toBe($image);
    }
});

test('the catalog API distinguishes repository-managed and uploaded images', function () {
    $this->seed();

    $response = $this->getJson('/api/products?per_page=20')->assertOk();
    $products = $response->json('data');

    expect($products)->toHaveCount(14);

    foreach ($products as $product) {
        expect($product['image_source'])->toBe('repository')
            ->and($product['image_url'])->toStartWith('/images/products/');
    }

    expect(collect($products)->firstWhere('slug', 'love-a3-art-print')['image_url'])
        ->toBe('/images/products/prints/LOVE.png');
});

test('the Inertia preview route serves repository product images', function () {
    $response = $this->get('/images/products/placeholders/art-print.svg')->assertOk();

    expect($response->headers->get('Content-Type'))->toContain('image/svg+xml');

    $this->get('/images/products/prints/sariah.jpg')->assertOk();
    $this->get('/images/products/prints/i%20miss%20you.jpg')->assertOk();
});

test('the preview route rejects path traversal', function () {
    $this->get('/images/products/../404.html')->assertNotFound();
});

test('the seeder accepts an explicit repository image and rejects invalid paths', function () {
    $seeder = new ProductSeeder;
    $method = new ReflectionMethod($seeder, 'repositoryImageFor');
    $method->setAccessible(true);

    $image = 'static:images/products/placeholders/pin.svg';

    expect($method->invoke($seeder, [
        'slug' => 'test-product',
        'product_type' => Product::TYPE_PIN,
        'image' => $image,
    ]))->toBe($image);

    expect(fn () => $method->invoke($seeder, [
        'slug' => 'missing-product',
        'product_type' => Product::TYPE_PIN,
        'image' => 'static:images/products/missing.svg',
    ]))->toThrow(RuntimeException::class);

    expect(fn () => $method->invoke($seeder, [
        'slug' => 'invalid-product',
        'product_type' => Product::TYPE_PIN,
        'image' => '/tmp/not-allowed.svg',
    ]))->toThrow(RuntimeException::class);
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
