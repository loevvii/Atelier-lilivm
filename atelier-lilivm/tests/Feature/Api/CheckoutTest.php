<?php

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Order;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\User;
use Laravel\Sanctum\Sanctum;

function checkoutCartFor(User $user, array $items): Cart
{
    $cart = Cart::factory()->for($user)->create();

    foreach ($items as [$product, $quantity]) {
        CartItem::factory()->for($cart)->for($product)->create([
            'quantity' => $quantity,
        ]);
    }

    return $cart;
}

/**
 * @param  array<string, mixed>  $overrides
 * @return array<string, mixed>
 */
function checkoutPayload(array $overrides = []): array
{
    return array_merge([
        'shipping_name' => 'Test Customer',
        'shipping_phone' => '0917 555 0100',
        'shipping_address' => '123 Gallery Street',
        'shipping_city' => 'Manila',
        'shipping_province' => 'Metro Manila',
        'shipping_postal_code' => '1000',
        'delivery_instructions' => 'Leave at the front desk.',
    ], $overrides);
}

test('checkout creates an order, snapshots prices, deducts stock, and clears the cart', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create([
        'name' => 'Moonlit Print',
        'price' => 250,
        'stock' => 10,
    ]);
    $cart = checkoutCartFor($user, [[$product, 2]]);

    Sanctum::actingAs($user);

    $response = $this->postJson('/api/checkout', checkoutPayload([
        'shipping_address' => '123 Gallery Street, Manila',
        'total' => 1,
        'price' => 1,
    ]));

    $response->assertCreated()
        ->assertJsonPath('data.status', Order::STATUS_PENDING)
        ->assertJsonPath('data.total', '500.00')
        ->assertJsonPath('data.shipping_name', 'Test Customer')
        ->assertJsonPath('data.shipping_phone', '0917 555 0100')
        ->assertJsonPath('data.shipping_address', '123 Gallery Street, Manila')
        ->assertJsonPath('data.shipping_city', 'Manila')
        ->assertJsonPath('data.shipping_province', 'Metro Manila')
        ->assertJsonPath('data.shipping_postal_code', '1000')
        ->assertJsonPath('data.delivery_instructions', 'Leave at the front desk.')
        ->assertJsonPath('data.items.0.product_name', 'Moonlit Print')
        ->assertJsonPath('data.items.0.variant_name', null)
        ->assertJsonPath('data.items.0.unit_price', '250.00')
        ->assertJsonPath('data.items.0.quantity', 2)
        ->assertJsonPath('data.items.0.subtotal', '500.00');

    $order = Order::query()->firstOrFail();

    expect($order->user_id)->toBe($user->id)
        ->and(str_starts_with($order->order_number, 'AL-'))->toBeTrue()
        ->and($order->items()->count())->toBe(1)
        ->and($product->fresh()->stock)->toBe(8)
        ->and($cart->fresh()->items()->count())->toBe(0);

    $this->assertDatabaseHas('order_items', [
        'order_id' => $order->id,
        'product_id' => $product->id,
        'product_name' => 'Moonlit Print',
        'unit_price' => 250.00,
        'quantity' => 2,
        'subtotal' => 500.00,
    ]);
});

test('checkout rolls back when any item has insufficient stock', function () {
    $user = User::factory()->create();
    $available = Product::factory()->create([
        'name' => 'Available Print',
        'price' => 100,
        'stock' => 5,
    ]);
    $limited = Product::factory()->create([
        'name' => 'Limited Pin',
        'price' => 300,
        'stock' => 1,
    ]);
    $cart = checkoutCartFor($user, [[$available, 1], [$limited, 2]]);

    Sanctum::actingAs($user);

    $this->postJson('/api/checkout', checkoutPayload())
        ->assertUnprocessable()
        ->assertJsonValidationErrors('cart');

    expect(Order::query()->count())->toBe(0)
        ->and($available->fresh()->stock)->toBe(5)
        ->and($limited->fresh()->stock)->toBe(1)
        ->and($cart->fresh()->items()->count())->toBe(2);
});

test('checkout rejects inactive products', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create([
        'is_active' => false,
        'stock' => 5,
    ]);
    checkoutCartFor($user, [[$product, 1]]);

    Sanctum::actingAs($user);

    $this->postJson('/api/checkout', checkoutPayload())
        ->assertUnprocessable()
        ->assertJsonValidationErrors('cart');

    expect(Order::query()->count())->toBe(0);
});

test('checkout requires a non-empty cart', function () {
    $user = User::factory()->create();

    Sanctum::actingAs($user);

    $this->postJson('/api/checkout', checkoutPayload())
        ->assertUnprocessable()
        ->assertJsonValidationErrors('cart');
});

test('checkout validates the delivery details', function () {
    $user = User::factory()->create();

    Sanctum::actingAs($user);

    $this->postJson('/api/checkout', checkoutPayload([
        'shipping_name' => '',
        'shipping_phone' => '',
        'shipping_address' => '',
        'shipping_city' => '',
        'shipping_province' => '',
        'shipping_postal_code' => '',
    ]))->assertUnprocessable()
        ->assertJsonValidationErrors([
            'shipping_name',
            'shipping_phone',
            'shipping_address',
            'shipping_city',
            'shipping_province',
            'shipping_postal_code',
        ]);
});

test('checkout snapshots and deducts the selected variant stock', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create([
        'name' => 'Variant Print',
        'price' => 500,
        'stock' => 10,
    ]);
    $variant = ProductVariant::factory()->for($product)->create([
        'name' => 'A5',
        'price' => 550,
        'stock' => 4,
        'is_active' => true,
    ]);
    $cart = Cart::factory()->for($user)->create();
    CartItem::factory()->for($cart)->for($product)->create([
        'product_variant_id' => $variant->id,
        'quantity' => 2,
    ]);

    Sanctum::actingAs($user);

    $this->postJson('/api/checkout', checkoutPayload())
        ->assertCreated()
        ->assertJsonPath('data.items.0.product_name', 'Variant Print')
        ->assertJsonPath('data.items.0.variant_name', 'A5')
        ->assertJsonPath('data.items.0.unit_price', '550.00')
        ->assertJsonPath('data.items.0.subtotal', '1100.00');

    expect($product->fresh()->stock)->toBe(10)
        ->and($variant->fresh()->stock)->toBe(2)
        ->and($cart->fresh()->items()->count())->toBe(0);

    $this->assertDatabaseHas('order_items', [
        'product_variant_id' => $variant->id,
        'variant_name' => 'A5',
        'unit_price' => 550.00,
        'quantity' => 2,
    ]);
});

test('checkout rolls back when variant stock is insufficient', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create([
        'price' => 500,
        'stock' => 10,
    ]);
    $variant = ProductVariant::factory()->for($product)->create([
        'name' => 'A5',
        'price' => 550,
        'stock' => 1,
        'is_active' => true,
    ]);
    $cart = Cart::factory()->for($user)->create();
    CartItem::factory()->for($cart)->for($product)->create([
        'product_variant_id' => $variant->id,
        'quantity' => 2,
    ]);

    Sanctum::actingAs($user);

    $this->postJson('/api/checkout', checkoutPayload())
        ->assertUnprocessable()
        ->assertJsonValidationErrors('cart');

    expect(Order::query()->count())->toBe(0)
        ->and($product->fresh()->stock)->toBe(10)
        ->and($variant->fresh()->stock)->toBe(1)
        ->and($cart->fresh()->items()->count())->toBe(1);
});
