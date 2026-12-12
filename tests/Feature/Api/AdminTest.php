<?php

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;

test('guests and customers cannot access admin endpoints', function () {
    $this->getJson('/api/admin/dashboard')->assertUnauthorized();

    $customer = User::factory()->create();

    Sanctum::actingAs($customer);

    $this->getJson('/api/admin/dashboard')->assertForbidden();
    $this->getJson('/api/admin/products')->assertForbidden();
    $this->getJson('/api/admin/categories')->assertForbidden();
    $this->getJson('/api/admin/orders')->assertForbidden();
});

test('administrators can create, update, and delete products', function () {
    $admin = User::factory()->admin()->create();
    $category = Category::factory()->create(['slug' => 'art-prints']);

    Sanctum::actingAs($admin);

    $this->postJson('/api/admin/products', [
        'category_id' => $category->id,
        'name' => 'New Moon Print',
        'description' => 'A new placeholder print.',
        'product_type' => Product::TYPE_ART_PRINT,
        'price' => 750,
        'stock' => 5,
    ])->assertCreated()
        ->assertJsonPath('data.slug', 'new-moon-print')
        ->assertJsonPath('data.price', '750.00')
        ->assertJsonPath('data.category.slug', 'art-prints');

    $product = Product::query()->where('slug', 'new-moon-print')->firstOrFail();

    $this->patchJson("/api/admin/products/{$product->slug}", [
        'name' => 'Updated Moon Print',
        'price' => 800,
        'is_active' => false,
    ])->assertOk()
        ->assertJsonPath('data.name', 'Updated Moon Print')
        ->assertJsonPath('data.price', '800.00')
        ->assertJsonPath('data.is_active', false);

    $this->patchJson("/api/admin/products/{$product->slug}", [
        'stock' => 3,
    ])->assertOk()
        ->assertJsonPath('data.stock', 3);

    expect($product->fresh()->stock)->toBe(3);

    $this->deleteJson("/api/admin/products/{$product->slug}")->assertNoContent();

    $this->assertDatabaseMissing('products', ['id' => $product->id]);
});

test('administrators can update inventory stock and negative stock is rejected', function () {
    $admin = User::factory()->admin()->create();
    $product = Product::factory()->create(['stock' => 8, 'is_active' => true]);

    Sanctum::actingAs($admin);

    $this->patchJson("/api/admin/products/{$product->slug}", [
        'stock' => 2,
    ])->assertOk()
        ->assertJsonPath('data.stock', 2);

    expect($product->fresh()->stock)->toBe(2);

    $this->patchJson("/api/admin/products/{$product->slug}", [
        'stock' => -1,
    ])->assertUnprocessable()
        ->assertJsonValidationErrors('stock');
});

test('administrators can upload and replace product images', function () {
    Storage::fake('public');

    $admin = User::factory()->admin()->create();
    $category = Category::factory()->create();
    $png = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p9sAAAAASUVORK5CYII=');

    Sanctum::actingAs($admin);

    $this->post('/api/admin/products', [
        'category_id' => $category->id,
        'name' => 'Image Print',
        'product_type' => Product::TYPE_ART_PRINT,
        'price' => 500,
        'stock' => 5,
        'image' => UploadedFile::fake()->createWithContent('print.png', $png),
    ], ['Accept' => 'application/json'])->assertCreated();

    $product = Product::query()->where('slug', 'image-print')->firstOrFail();

    expect($product->image)->not->toBeNull();
    Storage::disk('public')->assertExists($product->image);
});

test('product creation validates required fields', function () {
    $admin = User::factory()->admin()->create();

    Sanctum::actingAs($admin);

    $this->postJson('/api/admin/products', [])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['category_id', 'name', 'product_type', 'price', 'stock']);
});

test('administrators can manage collections', function () {
    $admin = User::factory()->admin()->create();

    Sanctum::actingAs($admin);

    $this->postJson('/api/admin/categories', [
        'name' => 'Seasonal Releases',
        'description' => 'Limited seasonal collections.',
    ])->assertCreated()
        ->assertJsonPath('data.slug', 'seasonal-releases');

    $category = Category::query()->where('slug', 'seasonal-releases')->firstOrFail();

    $this->patchJson("/api/admin/categories/{$category->slug}", [
        'name' => 'Seasonal Collection',
    ])->assertOk()
        ->assertJsonPath('data.name', 'Seasonal Collection');

    $this->deleteJson("/api/admin/categories/{$category->slug}")->assertNoContent();

    $this->assertDatabaseMissing('categories', ['id' => $category->id]);
});

test('administrators cannot delete a collection that still has products', function () {
    $admin = User::factory()->admin()->create();
    $category = Category::factory()->create();
    Product::factory()->for($category)->create();

    Sanctum::actingAs($admin);

    $this->deleteJson("/api/admin/categories/{$category->slug}")
        ->assertUnprocessable()
        ->assertJsonValidationErrors('category');
});

test('administrators can see inactive products', function () {
    $admin = User::factory()->admin()->create();
    Product::factory()->create(['is_active' => false]);

    Sanctum::actingAs($admin);

    $this->getJson('/api/admin/products')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.is_active', false);
});

