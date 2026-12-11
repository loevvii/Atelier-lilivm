<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasColumn('carts', 'user_id')) {
            return;
        }

        Schema::table('carts', function (Blueprint $table) {
            $table->foreignId('user_id')
                ->nullable()
                ->after('id')
                ->constrained()
                ->cascadeOnDelete();

            $table->unique('user_id');
        });
    }

    public function down(): void
    {
        // `user_id` is part of the canonical create_carts_table migration.
        // This repair migration must not remove the canonical column.
    }
};
