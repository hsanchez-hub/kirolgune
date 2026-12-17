<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('instalazioak', function (Blueprint $table) {
            $table->id();
            $table->string('izena')->unique();
            $table->string('mota');
            $table->boolean('aktiboa')->default(true);
            $table->timestamps();
        });

        Schema::create('erreserbak', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->restrictOnDelete();
            $table->foreignId('instalazioa_id')->constrained('instalazioak')->restrictOnDelete();
            $table->dateTime('hasiera');
            $table->dateTime('amaiera');
            $table->string('egoera')->default('berretsita');
            $table->timestamps();
            $table->index(['instalazioa_id', 'hasiera', 'amaiera']);
        });

        Schema::create('jarduerak', function (Blueprint $table) {
            $table->id();
            $table->string('izena');
            $table->foreignId('instalazioa_id')->constrained('instalazioak')->restrictOnDelete();
            $table->foreignId('begiralea_id')->nullable()->constrained('users')->nullOnDelete();
            $table->dateTime('hasiera');
            $table->dateTime('amaiera');
            $table->unsignedInteger('plazak');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('jarduerak');
        Schema::dropIfExists('erreserbak');
        Schema::dropIfExists('instalazioak');
    }
};
