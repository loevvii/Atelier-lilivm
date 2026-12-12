<?php

use App\Http\Controllers\Web\ProductImageController;
use App\Http\Controllers\Web\StorefrontController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/images/products/{path}', ProductImageController::class)
    ->where('path', '.*')
    ->name('product-images.show');

Route::get('/', [StorefrontController::class, 'home'])->name('home');
Route::get('/shop', [StorefrontController::class, 'shop'])->name('shop');
Route::get('/shop/{product}', [StorefrontController::class, 'product'])->name('storefront.products.show');
Route::get('/collections/{category}', [StorefrontController::class, 'category'])->name('storefront.categories.show');

Route::inertia('/about', 'storefront/about')->name('about');
Route::inertia('/contact', 'storefront/contact')->name('contact');
Route::inertia('/faq', 'storefront/faq')->name('faq');

// The temporary cart and simulated checkout are client-side and guest-accessible.
Route::inertia('/cart', 'storefront/cart')->name('cart');
Route::inertia('/checkout', 'storefront/checkout')->name('checkout');
Route::inertia('/order-confirmation', 'storefront/order-confirmation')->name('order-confirmation');

// Customer accounts use an isolated mock-auth provider guarded in the browser.
Route::inertia('/account/login', 'storefront/account/login')->name('account.login');
Route::inertia('/account/register', 'storefront/account/register')->name('account.register');
Route::inertia('/account', 'storefront/account/index')->name('account.index');
Route::inertia('/account/orders', 'storefront/account/orders/index')->name('account.orders.index');
Route::get('/account/orders/{orderNumber}', fn (string $orderNumber) => Inertia::render('storefront/account/orders/show', [
    'orderNumber' => $orderNumber,
]))->name('account.orders.show');
Route::inertia('/account/details', 'storefront/account/details')->name('account.details');

Route::middleware('auth')->group(function (): void {
    Route::inertia('/orders', 'storefront/orders')->name('orders');
});
