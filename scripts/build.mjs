#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');
const ZIP_PATH = path.join(ROOT, 'seo-pixel-quest-html5.zip');

const JS_ORDER = [
  'palette.js',
  'font.js',
  'audio.js',
  'sprites.js',
  'scenes.js',
  'questions.js',
  'card.js',
  'game.js',
];

fs.mkdirSync(DIST, { recursive: true });

// Assemble self-contained IIFE game.js (works cleanly inside itch.io/GameJolt/Newgrounds iframes & file://)
const parts = JS_ORDER.map((file) => {
  const full = path.join(SRC, file);
  const code = fs.readFileSync(full, 'utf8');
  return `\n/* ===== ${file} ===== */\n${code}\n`;
});

const bundle = `/* SERP QUEST v1.0.0 — 16-Bit Pixel-Art SEO RPG — Built by SaaSCity.io (MIT License) */
(function () {
'use strict';
${parts.join('\n')}
window.SerpQuest = SerpQuest;
})();
`;

fs.writeFileSync(path.join(DIST, 'game.js'), bundle, 'utf8');
fs.copyFileSync(path.join(SRC, 'index.html'), path.join(DIST, 'index.html'));
fs.copyFileSync(path.join(SRC, 'styles.css'), path.join(DIST, 'styles.css'));

// Verify zero external CDN resource dependencies in dist/index.html & dist/styles.css
const html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(DIST, 'styles.css'), 'utf8');
const badDeps = [
  ...html.matchAll(/<(?:script|link|img)[^>]+(?:src|href)="https?:\/\//gi),
  ...css.matchAll(/url\(\s*['"]?https?:\/\//gi),
];
if (badDeps.length > 0) {
  console.error('ERROR: Found external CDN resource dependencies:', badDeps);
  process.exit(1);
}

// Create itch.io / GameJolt / Newgrounds HTML5 zip with index.html at zip root
if (fs.existsSync(ZIP_PATH)) fs.unlinkSync(ZIP_PATH);
execSync(`zip -9 -q "${ZIP_PATH}" index.html styles.css game.js`, { cwd: DIST });

const statHtml = fs.statSync(path.join(DIST, 'index.html')).size;
const statCss = fs.statSync(path.join(DIST, 'styles.css')).size;
const statJs = fs.statSync(path.join(DIST, 'game.js')).size;
const statZip = fs.statSync(ZIP_PATH).size;

console.log('Built SERP QUEST dist/ successfully:');
console.log(`  dist/index.html : ${(statHtml / 1024).toFixed(1)} KB`);
console.log(`  dist/styles.css : ${(statCss / 1024).toFixed(1)} KB`);
console.log(`  dist/game.js    : ${(statJs / 1024).toFixed(1)} KB`);
console.log(`  HTML5 zip       : ${(statZip / 1024).toFixed(1)} KB -> ${ZIP_PATH}`);
