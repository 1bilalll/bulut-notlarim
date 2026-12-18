<?php

use App\Http\Controllers\NotController;
use Illuminate\Support\Facades\Route;

// Sayfalar
Route::get('/', [NotController::class, 'anasayfa'])->name('anasayfa');
Route::get('/hakkinda', [NotController::class, 'hakkinda'])->name('hakkinda');

// API uç noktaları (JSON döner)
Route::get('/api/notlar', [NotController::class, 'apiListe']);
Route::get('/api/notlar/{id}', [NotController::class, 'apiTek'])->whereNumber('id');
