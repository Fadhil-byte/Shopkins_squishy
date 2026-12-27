<?php

namespace App\Http\Controllers;

use App\Models\GameSave;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class GameController extends Controller
{
    public function index(): View
    {
        return view('game');
    }

    public function load(Request $request): JsonResponse
    {
        $playerKey = $request->query('player_key');

        if (!is_string($playerKey) || strlen($playerKey) < 6 || strlen($playerKey) > 64) {
            return response()->json(['found' => false, 'state' => null]);
        }

        $save = GameSave::where('player_key', $playerKey)->first();

        if (!$save) {
            return response()->json(['found' => false, 'state' => null]);
        }

        $decoded = json_decode($save->state_json, true);

        return response()->json([
            'found' => is_array($decoded),
            'state' => $decoded,
            'updated_at' => $save->updated_at?->toIso8601String(),
        ]);
    }

    public function save(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'player_key' => ['required', 'string', 'min:6', 'max:64'],
            'state' => ['required', 'array'],
        ]);

        $state = $validated['state'];

        $save = GameSave::updateOrCreate(
            ['player_key' => $validated['player_key']],
            [
                'shop_name' => (string) ($state['shopName'] ?? 'Lapak Squishyku'),
                'coins' => (int) ($state['coins'] ?? 0),
                'shop_level' => (int) ($state['upgrades']['shopLevel'] ?? 1),
                'total_sold' => (int) ($state['stats']['totalSold'] ?? 0),
                'state_json' => json_encode($state),
            ]
        );

        return response()->json([
            'saved' => true,
            'updated_at' => $save->updated_at?->toIso8601String(),
        ]);
    }

    public function reset(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'player_key' => ['required', 'string', 'min:6', 'max:64'],
        ]);

        GameSave::where('player_key', $validated['player_key'])->delete();

        return response()->json(['reset' => true]);
    }
}
