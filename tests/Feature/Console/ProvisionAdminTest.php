<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;

test('the provision command creates an administrator once', function () {
    config([
        'app.admin.email' => 'ops@example.com',
        'app.admin.password' => 'Phase7-Strong-Pass-123!',
    ]);

    $this->artisan('app:provision-admin')->assertSuccessful();

    $admin = User::query()->where('email', 'ops@example.com')->firstOrFail();

    expect($admin->isAdmin())->toBeTrue()
        ->and($admin->email_verified_at)->not->toBeNull()
        ->and(Hash::check('Phase7-Strong-Pass-123!', $admin->password))->toBeTrue();

    $this->artisan('app:provision-admin')->assertSuccessful();

    expect(User::query()->where('email', 'ops@example.com')->count())->toBe(1);
});

test('the provision command fails without an admin password', function () {
    config([
        'app.admin.email' => 'ops@example.com',
        'app.admin.password' => '',
    ]);

    $this->artisan('app:provision-admin')->assertFailed();

    expect(User::query()->where('email', 'ops@example.com')->count())->toBe(0);
});

test('the provision command promotes an existing account without resetting its password', function () {
    $user = User::factory()->create([
        'email' => 'ops@example.com',
        'password' => 'existing-password',
    ]);

    config([
        'app.admin.email' => 'ops@example.com',
        'app.admin.password' => 'Phase7-Strong-Pass-123!',
    ]);

    $this->artisan('app:provision-admin')->assertSuccessful();

    expect($user->fresh()->isAdmin())->toBeTrue()
        ->and(Hash::check('existing-password', $user->fresh()->password))->toBeTrue();
});
