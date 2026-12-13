#!/usr/bin/env node
// Generates crisp, 100% authentic pixel-art promotional assets directly from the real game engine:
// - press-kit/cover-630x500.png (itch.io standard cover)
// - press-kit/banner-1280x720.png (GameJolt / IndieDB / OpenGraph standard banner)

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const playwright = require('/opt/homebrew/lib/node_modules/playwright');

const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const DIST = path.join(ROOT, 'dist');
const PRESS = path.join(ROOT, 'press-kit');
const BRAIN_DIR = '/Users/ghosty/.gemini/antigravity/brain/c1fbb772-4698-4545-863b-44750ba1f296';

fs.mkdirSync(PRESS, { recursive: true });
fs.mkdirSync(BRAIN_DIR, { recursive: true });

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const p = (req.url || '/').split('?')[0];
      const f = path.join(DIST, p === '/' ? 'index.html' : p);
      if (fs.existsSync(f) && fs.statSync(f).isFile()) {
        const mime = f.endsWith('.js') ? 'application/javascript' : f.endsWith('.css') ? 'text/css' : 'text/html';
        res.writeHead(200, { 'Content-Type': mime });
        fs.createReadStream(f).pipe(res);
      } else {
        res.writeHead(404);
        res.end('404');
      }
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

async function run() {
  const { server, port } = await startServer();
  const browser = await playwright.chromium.launch({ channel: 'chrome', headless: true });

  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);

    // 1. Render Cover Art: 315x250 logical pixel canvas -> exact 2x upscale to 630x500 PNG
    const coverB64 = await page.evaluate(() => {
      const SQ = window.SerpQuest;
      const PAL = SQ._pal;
      const Font = SQ._font;
      const Spr = SQ._sprites;
      const Scn = SQ._scenes;

      const base = document.createElement('canvas');
      base.width = 315;
      base.height = 250;
      const ctx = base.getContext('2d');
      ctx.imageSmoothingEnabled = false;

      // Render title twilight panorama centered into 315x250
      const bg = document.createElement('canvas');
      bg.width = 480; bg.height = 270;
      const bctx = bg.getContext('2d');
      Scn.drawTitleBackdrop(bctx, 2.2);
      ctx.drawImage(bg, -95, -10);

      // Subtle bottom dark vignette ground
      ctx.fillStyle = '#181426';
      ctx.fillRect(0, 186, 315, 64);
      ctx.fillStyle = '#2c2745';
      ctx.fillRect(0, 186, 315, 4);
      ctx.fillStyle = '#3c5e48';
      for (let x = 0; x < 315; x += 4) ctx.fillRect(x, 184 + (x % 8 === 0 ? 0 : 1), 3, 3);

      // Outer golden pixel frame
      ctx.fillStyle = PAL.ink;
      ctx.fillRect(0, 0, 315, 4); ctx.fillRect(0, 246, 315, 4);
      ctx.fillRect(0, 0, 4, 250); ctx.fillRect(311, 0, 4, 250);
      ctx.fillStyle = PAL.gold;
      ctx.fillRect(2, 2, 311, 2); ctx.fillRect(2, 246, 311, 2);
      ctx.fillRect(2, 2, 2, 246); ctx.fillRect(311, 2, 2, 246);

      // Hero Knight (left) vs Dragon & Slime (right) battle standoff!
      Spr.drawHero(ctx, 'attack', 22, 146, 2);
      Spr.drawBoss(ctx, 'dragon', 0, 212, 114, 2);
      Spr.drawBoss(ctx, 'slime', 0, 150, 146, 2, { noExtras: true });

      // Sparkling clash particles between sword & monsters
      const sparks = [[116,158,PAL.goldLight],[126,152,PAL.cyan],[122,166,PAL.white],[134,160,PAL.amber],[112,148,PAL.goldLight]];
      sparks.forEach(([x,y,c]) => { ctx.fillStyle = c; ctx.fillRect(x, y, 3, 3); });

      // Crown & Giant Metallic Title
      Spr.drawIcon(ctx, 'crown', 146, 14, 2);
      Font.draw(ctx, 'SERP QUEST', 158, 34, PAL.gold, {
        scale: 4, align: 'center', outline: PAL.ink, gradientTop: '#fff8bf', gradientBot: '#c76d28'
      });

      // Tagline banner
      ctx.fillStyle = 'rgba(20, 16, 28, 0.85)';
      ctx.fillRect(24, 72, 267, 17);
      ctx.fillStyle = PAL.gold;
      ctx.fillRect(24, 72, 267, 1); ctx.fillRect(24, 88, 267, 1);
      Font.draw(ctx, '16-BIT PIXEL-ART SEO RPG ADVENTURE', 158, 77, PAL.goldLight, {
        align: 'center', shadow: PAL.ink
      });

      // Bottom feature strip + attribution
      Scn.drawRPGBox(ctx, 14, 206, 287, 32, 'navy');
      Font.draw(ctx, '5 WORLDS · 5 BOSSES · 40 REAL SEO BATTLES', 158, 214, PAL.white, {
        align: 'center', shadow: PAL.ink
      });
      Font.draw(ctx, 'BUILT BY SAASCITY.IO', 158, 226, PAL.cyan, { align: 'center', shadow: PAL.ink });

      // Exact 2x crisp-edges upscale to 630x500
      const out = document.createElement('canvas');
      out.width = 630; out.height = 500;
      const octx = out.getContext('2d');
      octx.imageSmoothingEnabled = false;
      octx.drawImage(base, 0, 0, 630, 500);
      return out.toDataURL('image/png').split(',')[1];
    });

    const coverPath = path.join(PRESS, 'cover-630x500.png');
    fs.writeFileSync(coverPath, Buffer.from(coverB64, 'base64'));
    fs.copyFileSync(coverPath, path.join(BRAIN_DIR, 'cover-630x500.png'));

    // 2. Render Wide Banner: 640x360 logical pixel canvas -> exact 2x upscale to 1280x720 PNG
    const bannerB64 = await page.evaluate(() => {
      const SQ = window.SerpQuest;
      const PAL = SQ._pal;
      const Font = SQ._font;
      const Spr = SQ._sprites;
      const Scn = SQ._scenes;

      const base = document.createElement('canvas');
      base.width = 640;
      base.height = 360;
      const ctx = base.getContext('2d');
      ctx.imageSmoothingEnabled = false;

      // Sky gradient + Bayer dither across 640x360
      const bands = [
        [0, 56, '#14122b'], [56, 56, '#23204a'], [112, 48, '#3f3263'],
        [160, 44, '#734060'], [204, 40, '#b55b4b'], [244, 40, '#e39246'],
      ];
      bands.forEach(([y, h, col]) => { ctx.fillStyle = col; ctx.fillRect(0, y, 640, h); });

      // Twinkling stars
      for (let i = 0; i < 64; i++) {
        const sx = (i * 89 + 19) % 640;
        const sy = (i * 37 + 11) % 130;
        ctx.fillStyle = i % 3 === 0 ? PAL.goldLight : '#7d80b8';
        ctx.fillRect(sx, sy, i % 7 === 0 ? 2 : 1, i % 7 === 0 ? 2 : 1);
      }

      // Setting sun center-left
      ctx.fillStyle = '#ffd36e';
      ctx.fillRect(280, 210, 80, 52);
      ctx.fillRect(268, 224, 104, 30);
      ctx.fillStyle = '#fff5bd';
      ctx.fillRect(296, 220, 48, 32);

      // Distant SaaSCity pixel towers on left horizon
      const towers = [[24,186,22,74],[52,168,26,92],[84,196,20,64],[110,162,28,98],[144,184,22,76]];
      towers.forEach(([bx,by,bw,bh], idx) => {
        ctx.fillStyle = '#1e1836'; ctx.fillRect(bx, by, bw, bh);
        ctx.fillStyle = '#332854'; ctx.fillRect(bx, by, 3, bh);
        for (let wy = by + 6; wy < by + bh - 10; wy += 7) {
          for (let wx = bx + 5; wx < bx + bw - 5; wx += 6) {
            if ((wx + wy + idx) % 3 !== 0) {
              ctx.fillStyle = PAL.amber;
              ctx.fillRect(wx, wy, 3, 3);
            }
          }
        }
      });

      // Rank #1 Citadel on right horizon
      ctx.fillStyle = '#24203d'; ctx.fillRect(460, 146, 148, 118);
      [[468,112,24],[518,92,32],[574,114,24]].forEach(([sx,sy,sw], i) => {
        ctx.fillStyle = '#2f2c52'; ctx.fillRect(sx, sy + 18, sw, 140);
        for (let r = 0; r < 18; r++) {
          const w2 = Math.max(2, Math.floor((r / 18) * (sw + 6)));
          ctx.fillStyle = i === 1 ? PAL.gold : PAL.red;
          ctx.fillRect(sx + Math.floor(sw / 2 - w2 / 2), sy + r, w2, 1);
        }
        ctx.fillStyle = PAL.goldLight;
        ctx.fillRect(sx + Math.floor(sw / 2) - 3, sy + 26, 6, 10);
      });

      // Foreground cobblestone battle plateau
      ctx.fillStyle = '#191529'; ctx.fillRect(0, 260, 640, 100);
      ctx.fillStyle = '#2d2847'; ctx.fillRect(0, 260, 640, 6);
      ctx.fillStyle = PAL.gold; ctx.fillRect(0, 260, 640, 2);

      // Left Hero Knight (3x grand scale!)
      Spr.drawHero(ctx, 'attack', 38, 198, 3);

      // All 5 Iconic SEO Bosses arrayed across the right side!
      Spr.drawBoss(ctx, 'slime', 0, 224, 214, 2, { noExtras: true });
      Spr.drawBoss(ctx, 'specter', 0, 294, 196, 2);
      Spr.drawBoss(ctx, 'golem', 0, 368, 206, 2);
      Spr.drawBoss(ctx, 'dragon', 0, 444, 192, 2);
      Spr.drawBoss(ctx, 'algo', 0, 536, 188, 2);

      // Giant Title Header across Top
      Spr.drawIcon(ctx, 'crown', 309, 14, 2);
      Font.draw(ctx, 'SERP QUEST', 320, 36, PAL.gold, {
        scale: 5, align: 'center', outline: PAL.ink, gradientTop: '#fff8bf', gradientBot: '#c76d28'
      });

      // Subtitle ribbon (cleanly above Citadel spire)
      ctx.fillStyle = 'rgba(20, 16, 28, 0.86)';
      ctx.fillRect(145, 76, 350, 18);
      ctx.fillStyle = PAL.gold;
      ctx.fillRect(145, 76, 350, 1); ctx.fillRect(145, 93, 350, 1);
      Font.draw(ctx, 'CLIMB FROM PAGE 10 CAVERN TO RANK #1 CITADEL', 320, 82, PAL.goldLight, {
        align: 'center', shadow: PAL.ink
      });

      // Feature Strip at Bottom
      Scn.drawRPGBox(ctx, 24, 296, 592, 46, 'navy');
      Font.draw(ctx, '16-BIT PIXEL-ART SEO RPG  ·  5 WORLDS  ·  40 PRACTICAL SEO BATTLES  ·  CHIPTUNE AUDIO', 320, 307, PAL.white, {
        align: 'center', shadow: PAL.ink
      });
      Font.draw(ctx, 'PLAY FREE IN BROWSER  ·  BUILT BY SAASCITY.IO', 320, 323, PAL.cyan, {
        align: 'center', shadow: PAL.ink
      });

      // Outer border
      ctx.fillStyle = PAL.gold;
      ctx.fillRect(0, 0, 640, 2); ctx.fillRect(0, 358, 640, 2);
      ctx.fillRect(0, 0, 2, 360); ctx.fillRect(638, 0, 2, 360);

      // Exact 2x upscale to 1280x720
      const out = document.createElement('canvas');
      out.width = 1280; out.height = 720;
      const octx = out.getContext('2d');
      octx.imageSmoothingEnabled = false;
      octx.drawImage(base, 0, 0, 1280, 720);
      return out.toDataURL('image/png').split(',')[1];
    });

    const bannerPath = path.join(PRESS, 'banner-1280x720.png');
    fs.writeFileSync(bannerPath, Buffer.from(bannerB64, 'base64'));
    fs.copyFileSync(bannerPath, path.join(BRAIN_DIR, 'banner-1280x720.png'));

    console.log('Generated crisp pixel-art press-kit assets:');
    console.log(' ', coverPath);
    console.log(' ', bannerPath);
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error('PRESS ART FAILED:', err);
  process.exit(1);
});
