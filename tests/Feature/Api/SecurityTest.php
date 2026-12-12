<?php

use App\Models\User;
use Laravel\Sanctum\Sanctum;

test('logging out revokes the current bearer token', function () {
    $user = User::factory()->create(['password' => 'password123']);

    $login = $this->postJson('/api/login', [
        'email' => $user->email,
        'password' => 'password123',
    ])->assertOk();

    $token = $login->json('token');

    $this->withToken($token)->postJson('/api/logout')->assertOk();

    // Feature tests reuse the application instance, so clear cached guards
    // before asserting that the revoked token is rejected.
    $this->app['auth']->forgetGuards();

    $this->withToken($token)->getJson('/api/user')->assertUnauthorized();

    expect($user->tokens()->count())->toBe(0);
});

test('invalid and expired bearer tokens are rejected', function () {
    $this->withToken('not-a-real-token')
        ->getJson('/api/user')
        ->assertUnauthorized();

    $user = User::factory()->create();
    $expiredToken = $user->createToken('expired-token');
    $expiredToken->accessToken->forceFill([
        'expires_at' => now()->subMinute(),
    ])->save();

    $this->withToken($expiredToken->plainTextToken)
        ->getJson('/api/user')
        ->assertUnauthorized();
});

test('authentication responses never expose password hashes', function () {
    $response = $this->postJson('/api/register', [
        'name' => 'Secure Customer',
        'email' => 'secure@example.com',
        'password' => 'password123',
        'password_confirmation' => 'password123',
    ])->assertCreated();

    expect($response->json('user'))->not->toHaveKey('password')
        ->and($response->json('user'))->not->toHaveKey('remember_token')
        ->and($response->json('token'))->toBeString();
});

test('customers cannot assign themselves an administrator role through profile updates', function () {
    $user = User::factory()->create();

    Sanctum::actingAs($user);

    $this->patchJson('/api/user', [
        'name' => 'Still A Customer',
        'role' => User::ROLE_ADMIN,
        'is_admin' => true,
    ])->assertOk();

    $user->refresh();

    expect($user->role)->toBe(User::ROLE_CUSTOMER)
        ->and($user->isAdmin())->toBeFalse();
});
