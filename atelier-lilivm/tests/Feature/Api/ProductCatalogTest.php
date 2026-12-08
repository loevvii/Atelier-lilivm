<?php

use App\Models\Category;
use App\Models\Product;

beforeEach(function () {
    $this->artPrints = Category::factory()->create([
        'name' => 'Art Prints',
        'slug' => 'art-prints',
    ]);
    $this->stickers = Category::factory()->create([
        'name' => 'Stickers',
        'slug' => 'stickers',
    ]);
    $this->pins = Category::factory()->create([
        'name' => 'Enamel Pins',
        'slug' => 'enamel-pins',
    ]);
});

test('public product listing returns only active products', function () {
    $active = Product::factory()->for($this->artPrints)->create([
        'name' => 'Visible Print',
        'slug' => 'visible-print',
        'price' => 500,
        'product_type' => Product::TYPE_ART_PRINT,
        'is_active' => true,
    ]);

    Product::factory()->for($this->artPrints)->create([
        'name' => 'Hidden Print',
        'slug' => 'hidden-print',
        'is_active' => false,
    ]);

    $this->getJson('/api/products')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.id', $active->id)
        ->assertJsonPath('data.0.category.slug', 'art-prints');
});

test('public product listing supports search, type, category, price, and sorting filters', function () {
    $cheap = Product::factory()->for($this->stickers)->create([
        'name' => 'Cheap Celestial Sticker',
        'slug' => 'cheap-celestial-sticker',
        'price' => 100,
        'product_type' => Product::TYPE_STICKER,
    ]);

    $expensive = Product::factory()->for($this->artPrints)->create([
        'name' => 'Expensive Moon Print',
        'slug' => 'expensive-moon-print',
        'price' => 2500,
        'product_type' => Product::TYPE_ART_PRINT,
    ]);

    $pin = Product::factory()->for($this->pins)->create([
        'name' => 'Little Star Pin',
        'slug' => 'little-star-pin',
        'price' => 350,
        'product_type' => Product::TYPE_PIN,
    ]);

    $this->getJson('/api/products?search=celestial&product_type=sticker')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.id', $cheap->id);

    $this->getJson('/api/products?category=enamel-pins')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.id', $pin->id);

    $this->getJson('/api/products?min_price=300&max_price=1000')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.id', $pin->id);

    $this->getJson('/api/products?sort=price_desc')
        ->assertOk()
        ->assertJsonPath('data.0.id', $expensive->id);

    $this->getJson('/api/products?sort=price_asc')
        ->assertOk()
        ->assertJsonPath('data.0.id', $cheap->id);
});

test('product details are available by slug and inactive products are hidden', function () {
    $active = Product::factory()->for($this->artPrints)->create([
        'name' => 'Moonlit Print',
        'slug' => 'moonlit-print',
        'product_type' => Product::TYPE_ART_PRINT,
        'is_active' => true,
    ]);

    $inactive = Product::factory()->for($this->artPrints)->create([
        'name' => 'Hidden Print',
        'slug' => 'hidden-print-detail',
        'is_active' => false,
    ]);

    $this->getJson("/api/products/{$active->slug}")
        ->assertOk()
        ->assertJsonPath('data.slug', 'moonlit-print')
        ->assertJsonPath('data.category.slug', 'art-prints');

    $this->getJson("/api/products/{$inactive->slug}")->assertNotFound();
});

test('public collections expose active product counts and details', function () {
    Product::factory()->for($this->artPrints)->create(['is_active' => true]);
    Product::factory()->for($this->artPrints)->create(['is_active' => false]);

    $this->getJson('/api/categories')
        ->assertOk()
        ->assertJsonCount(3, 'data')
        ->assertJsonFragment([
            'slug' => 'art-prints',
            'products_count' => 1,
        ]);

    $this->getJson('/api/categories/art-prints')
        ->assertOk()
        ->assertJsonPath('data.slug', 'art-prints')
        ->assertJsonCount(1, 'data.products');
});

test('public product listing paginates', function () {
    Product::factory()->count(3)->for($this->artPrints)->create();

    $this->getJson('/api/products?per_page=2')
        ->assertOk()
        ->assertJsonCount(2, 'data')
        ->assertJsonPath('meta.per_page', 2)
        ->assertJsonPath('meta.total', 3);
});
