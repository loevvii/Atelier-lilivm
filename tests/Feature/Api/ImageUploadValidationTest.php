<?php

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;

test('product image uploads reject unsupported formats and oversized files', function () {
    Storage::fake('public');

    $admin = User::factory()->admin()->create();
    $category = Category::factory()->create();

    Sanctum::actingAs($admin);

    $payload = [
        'category_id' => $category->id,
        'name' => 'Invalid Image Product',
        'product_type' => Product::TYPE_ART_PRINT,
        'price' => 500,
        'stock' => 5,
    ];

    $this->post('/api/admin/products', [
        ...$payload,
        'image' => UploadedFile::fake()->create('notes.txt', 10, 'text/plain'),
    ], ['Accept' => 'application/json'])
        ->assertUnprocessable()
        ->assertJsonValidationErrors('image');

    $this->post('/api/admin/products', [
        ...$payload,
        'image' => UploadedFile::fake()->create('oversized.png', 6000, 'image/png'),
    ], ['Accept' => 'application/json'])
        ->assertUnprocessable()
        ->assertJsonValidationErrors('image');

    expect(Storage::disk('public')->allFiles())->toBe([]);
});