test('administrators can list all orders and update status', function () {
    $admin = User::factory()->admin()->create();
    $customer = User::factory()->create();
    $order = Order::factory()->for($customer)->create();

    Sanctum::actingAs($admin);

    $this->getJson('/api/admin/orders')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.id', $order->id);

    $this->getJson("/api/admin/orders/{$order->order_number}")
        ->assertOk()
        ->assertJsonPath('data.order_number', $order->order_number);

    $this->patchJson("/api/admin/orders/{$order->order_number}", [
        'status' => Order::STATUS_PROCESSING,
    ])->assertOk()
        ->assertJsonPath('data.status', 'processing');

    $this->patchJson("/api/admin/orders/{$order->order_number}", [
        'status' => Order::STATUS_SHIPPED,
    ])->assertOk()
        ->assertJsonPath('data.status', 'shipped');

    expect($order->fresh()->status)->toBe(Order::STATUS_SHIPPED);
});

test('administrators can sort orders by date', function () {
    $admin = User::factory()->admin()->create();
    $older = Order::factory()->create();
    $older->created_at = now()->subDay();
    $older->save();

    $newer = Order::factory()->create();

    Sanctum::actingAs($admin);

    $this->getJson('/api/admin/orders?sort=oldest')
        ->assertOk()
        ->assertJsonPath('data.0.id', $older->id);

    $this->getJson('/api/admin/orders?sort=newest')
        ->assertOk()
        ->assertJsonPath('data.0.id', $newer->id);
});

test('administrators cannot set an invalid order status', function () {
    $admin = User::factory()->admin()->create();
    $order = Order::factory()->create();

    Sanctum::actingAs($admin);

    $this->patchJson("/api/admin/orders/{$order->order_number}", [
        'status' => 'lost',
    ])->assertUnprocessable()
        ->assertJsonValidationErrors('status');
});

test('administrators cannot skip order status transitions', function () {
    $admin = User::factory()->admin()->create();
    $order = Order::factory()->create(['status' => Order::STATUS_PENDING]);

    Sanctum::actingAs($admin);

    $this->patchJson("/api/admin/orders/{$order->order_number}", [
        'status' => Order::STATUS_DELIVERED,
    ])->assertUnprocessable()
        ->assertJsonValidationErrors('status');

    expect($order->fresh()->status)->toBe(Order::STATUS_PENDING);
});

test('the admin dashboard summarizes the store', function () {
    $admin = User::factory()->admin()->create();
    $customer = User::factory()->create();
    $category = Category::factory()->create();
    $product = Product::factory()->for($category)->create([
        'stock' => 2,
        'is_active' => true,
    ]);
    $order = Order::factory()->for($customer)->create([
        'status' => Order::STATUS_DELIVERED,
        'total' => 1250,
    ]);

    Sanctum::actingAs($admin);

    $this->getJson('/api/admin/dashboard')
        ->assertOk()
        ->assertJsonPath('totals.products', 1)
        ->assertJsonPath('totals.active_products', 1)
        ->assertJsonPath('totals.categories', 1)
        ->assertJsonPath('totals.customers', 1)
        ->assertJsonPath('totals.orders', 1)
        ->assertJsonPath('totals.pending_orders', 0)
        ->assertJsonPath('totals.low_stock_products', 1)
        ->assertJsonPath('totals.out_of_stock_products', 0)
        ->assertJsonPath('totals.revenue', '1250.00')
        ->assertJsonPath('low_stock_products.0.id', $product->id)
        ->assertJsonPath('recent_orders.0.id', $order->id);
});

test('administrators can create and update product variants', function () {
    $admin = User::factory()->admin()->create();
    $category = Category::factory()->create();

    Sanctum::actingAs($admin);

    $this->postJson('/api/admin/products', [
        'category_id' => $category->id,
        'name' => 'Variant Admin Print',
        'product_type' => Product::TYPE_ART_PRINT,
        'price' => 850,
        'stock' => 10,
        'is_featured' => true,
        'variants' => [
            ['name' => 'A5', 'price' => 550, 'stock' => 5, 'sort_order' => 0],
            ['name' => 'A4', 'price' => 850, 'stock' => 4, 'sort_order' => 1],
        ],
    ])->assertCreated()
        ->assertJsonPath('data.is_featured', true)
        ->assertJsonCount(2, 'data.variants');

    $product = Product::query()->where('slug', 'variant-admin-print')->firstOrFail();
    $variant = $product->variants()->where('name', 'A5')->firstOrFail();

    $this->patchJson("/api/admin/products/{$product->slug}", [
        'variants' => [
            ['id' => $variant->id, 'name' => 'A5', 'price' => 600, 'stock' => 3, 'sort_order' => 0],
            ['name' => 'A3', 'price' => 1200, 'stock' => 2, 'sort_order' => 2],
        ],
    ])->assertOk()
        ->assertJsonCount(3, 'data.variants')
        ->assertJsonFragment([
            'name' => 'A5',
            'price' => '600.00',
            'stock' => 3,
        ])
        ->assertJsonFragment([
            'name' => 'A3',
            'price' => '1200.00',
            'stock' => 2,
        ]);

    expect($variant->fresh()->price)->toBe('600.00')
        ->and($variant->fresh()->stock)->toBe(3);
});
