<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $legacyAdmin = User::query()
            ->where('email', 'admin@lilivm.test')
            ->first();

        if ($legacyAdmin && ! $legacyAdmin->orders()->exists()) {
            $legacyAdmin->delete();
        }

        $admin = User::firstOrNew(['email' => 'admin@atelier-lilivm.test']);

        $admin->forceFill([
            'name' => 'Atelier Lilivm Admin',
            'password' => Hash::make('admin123!'),
            'role' => User::ROLE_ADMIN,
            'email_verified_at' => now(),
        ])->save();
    }
}
