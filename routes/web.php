<?php

use App\Http\Controllers\GameController;
use Illuminate\Support\Facades\Route;

Route::get('/', [GameController::class, 'index'])->name('game.index');

Route::prefix('api/game')->group(function () {
    Route::get('/load', [GameController::class, 'load'])->name('game.load');
    Route::post('/save', [GameController::class, 'save'])->name('game.save');
    Route::post('/reset', [GameController::class, 'reset'])->name('game.reset');
});
