<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\Sanctum;

test('a customer can register and receives a token', function () {
    $response = $this->postJson('/api/register', [
        'name' => 'Test Customer',
        'email' => 'customer@example.com',
        'password' => 'password123',
        'password_confirmation' => 'password123',
    ]);

    $response->assertCreated()
        ->assertJsonPath('user.email', 'customer@example.com')
        ->assertJsonPath('user.role', User::ROLE_CUSTOMER)
        ->assertJsonStructure([
            'user' => ['id', 'name', 'email', 'role'],
            'token',
            'token_type',
        ]);

    $user = User::query()->where('email', 'customer@example.com')->firstOrFail();

    expect($user->isAdmin())->toBeFalse()
        ->and(Hash::check('password123', $user->password))->toBeTrue();
});

test('registration ignores attempted admin role assignment', function () {
    $this->postJson('/api/register', [
        'name' => 'Sneaky',
        'email' => 'sneaky@example.com',
        'password' => 'password123',
        'password_confirmation' => 'password123',
        'role' => User::ROLE_ADMIN,
    ])->assertCreated();

    expect(User::query()->where('email', 'sneaky@example.com')->firstOrFail()->isAdmin())->toBeFalse();
});

test('a customer can log in, fetch their profile, and log out', function () {
    $user = User::factory()->create(['password' => 'password123']);

    $login = $this->postJson('/api/login', [
        'email' => $user->email,
        'password' => 'password123',
    ]);

    $login->assertOk()->assertJsonStructure(['user', 'token', 'token_type']);

    $token = $login->json('token');

    $this->withToken($token)
        ->getJson('/api/user')
        ->assertOk()
        ->assertJsonPath('data.email', $user->email)
        ->assertJsonPath('data.role', User::ROLE_CUSTOMER);

    $this->withToken($token)->postJson('/api/logout')->assertOk();

    expect($user->tokens()->count())->toBe(0);
});

test('invalid credentials are rejected', function () {
    $user = User::factory()->create(['password' => 'password123']);

    $this->postJson('/api/login', [
        'email' => $user->email,
        'password' => 'wrong-password',
    ])->assertUnprocessable()
        ->assertJsonValidationErrors('email');
});

test('protected endpoints require authentication', function () {
    $this->getJson('/api/user')->assertUnauthorized();
    $this->getJson('/api/cart')->assertUnauthorized();
    $this->postJson('/api/checkout', ['shipping_address' => '123 Test St'])->assertUnauthorized();
});

test('a customer can update their profile', function () {
    $user = User::factory()->create();

    Sanctum::actingAs($user);

    $this->patchJson('/api/user', [
        'name' => 'Updated Name',
        'contact_number' => '0917 555 0100',
    ])->assertOk()
        ->assertJsonPath('data.name', 'Updated Name')
        ->assertJsonPath('data.contact_number', '0917 555 0100');

    expect($user->fresh()->name)->toBe('Updated Name')
        ->and($user->fresh()->contact_number)->toBe('0917 555 0100');
});

test('profile updates reject duplicate email addresses', function () {
    $user = User::factory()->create(['email' => 'one@example.com']);
    $other = User::factory()->create(['email' => 'two@example.com']);

    Sanctum::actingAs($user);

    $this->patchJson('/api/user', [
        'email' => $other->email,
    ])->assertUnprocessable()
        ->assertJsonValidationErrors('email');

    expect($user->fresh()->email)->toBe('one@example.com');
});
