#!/usr/bin/env node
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

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      const filePath = path.join(DIST, urlPath === '/' ? 'index.html' : urlPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        const ext = path.extname(filePath);
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        fs.createReadStream(filePath).pipe(res);
      } else {
        res.writeHead(404);
        res.end('Not found');
      }
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function run() {
  const { server, port } = await startServer();
  const baseUrl = `http://127.0.0.1:${port}`;
  const browser = await playwright.chromium.launch({ channel: 'chrome', headless: true });

  const consoleErrors = [];
  const pageErrors = [];
  const externalRequests = [];

  try {
    const context = await browser.newContext({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 });
    const page = await context.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(String(err)));
    page.on('request', (req) => {
      const u = req.url();
      if (!u.startsWith(baseUrl) && !u.startsWith('data:')) {
        externalRequests.push(u);
      }
    });

    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.waitForTimeout(450);

    // Verify zero scrollbars inside 960x540 itch.io embed frame
    const layoutCheck = await page.evaluate(() => ({
      scrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
      scrollH: document.documentElement.scrollHeight,
      clientH: document.documentElement.clientHeight,
      state: window.SerpQuest.getState(),
    }));
    console.log('Initial state & embed check:', JSON.stringify(layoutCheck));
    if (layoutCheck.scrollW > layoutCheck.clientW || layoutCheck.scrollH > layoutCheck.clientH) {
      throw new Error(`Unexpected scrollbars in 960x540 embed: ${JSON.stringify(layoutCheck)}`);
    }

    // 1. Capture Title Screen (screenshot-1.png)
    const shot1 = path.join(PRESS, 'screenshot-1.png');
    await page.screenshot({ path: shot1 });
    fs.copyFileSync(shot1, path.join(BRAIN_DIR, 'screenshot-1-title.png'));

    // 2. Verify Credits & Resources Modal & all 4 external links
    await page.evaluate(() => window.SerpQuest.openCreditsModal());
    await page.waitForTimeout(200);
    const links = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#credits-modal a')).map((a) => ({
        href: a.getAttribute('href'),
        target: a.getAttribute('target'),
        rel: a.getAttribute('rel'),
      }))
    );
    console.log('Credits modal links:', JSON.stringify(links));
    if (links.length !== 4) throw new Error('Expected 4 attribution links in credits modal');
    for (const l of links) {
      if (l.target !== '_blank' || !l.rel?.includes('noopener')) {
        throw new Error(`Bad link attributes: ${JSON.stringify(l)}`);
      }
      if (!l.href.startsWith('https://saascity.io')) {
        throw new Error(`OPSEC brand isolation violation — unexpected domain: ${l.href}`);
      }
    }
    await page.screenshot({ path: path.join(BRAIN_DIR, 'inspect-credits-modal.png') });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);

    // 3. Enter World Map via Enter key
    await page.keyboard.press('Enter');
    await page.waitForTimeout(350);
    let st = await page.evaluate(() => window.SerpQuest.getState());
    if (st.screen !== 'map') throw new Error(`Expected map screen, got ${st.screen}`);
    await page.screenshot({ path: path.join(BRAIN_DIR, 'inspect-world-map.png') });

    // 4. Enter World 1 (Page 10 Cavern — Duplicate Slime)
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1600); // let intro banner fade cleanly
    st = await page.evaluate(() => window.SerpQuest.getState());
    if (st.screen !== 'battle' || st.battle.worldIdx !== 0) throw new Error('Failed to enter World 1 battle');

    // Test Lifelines: Hint (H) + 50/50 Prune (F)
    await page.keyboard.press('h');
    await page.waitForTimeout(200);
    await page.keyboard.press('f');
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(BRAIN_DIR, 'inspect-battle-w1-lifelines.png') });

    // Answer Q1 correctly using keyboard 1-4
    let correctKey = String(st.battle.correctIdx + 1);
    await page.keyboard.press(correctKey);
    await page.waitForTimeout(350);
    st = await page.evaluate(() => window.SerpQuest.getState());
    if (st.battle.phase !== 'feedback' || st.battle.bossHp !== 4) {
      throw new Error(`Expected feedback & bossHp=4, got ${JSON.stringify(st.battle)}`);
    }
    await page.screenshot({ path: path.join(BRAIN_DIR, 'inspect-field-note.png') });

    // Continue through remaining 4 hits to defeat Duplicate Slime (and test 1 intentional wrong answer on Q2!)
    await page.keyboard.press('Enter');
    await page.waitForTimeout(250);
    st = await page.evaluate(() => window.SerpQuest.getState());
    const wrongKey = String(((st.battle.correctIdx + 1) % 4) + 1);
    await page.keyboard.press(wrongKey);
    await page.waitForTimeout(350);
    st = await page.evaluate(() => window.SerpQuest.getState());
    if (st.battle.heroHp !== 3) throw new Error(`Expected heroHp=3 after wrong answer, got ${st.battle.heroHp}`);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(200);

    // Finish World 1 boss with 4 more correct hits (triggers Critical Hit at streak 3!)
    for (let hit = 0; hit < 4; hit++) {
      st = await page.evaluate(() => window.SerpQuest.getState());
      await page.keyboard.press(String(st.battle.correctIdx + 1));
      await page.waitForTimeout(320);
      await page.keyboard.press('Enter');
      await page.waitForTimeout(220);
    }
    st = await page.evaluate(() => window.SerpQuest.getState());
    if (st.screen !== 'victory') throw new Error(`Expected victory after 5 hits, got ${st.screen}`);
    console.log('World 1 Boss defeated cleanly!');

    // 5. Jump to World 4 (Schema Spire — Crawl-Budget Dragon) for dramatic battle screenshot-2.png!
    await page.keyboard.press('Escape'); // back to map
    await page.waitForTimeout(250);
    await page.keyboard.press('4'); // select World 4
    await page.waitForTimeout(180);
    await page.keyboard.press('Enter'); // enter Schema Spire
    await page.waitForTimeout(1600);
    // Score 2 quick hits so Streak x2 flame + Dragon damaged HP bar show cleanly in screenshot-2!
    for (let i = 0; i < 2; i++) {
      st = await page.evaluate(() => window.SerpQuest.getState());
      await page.keyboard.press(String(st.battle.correctIdx + 1));
      await page.waitForTimeout(320);
      await page.keyboard.press('Enter');
      await page.waitForTimeout(250);
    }
    const shot2 = path.join(PRESS, 'screenshot-2.png');
    await page.screenshot({ path: shot2 });
    fs.copyFileSync(shot2, path.join(BRAIN_DIR, 'screenshot-2-battle.png'));

    // Also inspect World 5 (Rank #1 Citadel — Algorithm Boss)
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    await page.keyboard.press('5');
    await page.waitForTimeout(150);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1600);
    await page.screenshot({ path: path.join(BRAIN_DIR, 'inspect-battle-w5-algo.png') });

    // 6. Test Victory / Rank Certification + Result Card PNG export (screenshot-3.png)
    await page.evaluate(() => window.SerpQuest._jumpToVictoryDemo());
    await page.waitForTimeout(500);
    const shot3 = path.join(PRESS, 'screenshot-3.png');
    await page.screenshot({ path: shot3 });
    fs.copyFileSync(shot3, path.join(BRAIN_DIR, 'screenshot-3-victory.png'));

    const cardCheck = await page.evaluate(() => {
      const url = window.SerpQuest._resultCard.renderCardDataUrl({
        modeLabel: 'W5 · Rank #1 Citadel',
        headline: 'RANK #1 CITADEL CONQUERED!',
        score: 950,
        accuracy: 100,
        correct: 5,
        total: 5,
        maxStreak: 5,
        worldsClearedCount: 5,
        codexCount: 28,
        rankShort: 'DR 90',
        rankTitle: 'SERP GRANDMASTER',
      });
      return { ok: url.startsWith('data:image/png;base64,'), len: url.length, url };
    });
    if (!cardCheck.ok) throw new Error('Result card PNG export failed');
    const cardBuf = Buffer.from(cardCheck.url.split(',')[1], 'base64');
    fs.writeFileSync(path.join(BRAIN_DIR, 'inspect-rank-card.png'), cardBuf);
    console.log('Rank Certificate PNG verified:', cardBuf.length, 'bytes');

    // 7. Test Mute toggle (M), Codex, and Endless mode
    await page.keyboard.press('m');
    await page.keyboard.press('Escape'); // map
    await page.waitForTimeout(150);
    await page.keyboard.press('Escape'); // title
    await page.waitForTimeout(150);
    await page.keyboard.press('ArrowDown'); // Endless
    await page.keyboard.press('ArrowDown'); // Codex
    await page.keyboard.press('Enter');
    await page.waitForTimeout(250);
    st = await page.evaluate(() => window.SerpQuest.getState());
    if (st.screen !== 'codex') throw new Error(`Expected codex, got ${st.screen}`);
    await page.screenshot({ path: path.join(BRAIN_DIR, 'inspect-codex.png') });

    if (consoleErrors.length > 0) {
      throw new Error(`Console errors detected: ${consoleErrors.join(' | ')}`);
    }
    if (pageErrors.length > 0) {
      throw new Error(`Uncaught page errors: ${pageErrors.join(' | ')}`);
    }
    if (externalRequests.length > 0) {
      throw new Error(`External network requests detected (must be 100% offline): ${externalRequests.join(' | ')}`);
    }

    console.log('ALL VERIFICATION CHECKS PASSED: 0 console errors, 0 page errors, 0 external network requests!');
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error('VERIFY FAILED:', err);
  process.exit(1);
});
