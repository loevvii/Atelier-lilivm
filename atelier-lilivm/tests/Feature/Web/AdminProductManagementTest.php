<?php

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

function adminProductTestPng(): UploadedFile
{
    return UploadedFile::fake()->createWithContent(
        'print.png',
        base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p9sAAAAASUVORK5CYII='),
    );
}

test('guests and customers cannot manage products', function () {
    $this->post('/admin/products', [])->assertRedirect('/login');

    $customer = User::factory()->create();
    $product = Product::factory()->create();

    $this->actingAs($customer)
        ->post('/admin/products', [])
        ->assertForbidden();

    $this->actingAs($customer)
        ->patch("/admin/products/{$product->slug}", [])
        ->assertForbidden();

    $this->actingAs($customer)
        ->delete("/admin/products/{$product->slug}")
        ->assertForbidden();

    $this->actingAs($customer)
        ->post('/admin/categories', [])
        ->assertForbidden();
});

test('administrators can create a product with an image', function () {
    Storage::fake('public');

    $admin = User::factory()->admin()->create();
    $category = Category::factory()->create(['slug' => 'art-prints']);

    $this->actingAs($admin)
        ->post('/admin/products', [
            'name' => 'New Moon Print',
            'category_id' => $category->id,
            'product_type' => Product::TYPE_ART_PRINT,
            'price' => '750.00',
            'stock' => '5',
            'description' => 'A new placeholder print.',
            'is_active' => '1',
            'image' => adminProductTestPng(),
        ])
        ->assertRedirect(route('admin.products.index'));

    $product = Product::query()
        ->where('slug', 'new-moon-print')
        ->firstOrFail();

    expect($product->name)->toBe('New Moon Print')
        ->and($product->category_id)->toBe($category->id)
        ->and($product->is_active)->toBeTrue()
        ->and($product->image)->not->toBeNull();

    Storage::disk('public')->assertExists($product->image);

    $this->actingAs($admin)
        ->get("/admin/products/{$product->slug}")
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/products/show')
            ->where('product.id', $product->id)
            ->where('product.image_url', $product->image_url));
});

test('administrators can update a product and replace its image', function () {
    Storage::fake('public');

    $admin = User::factory()->admin()->create();
    $category = Category::factory()->create();
    $oldImage = 'products/old.png';

    Storage::disk('public')->put($oldImage, 'old image');

    $product = Product::factory()->for($category)->create([
        'image' => $oldImage,
        'price' => 100,
        'stock' => 2,
        'is_active' => true,
    ]);

    $this->actingAs($admin)
        ->post("/admin/products/{$product->slug}", [
            '_method' => 'patch',
            'name' => 'Updated Print',
            'category_id' => $category->id,
            'product_type' => Product::TYPE_ART_PRINT,
            'price' => '250.00',
            'stock' => '9',
            'description' => 'Updated description.',
            'is_active' => '0',
            'image' => adminProductTestPng(),
        ])
        ->assertRedirect(route('admin.products.index'));

    $product->refresh();

    expect($product->name)->toBe('Updated Print')
        ->and($product->price)->toBe('250.00')
        ->and($product->stock)->toBe(9)
        ->and($product->is_active)->toBeFalse()
        ->and($product->image)->not->toBe($oldImage);

    Storage::disk('public')->assertMissing($oldImage);
    Storage::disk('public')->assertExists($product->image);
});

test('administrators can delete a product and its image', function () {
    Storage::fake('public');

    $admin = User::factory()->admin()->create();
    $product = Product::factory()->create([
        'image' => 'products/delete.png',
    ]);

    Storage::disk('public')->put($product->image, 'image');

    $this->actingAs($admin)
        ->delete("/admin/products/{$product->slug}")
        ->assertRedirect(route('admin.products.index'));

    $this->assertDatabaseMissing('products', ['id' => $product->id]);
    Storage::disk('public')->assertMissing($product->image);
});

test('product creation validation errors are returned', function () {
    $admin = User::factory()->admin()->create();

    $this->actingAs($admin)
        ->from('/admin/products/create')
        ->post('/admin/products', [])
        ->assertRedirect('/admin/products/create')
        ->assertSessionHasErrors([
            'category_id',
            'name',
            'product_type',
            'price',
            'stock',
        ]);
});

