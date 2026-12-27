import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const rootDir = process.cwd();
const buildAssetsDir = path.join(rootDir, 'public', 'build', 'assets');
const manifestPath = path.join(rootDir, 'public', 'build', 'manifest.json');
const pagesAssetsDir = path.join(rootDir, 'assets');
const bladePath = path.join(rootDir, 'resources', 'views', 'game.blade.php');
const outHtmlPath = path.join(rootDir, 'index.html');

// 1. Build fresh Vite bundle for Laravel
execSync('npm.cmd run build', { stdio: 'inherit' });

// 2. Read Vite manifest to locate compiled CSS & JS filenames
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const jsEntry = manifest['resources/js/app.js']?.file;
const cssEntry = manifest['resources/css/app.css']?.file;

if (!jsEntry || !cssEntry) {
    throw new Error('Vite manifest missing resources/js/app.js or resources/css/app.css');
}

const jsName = path.basename(jsEntry);
const cssName = path.basename(cssEntry);

// 3. Refresh root ./assets folder for GitHub Pages
fs.rmSync(pagesAssetsDir, { recursive: true, force: true });
fs.mkdirSync(pagesAssetsDir, { recursive: true });
fs.copyFileSync(path.join(buildAssetsDir, jsName), path.join(pagesAssetsDir, jsName));
fs.copyFileSync(path.join(buildAssetsDir, cssName), path.join(pagesAssetsDir, cssName));

// 4. Generate static root index.html from game.blade.php
let html = fs.readFileSync(bladePath, 'utf8');
html = html.replace('<meta name="csrf-token" content="{{ csrf_token() }}">', '<meta name="csrf-token" content="">');
html = html.replace(
    "@vite(['resources/css/app.css', 'resources/js/app.js'])",
    `<script>window.__STATIC_PAGES__ = true;</script>\n    <link rel="stylesheet" href="./assets/${cssName}">\n    <script type="module" src="./assets/${jsName}"></script>`
);

fs.writeFileSync(outHtmlPath, html, 'utf8');
console.log(`Generated static GitHub Pages bundle:\n- index.html\n- assets/${cssName}\n- assets/${jsName}`);
