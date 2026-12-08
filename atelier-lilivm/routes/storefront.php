<?php

use App\Http\Controllers\Web\StorefrontController;
use Illuminate\Support\Facades\Route;

Route::get('/', [StorefrontController::class, 'home'])->name('home');
Route::get('/shop', [StorefrontController::class, 'shop'])->name('shop');
Route::get('/shop/{product}', [StorefrontController::class, 'product'])->name('storefront.products.show');
Route::get('/collections/{category}', [StorefrontController::class, 'category'])->name('storefront.categories.show');

Route::inertia('/about', 'storefront/about')->name('about');
Route::inertia('/contact', 'storefront/contact')->name('contact');
Route::inertia('/faq', 'storefront/faq')->name('faq');

Route::middleware('auth')->group(function (): void {
    Route::inertia('/cart', 'storefront/cart')->name('cart');
    Route::inertia('/checkout', 'storefront/checkout')->name('checkout');
    Route::inertia('/orders', 'storefront/orders')->name('orders');
    Route::inertia('/order-confirmation', 'storefront/order-confirmation')->name('order-confirmation');
});
