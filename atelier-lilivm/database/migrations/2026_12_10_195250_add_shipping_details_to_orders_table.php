<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->string('shipping_name')->nullable()->after('shipping_address');
            $table->string('shipping_phone', 30)->nullable()->after('shipping_name');
            $table->string('shipping_city', 100)->nullable()->after('shipping_phone');
            $table->string('shipping_province', 100)->nullable()->after('shipping_city');
            $table->string('shipping_postal_code', 20)->nullable()->after('shipping_province');
            $table->text('delivery_instructions')->nullable()->after('shipping_postal_code');
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn([
                'shipping_name',
                'shipping_phone',
                'shipping_city',
                'shipping_province',
                'shipping_postal_code',
                'delivery_instructions',
            ]);
        });
    }
};
