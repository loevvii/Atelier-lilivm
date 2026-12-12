<?php

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\User;
use Laravel\Sanctum\Sanctum;

test('customers only see their own orders', function () {
    $customer = User::factory()->create();
    $other = User::factory()->create();
    $ownOrder = Order::factory()->for($customer)->create();
    $otherOrder = Order::factory()->for($other)->create();

    Sanctum::actingAs($customer);

    $this->getJson('/api/orders')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.id', $ownOrder->id);

    $this->getJson("/api/orders/{$ownOrder->order_number}")->assertOk();
    $this->getJson("/api/orders/{$otherOrder->order_number}")->assertNotFound();
});

test('an order exposes its item snapshots', function () {
    $customer = User::factory()->create();
    $order = Order::factory()->for($customer)->create([
        'total' => 500,
    ]);
    OrderItem::factory()->for($order)->create([
        'product_name' => 'Snapshot Print',
        'unit_price' => 250,
        'quantity' => 2,
        'subtotal' => 500,
    ]);

    Sanctum::actingAs($customer);

    $this->getJson("/api/orders/{$order->order_number}")
        ->assertOk()
        ->assertJsonPath('data.items.0.product_name', 'Snapshot Print')
        ->assertJsonPath('data.items.0.unit_price', '250.00')
        ->assertJsonPath('data.items.0.subtotal', '500.00');
});
