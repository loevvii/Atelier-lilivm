<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use RuntimeException;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $email = (string) config('app.admin.email', 'admin@atelier-lilivm.test');
        $password = (string) config('app.admin.password', '');

        if ($password === '') {
            if (app()->isProduction()) {
                throw new RuntimeException(
                    'Set ADMIN_EMAIL and ADMIN_PASSWORD before seeding an administrator in production.',
                );
            }

            $password = 'admin123!';
        }

        $legacyAdmin = User::query()
            ->where('email', 'admin@lilivm.test')
            ->first();

        if ($legacyAdmin && ! $legacyAdmin->orders()->exists()) {
            $legacyAdmin->delete();
        }

        $admin = User::firstOrNew(['email' => $email]);

        $admin->forceFill([
            'name' => 'Atelier Lilivm Admin',
            'password' => Hash::make($password),
            'role' => User::ROLE_ADMIN,
            'email_verified_at' => now(),
        ])->save();
    }
}
