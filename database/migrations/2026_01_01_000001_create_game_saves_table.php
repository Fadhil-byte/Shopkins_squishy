<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('game_saves', function (Blueprint $table) {
            $table->id();
            $table->string('player_key', 64)->unique();
            $table->string('shop_name', 100)->default('Lapak Squishyku');
            $table->integer('coins')->default(0);
            $table->integer('shop_level')->default(1);
            $table->integer('total_sold')->default(0);
            $table->longText('state_json');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('game_saves');
    }
};
