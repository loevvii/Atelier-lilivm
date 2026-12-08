<?php

use App\Models\Category;
use App\Models\Product;
use App\Models\User;

test('the database seeder provisions the storefront catalog and admin', function () {
    $this->seed();

    $admin = User::query()->where('email', 'admin@atelier-lilivm.test')->firstOrFail();

    expect($admin->isAdmin())->toBeTrue()
        ->and($admin->email_verified_at)->not->toBeNull()
        ->and(Category::query()->count())->toBe(3)
        ->and(Product::query()->count())->toBe(14)
        ->and(Product::query()->whereHas('category', fn ($query) => $query->where('slug', 'enamel-pins'))->count())->toBe(4)
        ->and(Product::query()->where('product_type', Product::TYPE_PIN)->count())->toBe(4);
});

test('the database seeder can run more than once', function () {
    $this->seed();
    $this->seed();

    expect(Category::query()->count())->toBe(3)
        ->and(Product::query()->count())->toBe(14)
        ->and(User::query()->where('email', 'admin@atelier-lilivm.test')->count())->toBe(1);
});
