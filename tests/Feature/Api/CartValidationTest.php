<?php

use App\Models\Product;
use App\Models\User;
use Laravel\Sanctum\Sanctum;

test('cart quantities above the allowed maximum are rejected', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create(['stock' => 500, 'price' => 100]);

    Sanctum::actingAs($user);

    $this->postJson('/api/cart/items', [
        'product_id' => $product->id,
        'quantity' => 101,
    ])->assertUnprocessable()
        ->assertJsonValidationErrors('quantity');
});

test('updating a cart item above available stock is rejected', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create(['stock' => 3, 'price' => 100]);

    Sanctum::actingAs($user);

    $this->postJson('/api/cart/items', [
        'product_id' => $product->id,
        'quantity' => 2,
    ])->assertOk();

    $itemId = $this->getJson('/api/cart')->json('data.items.0.id');

    $this->patchJson("/api/cart/items/{$itemId}", [
        'quantity' => 5,
    ])->assertUnprocessable()
        ->assertJsonValidationErrors('quantity');

    expect($this->getJson('/api/cart')->json('data.items.0.quantity'))->toBe(2);
});
