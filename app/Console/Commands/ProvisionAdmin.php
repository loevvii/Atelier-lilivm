<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('app:provision-admin')]
#[Description('Create the initial administrator if it does not already exist')]
class ProvisionAdmin extends Command
{
    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $email = (string) config('app.admin.email');
        $password = (string) config('app.admin.password');

        if ($password === '') {
            $this->components->error(
                'Set ADMIN_PASSWORD before running app:provision-admin.',
            );

            return self::FAILURE;
        }

        $admin = User::query()->where('email', $email)->first();

        if ($admin instanceof User) {
            $changes = [];

            if (! $admin->isAdmin()) {
                $changes['role'] = User::ROLE_ADMIN;
            }

            if ($admin->email_verified_at === null) {
                $changes['email_verified_at'] = now();
            }

            if ($changes !== []) {
                $admin->forceFill($changes)->save();
            }

            $this->components->info(
                "Administrator [{$email}] already exists; password left unchanged.",
            );

            return self::SUCCESS;
        }

        $admin = new User;
        $admin->forceFill([
            'name' => 'Atelier Lilivm Admin',
            'email' => $email,
            'password' => $password,
            'role' => User::ROLE_ADMIN,
            'email_verified_at' => now(),
        ])->save();

        $this->components->info("Administrator [{$email}] created.");

        return self::SUCCESS;
    }
}