test('administrators can search, filter, and see inactive products', function () {
    $admin = User::factory()->admin()->create();
    $prints = Category::factory()->create(['slug' => 'art-prints']);
    $stickers = Category::factory()->create(['slug' => 'stickers']);

    $match = Product::factory()->for($prints)->create([
        'name' => 'Moonlit Print',
        'is_active' => true,
    ]);

    Product::factory()->for($stickers)->create([
        'name' => 'Moonlit Sticker',
        'is_active' => true,
    ]);

    $inactive = Product::factory()->for($prints)->create([
        'name' => 'Hidden Print',
        'is_active' => false,
    ]);

    $this->actingAs($admin)
        ->get('/admin/products?search=moonlit&category=art-prints')
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/products/index')
            ->has('products.data', 1)
            ->where('products.data.0.id', $match->id));

    $this->actingAs($admin)
        ->get('/admin/products?is_active=0')
        ->assertInertia(fn (Assert $page) => $page
            ->has('products.data', 1)
            ->where('products.data.0.id', $inactive->id));
});

test('the storefront receives active products and hides inactive products', function () {
    $category = Category::factory()->create(['slug' => 'art-prints']);

    $active = Product::factory()->for($category)->create([
        'name' => 'Visible Print',
        'is_active' => true,
    ]);

    $otherActive = Product::factory()->for($category)->create([
        'name' => 'Another Print',
        'is_active' => true,
    ]);

    $inactive = Product::factory()->for($category)->create([
        'name' => 'Hidden Print',
        'is_active' => false,
    ]);

    $this->get('/shop')
        ->assertInertia(fn (Assert $page) => $page
            ->component('storefront/shop')
            ->has('products.data', 2)
            ->where('products.data.1.id', $active->id));

    $this->get("/shop/{$active->slug}")->assertOk();
    $this->get("/shop/{$otherActive->slug}")->assertOk();
    $this->get("/shop/{$inactive->slug}")
        ->assertNotFound()
        ->assertInertia(fn (Assert $page) => $page->component('storefront/not-found'));
});

test('a missing product renders the storefront not-found page', function () {
    $this->get('/shop/does-not-exist')
        ->assertNotFound()
        ->assertInertia(fn (Assert $page) => $page->component('storefront/not-found'));
});

test('products expose a public image url', function () {
    Storage::fake('public');

    $product = Product::factory()->create([
        'image' => 'products/test.png',
    ]);

    expect($product->image_url)->toContain('products/test.png')
        ->and(array_key_exists('image_url', $product->toArray()))->toBeTrue();
});

test('administrators can create, update, and delete collections', function () {
    $admin = User::factory()->admin()->create();

    $this->actingAs($admin)
        ->post('/admin/categories', [
            'name' => 'Seasonal Releases',
            'description' => 'Limited seasonal collections.',
        ])
        ->assertRedirect(route('admin.categories.index'));

    $category = Category::query()
        ->where('slug', 'seasonal-releases')
        ->firstOrFail();

    $this->actingAs($admin)
        ->patch("/admin/categories/{$category->slug}", [
            'name' => 'Seasonal Collection',
        ])
        ->assertRedirect(route('admin.categories.index'));

    expect($category->fresh()->name)->toBe('Seasonal Collection');

    $this->actingAs($admin)
        ->delete("/admin/categories/{$category->slug}")
        ->assertRedirect(route('admin.categories.index'));

    $this->assertDatabaseMissing('categories', ['id' => $category->id]);
});

test('collections with products cannot be deleted', function () {
    $admin = User::factory()->admin()->create();
    $category = Category::factory()->create();

    Product::factory()->for($category)->create();

    $this->actingAs($admin)
        ->from('/admin/categories')
        ->delete("/admin/categories/{$category->slug}")
        ->assertRedirect('/admin/categories');

    $this->assertDatabaseHas('categories', ['id' => $category->id]);
});

test('collection creation validation errors are returned', function () {
    $admin = User::factory()->admin()->create();

    $this->actingAs($admin)
        ->from('/admin/categories')
        ->post('/admin/categories', [])
        ->assertRedirect('/admin/categories')
        ->assertSessionHasErrors('name');
});
