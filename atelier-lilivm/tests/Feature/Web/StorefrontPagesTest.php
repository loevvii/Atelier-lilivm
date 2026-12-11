<?php

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('public storefront pages render', function () {
    $category = Category::factory()->create();
    $product = Product::factory()->for($category)->create();

    $this->get('/')->assertOk();
    $this->get('/shop')->assertOk();
    $this->get("/shop/{$product->slug}")->assertOk();
    $this->get("/collections/{$category->slug}")->assertOk();
    $this->get('/about')->assertOk();
    $this->get('/contact')->assertOk();
    $this->get('/faq')->assertOk();
    $this->get('/cart')->assertOk();
    $this->get('/checkout')->assertOk();
    $this->get('/order-confirmation')->assertOk();
    $this->get('/account/login')->assertOk();
    $this->get('/account/register')->assertOk();
    $this->get('/account')->assertOk();
    $this->get('/account/orders')->assertOk();
    $this->get('/account/details')->assertOk();
});

test('account order details receive the order number', function () {
    $this->get('/account/orders/ATL-TEST')
        ->assertInertia(fn (Assert $page) => $page
            ->component('storefront/account/orders/show')
            ->where('orderNumber', 'ATL-TEST'));
});

test('authenticated storefront pages render', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->get('/cart')->assertOk();
    $this->actingAs($user)->get('/checkout')->assertOk();
    $this->actingAs($user)->get('/orders')->assertOk();
    $this->actingAs($user)->get('/order-confirmation')->assertOk();
});

test('guests are redirected from protected pages', function () {
    $this->get('/orders')->assertRedirect('/login');
    $this->get('/admin')->assertRedirect('/login');
});

test('administrators can render the admin pages', function () {
    $admin = User::factory()->admin()->create();
    $category = Category::factory()->create();
    $product = Product::factory()->for($category)->create();
    $order = Order::factory()->create();

    $this->actingAs($admin);

    $this->get('/admin')->assertOk();
    $this->get('/admin/products')->assertOk();
    $this->get('/admin/products/create')->assertOk();
    $this->get("/admin/products/{$product->slug}")->assertOk();
    $this->get("/admin/products/{$product->slug}/edit")->assertOk();
    $this->get('/admin/categories')->assertOk();
    $this->get('/admin/inventory')->assertOk();
    $this->get('/admin/orders')->assertOk();
    $this->get("/admin/orders/{$order->id}")->assertOk();
});

test('customers cannot render admin pages', function () {
    $customer = User::factory()->create();

    $this->actingAs($customer)
        ->get('/admin')
        ->assertForbidden();
});
