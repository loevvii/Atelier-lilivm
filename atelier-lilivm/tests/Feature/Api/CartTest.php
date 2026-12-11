<?php

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\User;
use Laravel\Sanctum\Sanctum;

test('a customer can add, merge, update, and remove cart items', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create([
        'price' => 250,
        'stock' => 10,
    ]);

    Sanctum::actingAs($user);

    $this->getJson('/api/cart')
        ->assertOk()
        ->assertJsonPath('data.items', [])
        ->assertJsonPath('data.total', '0.00');

    $this->postJson('/api/cart/items', [
        'product_id' => $product->id,
        'quantity' => 1,
    ])->assertOk()
        ->assertJsonPath('data.items.0.quantity', 1)
        ->assertJsonPath('data.items.0.subtotal', '250.00');

    $this->postJson('/api/cart/items', [
        'product_id' => $product->id,
        'quantity' => 2,
    ])->assertOk()
        ->assertJsonPath('data.items.0.quantity', 3)
        ->assertJsonPath('data.total', '750.00');

    $item = CartItem::query()
        ->where('product_id', $product->id)
        ->firstOrFail();

    $this->patchJson("/api/cart/items/{$item->id}", [
        'quantity' => 2,
    ])->assertOk()
        ->assertJsonPath('data.items.0.quantity', 2)
        ->assertJsonPath('data.total', '500.00');

    $this->deleteJson("/api/cart/items/{$item->id}")
        ->assertOk()
        ->assertJsonPath('data.items', [])
        ->assertJsonPath('data.total', '0.00');
});

test('cart items validate stock and product availability', function () {
    $user = User::factory()->create();
    $lowStock = Product::factory()->create([
        'price' => 100,
        'stock' => 1,
    ]);
    $inactive = Product::factory()->create([
        'is_active' => false,
    ]);

    Sanctum::actingAs($user);

    $this->postJson('/api/cart/items', [
        'product_id' => $lowStock->id,
        'quantity' => 2,
    ])->assertUnprocessable()
        ->assertJsonValidationErrors('quantity');

    $this->postJson('/api/cart/items', [
        'product_id' => $inactive->id,
        'quantity' => 1,
    ])->assertUnprocessable()
        ->assertJsonValidationErrors('product_id');
});

test('a customer cannot modify another customer cart', function () {
    $owner = User::factory()->create();
    $other = User::factory()->create();
    $product = Product::factory()->create([
        'price' => 100,
        'stock' => 5,
    ]);

    $cart = Cart::factory()->for($owner)->create();
    $item = CartItem::factory()->for($cart)->for($product)->create([
        'quantity' => 1,
    ]);

    Sanctum::actingAs($other);

    $this->patchJson("/api/cart/items/{$item->id}", [
        'quantity' => 2,
    ])->assertNotFound();

    $this->deleteJson("/api/cart/items/{$item->id}")->assertNotFound();

    expect($item->fresh()->quantity)->toBe(1);
});

test('cart keeps selected variants separate and uses variant stock and prices', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create([
        'price' => 500,
        'stock' => 10,
        'is_active' => true,
    ]);
    $a5 = ProductVariant::factory()->for($product)->create([
        'name' => 'A5',
        'price' => 550,
        'stock' => 3,
        'is_active' => true,
    ]);
    $a4 = ProductVariant::factory()->for($product)->create([
        'name' => 'A4',
        'price' => 800,
        'stock' => 2,
        'is_active' => true,
    ]);

    Sanctum::actingAs($user);

    $this->postJson('/api/cart/items', [
        'product_id' => $product->id,
        'product_variant_id' => $a5->id,
        'quantity' => 1,
    ])->assertOk()
        ->assertJsonPath('data.items.0.unit_price', '550.00');

    $this->postJson('/api/cart/items', [
        'product_id' => $product->id,
        'product_variant_id' => $a4->id,
        'quantity' => 1,
    ])->assertOk()
        ->assertJsonCount(2, 'data.items')
        ->assertJsonPath('data.total', '1350.00');

    $this->postJson('/api/cart/items', [
        'product_id' => $product->id,
        'product_variant_id' => $a5->id,
        'quantity' => 3,
    ])->assertUnprocessable()
        ->assertJsonValidationErrors('quantity');

    $this->postJson('/api/cart/items', [
        'product_id' => $product->id,
        'quantity' => 1,
    ])->assertUnprocessable()
        ->assertJsonValidationErrors('product_variant_id');
});
