<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GameSave extends Model
{
    protected $fillable = [
        'player_key',
        'shop_name',
        'coins',
        'shop_level',
        'total_sold',
        'state_json',
    ];

    protected $casts = [
        'coins' => 'integer',
        'shop_level' => 'integer',
        'total_sold' => 'integer',
    ];
}
