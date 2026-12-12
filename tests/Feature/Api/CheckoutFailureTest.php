<?php

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\User;
use Laravel\Sanctum\Sanctum;

/**
 * @return array<string, string>
 */
function checkoutFailurePayload(): array
{
    return [
        'shipping_name' => 'Test Customer',
        'shipping_phone' => '0917 555 0100',
        'shipping_address' => '123 Gallery Street',
        'shipping_city' => 'Manila',
        'shipping_province' => 'Metro Manila',
        'shipping_postal_code' => '1000',
    ];
}

test('checkout rejects a variant that belongs to another product and keeps the cart intact', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create(['stock' => 10, 'price' => 500]);
    $otherProduct = Product::factory()->create(['stock' => 10, 'price' => 500]);
    $otherVariant = ProductVariant::factory()->for($otherProduct)->create([
        'name' => 'A4',
        'stock' => 5,
        'is_active' => true,
    ]);

    $cart = Cart::factory()->for($user)->create();
    CartItem::factory()->for($cart)->for($product)->create([
        'product_variant_id' => $otherVariant->id,
        'quantity' => 1,
    ]);

    Sanctum::actingAs($user);

    $this->postJson('/api/checkout', checkoutFailurePayload())
        ->assertUnprocessable()
        ->assertJsonValidationErrors('cart');

    expect(Order::query()->count())->toBe(0)
        ->and($product->fresh()->stock)->toBe(10)
        ->and($otherVariant->fresh()->stock)->toBe(5)
        ->and($cart->fresh()->items()->count())->toBe(1);
});

test('checkout rejects an inactive variant and keeps the cart intact', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create(['stock' => 10, 'price' => 500]);
    $variant = ProductVariant::factory()->for($product)->create([
        'name' => 'A5',
        'stock' => 5,
        'is_active' => false,
    ]);

    $cart = Cart::factory()->for($user)->create();
    CartItem::factory()->for($cart)->for($product)->create([
        'product_variant_id' => $variant->id,
        'quantity' => 1,
    ]);

    Sanctum::actingAs($user);

    $this->postJson('/api/checkout', checkoutFailurePayload())
        ->assertUnprocessable()
        ->assertJsonValidationErrors('cart');

    expect(Order::query()->count())->toBe(0)
        ->and($variant->fresh()->stock)->toBe(5)
        ->and($cart->fresh()->items()->count())->toBe(1);
});

test('checkout rejects an out-of-stock product and keeps the cart intact', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create(['stock' => 0, 'price' => 500]);

    $cart = Cart::factory()->for($user)->create();
    CartItem::factory()->for($cart)->for($product)->create(['quantity' => 1]);

    Sanctum::actingAs($user);

    $this->postJson('/api/checkout', checkoutFailurePayload())
        ->assertUnprocessable()
        ->assertJsonValidationErrors('cart');

    expect(Order::query()->count())->toBe(0)
        ->and($product->fresh()->stock)->toBe(0)
        ->and($cart->fresh()->items()->count())->toBe(1);
});

test('a database failure during order creation rolls back stock and the cart', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create(['stock' => 5, 'price' => 500]);

    $cart = Cart::factory()->for($user)->create();
    CartItem::factory()->for($cart)->for($product)->create(['quantity' => 2]);

    OrderItem::creating(function (): void {
        throw new RuntimeException('Simulated database failure.');
    });

    Sanctum::actingAs($user);

    try {
        $this->postJson('/api/checkout', checkoutFailurePayload())
            ->assertStatus(500);
    } finally {
        OrderItem::flushEventListeners();
    }

    expect(Order::query()->count())->toBe(0)
        ->and($product->fresh()->stock)->toBe(5)
        ->and($cart->fresh()->items()->count())->toBe(1);
});

test('adding an unknown variant to the cart is rejected', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create(['stock' => 10]);

    Sanctum::actingAs($user);

    $this->postJson('/api/cart/items', [
        'product_id' => $product->id,
        'product_variant_id' => 999999,
        'quantity' => 1,
    ])->assertUnprocessable()
        ->assertJsonValidationErrors('product_variant_id');
});
