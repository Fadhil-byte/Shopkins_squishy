import './bootstrap';
import { ShopkinsSquishyGame } from './game/engine';

document.addEventListener('DOMContentLoaded', () => {
    const appRoot = document.getElementById('shopkins-squishy-app');
    if (appRoot) {
        const game = new ShopkinsSquishyGame();
        window.__squishyGame = game;
        game.init();
    }
});
