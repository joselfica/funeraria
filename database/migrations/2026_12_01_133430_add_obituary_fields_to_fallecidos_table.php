<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('deceased', function (Blueprint $table) {
            if (! Schema::hasColumn('deceased', 'publish_obituary')) {
                $table->boolean('publish_obituary')->default(false);
            }
            if (! Schema::hasColumn('deceased', 'obituary_until')) {
                $table->timestamp('obituary_until')->nullable();
            }
            if (! Schema::hasColumn('deceased', 'funeral_info')) {
                $table->string('funeral_info')->nullable();
            }
            if (! Schema::hasColumn('deceased', 'epitaph')) {
                $table->string('epitaph', 255)->nullable();
            }
            if (! Schema::hasColumn('deceased', 'candles_count')) {
                $table->unsignedInteger('candles_count')->default(0);
            }
        });
    }

    public function down(): void
    {
        Schema::table('deceased', function (Blueprint $table) {
            $table->dropColumn([
                'publish_obituary',
                'obituary_until',
                'funeral_info',
                'epitaph',
                'candles_count',
            ]);
        });
    }
};