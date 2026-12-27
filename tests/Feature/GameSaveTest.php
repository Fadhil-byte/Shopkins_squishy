<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class GameSaveTest extends TestCase
{
    use RefreshDatabase;

    public function test_game_homepage_renders(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertSee('Shopkins Squishy');
        $response->assertSee('Squish Test Studio');
    }

    public function test_game_state_can_be_saved_loaded_and_reset(): void
    {
        $playerKey = 'sq_test_player_12345';
        $payload = [
            'player_key' => $playerKey,
            'state' => [
                'shopName' => 'Kios Kayu Manis',
                'coins' => 340,
                'upgrades' => [
                    'shopLevel' => 2,
                    'glassLevel' => 1,
                    'autoCashierLevel' => 1,
                ],
                'stats' => [
                    'totalSold' => 9,
                ],
            ],
        ];

        $this->postJson('/api/game/save', $payload)
            ->assertOk()
            ->assertJson(['saved' => true]);

        $this->getJson('/api/game/load?player_key=' . $playerKey)
            ->assertOk()
            ->assertJson([
                'found' => true,
                'state' => [
                    'shopName' => 'Kios Kayu Manis',
                    'coins' => 340,
                ],
            ]);

        $this->postJson('/api/game/reset', ['player_key' => $playerKey])
            ->assertOk()
            ->assertJson(['reset' => true]);

        $this->getJson('/api/game/load?player_key=' . $playerKey)
            ->assertOk()
            ->assertJson(['found' => false]);
    }
}
