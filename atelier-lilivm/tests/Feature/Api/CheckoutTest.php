<?php

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Order;
use App\Models\Product;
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

test('checkout creates an order, snapshots prices, deducts stock, and clears the cart', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create([
        'name' => 'Moonlit Print',
        'price' => 250,
        'stock' => 10,
    ]);
    $cart = checkoutCartFor($user, [[$product, 2]]);

    Sanctum::actingAs($user);

    $response = $this->postJson('/api/checkout', [
        'shipping_address' => '123 Gallery Street, Manila',
        'total' => 1,
        'price' => 1,
    ]);

    $response->assertCreated()
        ->assertJsonPath('data.status', Order::STATUS_PENDING)
        ->assertJsonPath('data.total', '500.00')
        ->assertJsonPath('data.shipping_address', '123 Gallery Street, Manila')
        ->assertJsonPath('data.items.0.product_name', 'Moonlit Print')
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

    $this->postJson('/api/checkout', [
        'shipping_address' => '123 Gallery Street',
    ])->assertUnprocessable()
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

    $this->postJson('/api/checkout', [
        'shipping_address' => '123 Gallery Street',
    ])->assertUnprocessable()
        ->assertJsonValidationErrors('cart');

    expect(Order::query()->count())->toBe(0);
});

test('checkout requires a non-empty cart', function () {
    $user = User::factory()->create();

    Sanctum::actingAs($user);

    $this->postJson('/api/checkout', [
        'shipping_address' => '123 Gallery Street',
    ])->assertUnprocessable()
        ->assertJsonValidationErrors('cart');
});

test('checkout validates the shipping address', function () {
    $user = User::factory()->create();

    Sanctum::actingAs($user);

    $this->postJson('/api/checkout', [
        'shipping_address' => '',
    ])->assertUnprocessable()
        ->assertJsonValidationErrors('shipping_address');
});
