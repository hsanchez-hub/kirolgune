<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('abizena', 100)->nullable();
            $table->date('jaiotze_data')->nullable();
            $table->string('rola', 20)->default('arrunta');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['abizena', 'jaiotze_data', 'rola']);
        });
    }
};
