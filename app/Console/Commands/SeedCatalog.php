<?php

namespace App\Console\Commands;

use App\Models\Product;
use Database\Seeders\CategorySeeder;
use Database\Seeders\ProductSeeder;
use Database\Seeders\ProductVariantSeeder;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('app:seed-catalog')]
#[Description('Seed the demo catalog when no products exist')]
class SeedCatalog extends Command
{
    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        if (Product::query()->exists()) {
            $this->components->info(
                'Products already exist; catalog seeding skipped.',
            );

            return self::SUCCESS;
        }

        foreach ([
            CategorySeeder::class,
            ProductSeeder::class,
            ProductVariantSeeder::class,
        ] as $seeder) {
            $this->call($seeder);
        }

        $this->components->info('Catalog seeded.');

        return self::SUCCESS;
    }
}
