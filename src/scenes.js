// Hand-crafted 16-bit parallax scenes, RPG UI frames, Overworld map, and Title panorama.
// Designed for 480x270 logical pixel canvas.

const SceneRenderer = (() => {
  // Ordered Bayer 2x2 pixel dither band between two colors
  function drawDitherBand(ctx, y, h, w, colA, colB) {
    ctx.fillStyle = colA;
    ctx.fillRect(0, y, w, h);
    ctx.fillStyle = colB;
    for (let py = y; py < y + h; py++) {
      for (let px = (py % 2); px < w; px += 2) {
        ctx.fillRect(px, py, 1, 1);
      }
    }
  }

  // Classic SNES/GBA Double-Beveled RPG Window Box
  function drawRPGBox(ctx, x, y, w, h, variant = 'navy') {
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
    const styles = {
      navy: {
        outer: PAL.ink,
        trimLight: PAL.goldLight,
        trimMid: PAL.gold,
        trimDark: PAL.brassDark,
        bg: PAL.navyDark,
        inner: PAL.navyMid,
      },
      parchment: {
        outer: PAL.ink,
        trimLight: '#fff7e0',
        trimMid: PAL.parchmentBorder,
        trimDark: PAL.woodDark,
        bg: PAL.parchmentBg,
        inner: PAL.parchmentMid,
      },
      stone: {
        outer: PAL.ink,
        trimLight: PAL.silver,
        trimMid: PAL.stoneLight,
        trimDark: PAL.stoneDark,
        bg: '#1c1f2e',
        inner: '#262b40',
      },
      green: {
        outer: PAL.ink,
        trimLight: PAL.lime,
        trimMid: PAL.greenBright,
        trimDark: PAL.greenDark,
        bg: '#193b2c',
        inner: '#23523d',
      },
      red: {
        outer: PAL.ink,
        trimLight: PAL.redBright,
        trimMid: PAL.red,
        trimDark: PAL.redDark,
        bg: '#381520',
        inner: '#4f1d2b',
      }
    };
    const s = styles[variant] || styles.navy;

    // Drop shadow
    ctx.fillStyle = 'rgba(10, 7, 16, 0.55)';
    ctx.fillRect(x + 2, y + 2, w, h);

    // Outer 1px ink border (notched corners for crisp RPG feel)
    ctx.fillStyle = s.outer;
    ctx.fillRect(x + 1, y, w - 2, h);
    ctx.fillRect(x, y + 1, w, h - 2);

    // Metallic / Brass 1px bevel frame
    ctx.fillStyle = s.trimMid;
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    ctx.fillStyle = s.trimLight;
    ctx.fillRect(x + 2, y + 1, w - 4, 1);
    ctx.fillRect(x + 1, y + 2, 1, h - 4);
    ctx.fillStyle = s.trimDark;
    ctx.fillRect(x + 2, y + h - 2, w - 4, 1);
    ctx.fillRect(x + w - 2, y + 2, 1, h - 4);

    // Inner dark separator + fill
    ctx.fillStyle = s.outer;
    ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
    ctx.fillStyle = s.bg;
    ctx.fillRect(x + 3, y + 3, w - 6, h - 6);

    // Subtle top interior sheen
    ctx.fillStyle = s.inner;
    ctx.fillRect(x + 3, y + 3, w - 6, 2);

    // 4 Corner gold rivets
    ctx.fillStyle = s.trimLight;
    ctx.fillRect(x + 2, y + 2, 1, 1);
    ctx.fillRect(x + w - 3, y + 2, 1, 1);
    ctx.fillRect(x + 2, y + h - 3, 1, 1);
    ctx.fillRect(x + w - 3, y + h - 3, 1, 1);
  }

  // Pixel Torch with animated flickering flame
  function drawTorch(ctx, x, y, t, seed = 0) {
    const f = Math.floor(t * 9 + seed) % 3;
    // Soft stepped pixel light halo
    ctx.fillStyle = 'rgba(245, 169, 56, 0.09)';
    ctx.fillRect(x - 16, y - 16, 36, 36);
    ctx.fillStyle = 'rgba(245, 169, 56, 0.14)';
    ctx.fillRect(x - 9, y - 10, 22, 22);
    // Wall bracket & wooden handle
    ctx.fillStyle = PAL.ink;
    ctx.fillRect(x, y + 3, 4, 12);
    ctx.fillStyle = PAL.woodLight;
    ctx.fillRect(x + 1, y + 4, 2, 9);
    ctx.fillStyle = PAL.stoneLight;
    ctx.fillRect(x - 1, y + 6, 6, 2);
    // Flame
    ctx.fillStyle = PAL.red;
    ctx.fillRect(x - 1, y - 3 - (f === 1 ? 1 : 0), 6, 6);
    ctx.fillStyle = PAL.amber;
    ctx.fillRect(x, y - 2 - (f === 2 ? 1 : 0), 4, 5);
    ctx.fillStyle = PAL.goldLight;
    ctx.fillRect(x + 1, y, 2, 3);
    // Rising spark
    const sy = Math.floor((t * 18 + seed * 7) % 14);
    ctx.fillStyle = sy < 7 ? PAL.goldLight : PAL.orange;
    ctx.fillRect(x + 1 + ((sy % 3) - 1), y - 4 - sy, 1, 1);
  }

  // Pixel Pine Tree helper
  function drawPine(ctx, x, baseY, h, colDark, colLight) {
    ctx.fillStyle = PAL.bark;
    ctx.fillRect(x - 2, baseY - 5, 4, 5);
    const tiers = 4;
    for (let i = 0; i < tiers; i++) {
      const ty = baseY - 5 - i * Math.floor(h / tiers);
      const tw = Math.floor((tiers - i + 1) * 4.5);
      const th = Math.floor(h / tiers) + 3;
      for (let r = 0; r < th; r++) {
        const span = Math.max(1, Math.floor(tw * (1 - r / th)));
        ctx.fillStyle = colDark;
        ctx.fillRect(x - span, ty - r, span * 2, 1);
        ctx.fillStyle = colLight;
        ctx.fillRect(x - span + 1, ty - r, Math.max(1, Math.floor(span * 0.8)), 1);
      }
    }
  }

  // Pixel Cloud helper
  function drawCloud(ctx, x, y, w, colMain, colShade) {
    x = Math.round(x); y = Math.round(y);
    ctx.fillStyle = colShade;
    ctx.fillRect(x + 2, y + 6, w - 4, 4);
    ctx.fillStyle = colMain;
    ctx.fillRect(x + 4, y + 2, w - 8, 5);
    ctx.fillRect(x + 10, y, w - 20, 4);
    ctx.fillRect(x, y + 5, w, 3);
  }

  // ==============================================================
  // TITLE SCREEN PANORAMA (480x270): Rank #1 Citadel over SaaSCity
  // ==============================================================
  function drawTitleBackdrop(ctx, t) {
    const W = 480, H = 270;
    // Layered twilight sunset-to-indigo sky with pixel dithering
    ctx.fillStyle = '#16142e'; ctx.fillRect(0, 0, W, 38);
    drawDitherBand(ctx, 36, 6, W, '#16142e', '#24224a');
    ctx.fillStyle = '#24224a'; ctx.fillRect(0, 42, W, 36);
    drawDitherBand(ctx, 76, 6, W, '#24224a', '#3d3363');
    ctx.fillStyle = '#3d3363'; ctx.fillRect(0, 82, W, 30);
    drawDitherBand(ctx, 110, 6, W, '#3d3363', '#6b3e5e');
    ctx.fillStyle = '#6b3e5e'; ctx.fillRect(0, 116, W, 24);
    drawDitherBand(ctx, 138, 6, W, '#6b3e5e', '#ad574c');
    ctx.fillStyle = '#ad574c'; ctx.fillRect(0, 144, W, 22);
    drawDitherBand(ctx, 164, 6, W, '#ad574c', '#db8a46');
    ctx.fillStyle = '#db8a46'; ctx.fillRect(0, 170, W, 30);

    // Pixel Stars twinkling in upper sky
    for (let i = 0; i < 42; i++) {
      const sx = (i * 73 + 17) % W;
      const sy = (i * 29 + 7) % 92;
      const blink = Math.sin(t * 2.4 + i * 1.7) > 0.35;
      ctx.fillStyle = blink ? PAL.goldLight : '#6a6c9e';
      ctx.fillRect(sx, sy, 1, 1);
      if (i % 9 === 0 && blink) {
        ctx.fillRect(sx - 1, sy, 3, 1);
        ctx.fillRect(sx, sy - 1, 1, 3);
      }
    }

    // Golden pixel sun setting low on horizon
    const sunX = 240, sunY = 166;
    ctx.fillStyle = '#ffd36e';
    ctx.fillRect(sunX - 18, sunY - 12, 36, 26);
    ctx.fillRect(sunX - 22, sunY - 7, 44, 16);
    ctx.fillStyle = '#fff5b8';
    ctx.fillRect(sunX - 12, sunY - 8, 24, 16);

    // Parallax drifting clouds
    const c1 = ((t * 6) % (W + 120)) - 90;
    const c2 = ((t * 4 + 220) % (W + 120)) - 90;
    const c3 = ((t * 8 + 380) % (W + 120)) - 90;
    drawCloud(ctx, c1, 56, 62, '#634d7a', '#3d3363');
    drawCloud(ctx, c2, 92, 78, '#96566a', '#6b3e5e');
    drawCloud(ctx, c3, 74, 48, '#75537c', '#493763');

    // Distant mountain range silhouette
    ctx.fillStyle = '#332445';
    const peaks = [
      [0, 184, 95, 138, 190, 184],
      [120, 188, 215, 146, 310, 188],
      [260, 184, 370, 126, 480, 184],
    ];
    peaks.forEach(([x1, y1, mx, my, x2, y2]) => {
      for (let py = my; py <= y1; py++) {
        const frac = (py - my) / (y1 - my);
        const lx = Math.round(mx - (mx - x1) * frac);
        const rx = Math.round(mx + (x2 - mx) * frac);
        ctx.fillRect(lx, py, rx - lx, 1);
      }
    });

    // Distant SaaSCity pixel skyline (left-center horizon, glowing warm amber windows!)
    const towers = [
      [26, 152, 16, 46], [46, 142, 20, 56], [70, 160, 14, 38],
      [88, 136, 22, 62], [114, 150, 18, 48], [136, 164, 14, 34],
      [154, 146, 18, 52],
    ];
    towers.forEach(([bx, by, bw, bh], idx) => {
      ctx.fillStyle = '#201936';
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = '#332852';
      ctx.fillRect(bx, by, 2, bh);
      // Warm amber pixel windows
      for (let wy = by + 4; wy < by + bh - 8; wy += 5) {
        for (let wx = bx + 4; wx < bx + bw - 4; wx += 4) {
          if ((wx + wy + idx) % 3 !== 0) {
            ctx.fillStyle = ((wx + wy + Math.floor(t * 0.4)) % 7 === 0) ? PAL.goldLight : PAL.amber;
            ctx.fillRect(wx, wy, 2, 2);
          }
        }
      }
    });

    // Right Cliff & RANK #1 CITADEL Castle
    ctx.fillStyle = '#1b162e';
    ctx.fillRect(324, 156, 156, 114);
    ctx.fillRect(344, 142, 136, 20);
    // Castle walls & battlements
    ctx.fillStyle = '#2c2947';
    ctx.fillRect(354, 112, 86, 36);
    ctx.fillStyle = '#434169';
    ctx.fillRect(354, 112, 6, 36);
    // 3 Castle spires
    const spires = [[356, 86, 18], [388, 72, 22], [422, 88, 18]];
    spires.forEach(([sx, sy, sw], idx) => {
      ctx.fillStyle = '#2c2947';
      ctx.fillRect(sx, sy + 14, sw, 112 - (sy + 14) + 10);
      ctx.fillStyle = '#4c4b75';
      ctx.fillRect(sx, sy + 14, 3, 112 - (sy + 14) + 10);
      // Pointed crimson/gold roof
      for (let r = 0; r < 14; r++) {
        const w2 = Math.max(2, Math.floor((r / 14) * (sw + 4)));
        ctx.fillStyle = idx === 1 ? PAL.gold : PAL.red;
        ctx.fillRect(sx + Math.floor(sw / 2 - w2 / 2), sy + r, w2, 1);
      }
      // Flagpole + animated fluttering banner
      ctx.fillStyle = PAL.goldLight;
      ctx.fillRect(sx + Math.floor(sw / 2), sy - 10, 1, 10);
      const wave = Math.floor(t * 6 + idx) % 2;
      ctx.fillStyle = idx === 1 ? PAL.goldLight : PAL.redBright;
      ctx.fillRect(sx + Math.floor(sw / 2) + 1, sy - 10, 6, 3);
      ctx.fillRect(sx + Math.floor(sw / 2) + 6, sy - 10 + wave, 4, 2);
      // Glowing arched window
      ctx.fillStyle = PAL.goldLight;
      ctx.fillRect(sx + Math.floor(sw / 2) - 2, sy + 20, 4, 6);
    });

    // Foreground Rocky Overlook Bluff (bottom strip)
    ctx.fillStyle = '#181426';
    ctx.fillRect(0, 198, W, 72);
    ctx.fillStyle = '#25213b';
    ctx.fillRect(0, 198, W, 6);
    ctx.fillStyle = '#334d3d'; // grassy ledge pixels
    for (let gx = 0; gx < W; gx += 4) {
      ctx.fillRect(gx, 196 + (gx % 8 === 0 ? 0 : 1), 3, 3);
    }

    // Campfire + Hero Knight standing on the left cliff overlooking the Citadel!
    const heroFrame = Math.floor(t * 2.5) % 2 === 0 ? 'idleA' : 'idleB';
    SpriteEngine.drawHero(ctx, heroFrame, 36, 155, 2);
    // Tiny campfire beside hero
    const cf = Math.floor(t * 10) % 3;
    ctx.fillStyle = PAL.woodDark;
    ctx.fillRect(88, 196, 12, 3);
    ctx.fillStyle = PAL.red;
    ctx.fillRect(90, 190 - cf, 8, 6 + cf);
    ctx.fillStyle = PAL.amber;
    ctx.fillRect(91, 191 - (cf % 2), 6, 5);
    ctx.fillStyle = PAL.goldLight;
    ctx.fillRect(93, 193, 2, 3);

    // Silhouetted pixel pines on edges
    drawPine(ctx, 14, 200, 32, '#142426', '#213d38');
    drawPine(ctx, 464, 200, 36, '#142426', '#213d38');
  }

  // ==============================================================
  // OVERWORLD WORLD MAP (480x270): SNES Island Continent Map
  // ==============================================================
  const MAP_NODES = [
    { x: 74,  y: 184, label: 'W1', theme: 'cavern' },
    { x: 162, y: 148, label: 'W2', theme: 'woods' },
    { x: 250, y: 176, label: 'W3', theme: 'forge' },
    { x: 334, y: 132, label: 'W4', theme: 'spire' },
    { x: 410, y: 90,  label: 'W5', theme: 'citadel' },
  ];

  function drawWorldMap(ctx, t, worlds, selectedIdx, progress) {
    const W = 480, H = 270;
    // Shimmering ocean background
    ctx.fillStyle = '#1b476b';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#25618c';
    for (let wy = 16; wy < H; wy += 14) {
      const shift = Math.floor(t * 10 + wy) % 24;
      for (let wx = -24; wx < W + 24; wx += 32) {
        ctx.fillRect(wx + shift, wy, 10, 2);
        ctx.fillRect(wx + shift + 2, wy - 1, 6, 1);
      }
    }

    // Island shoreline foam & sand
    ctx.fillStyle = '#6ec2de';
    ctx.fillRect(28, 56, 424, 160);
    ctx.fillRect(42, 46, 396, 180);
    ctx.fillStyle = '#d9be82';
    ctx.fillRect(34, 60, 412, 152);
    ctx.fillRect(48, 50, 384, 172);

    // Island biome zones (organic SNES stepped continents instead of hard boxes)
    // Lush emerald meadow base
    ctx.fillStyle = '#3b7d48';
    ctx.fillRect(40, 64, 400, 144);
    ctx.fillRect(54, 54, 372, 164);
    // Textured grass tufts across plains
    ctx.fillStyle = '#4e9956';
    for (let i = 0; i < 36; i++) {
      const gx = 52 + ((i * 53) % 370);
      const gy = 62 + ((i * 29) % 136);
      ctx.fillRect(gx, gy, 3, 2);
      ctx.fillRect(gx + 2, gy - 1, 2, 2);
    }

    // W1 Cavern Rocky Foothills (bottom-left organic stepped plateau)
    ctx.fillStyle = '#3c3f57';
    ctx.fillRect(40, 158, 86, 50);
    ctx.fillRect(46, 148, 70, 14);
    ctx.fillRect(54, 142, 48, 8);
    ctx.fillStyle = '#5a5f80';
    ctx.fillRect(54, 142, 48, 4);
    ctx.fillRect(46, 150, 22, 3);
    // Small boulders around cavern
    ctx.fillStyle = '#6c7296';
    ctx.fillRect(108, 174, 8, 5); ctx.fillRect(48, 186, 9, 6);

    // W2 Dense Whispering Woods (stepped woodland canopy)
    ctx.fillStyle = '#24573b';
    ctx.fillRect(126, 118, 80, 62);
    ctx.fillRect(136, 108, 60, 14);
    ctx.fillRect(118, 130, 12, 38);
    for (let i = 0; i < 12; i++) {
      drawPine(ctx, 126 + (i * 17) % 78, 122 + Math.floor(i / 4) * 20, 14, '#163829', '#2f7348');
    }

    // W3 Volcanic Forge Crags (stepped obsidian ridge + lava river)
    ctx.fillStyle = '#473136';
    ctx.fillRect(212, 152, 82, 56);
    ctx.fillRect(222, 142, 62, 14);
    ctx.fillStyle = '#614246';
    ctx.fillRect(224, 142, 58, 4);
    ctx.fillStyle = PAL.lava;
    ctx.fillRect(226, 189, 54, 7);
    ctx.fillRect(236, 195, 34, 4);
    ctx.fillStyle = PAL.lavaGlow;
    ctx.fillRect(234 + Math.floor(Math.sin(t * 4) * 5), 191, 22, 3);

    // W4 Starlit Spire Highland (stepped twilight mesa)
    ctx.fillStyle = '#333863';
    ctx.fillRect(302, 104, 70, 56);
    ctx.fillRect(310, 96, 54, 12);
    ctx.fillStyle = '#4c548c';
    ctx.fillRect(312, 96, 50, 4);

    // W5 Golden Citadel Summit (stepped mountain peak)
    ctx.fillStyle = '#5c617d';
    ctx.fillRect(366, 62, 74, 62);
    ctx.fillRect(374, 54, 58, 14);
    ctx.fillStyle = '#8b92b5';
    ctx.fillRect(376, 54, 54, 5);
    ctx.fillStyle = PAL.silver;
    ctx.fillRect(386, 56, 34, 3);

    // Scenic decorative pines along northern & southern meadows
    drawPine(ctx, 74, 92, 16, '#1c4732', '#357d4d');
    drawPine(ctx, 92, 86, 14, '#1c4732', '#357d4d');
    drawPine(ctx, 272, 96, 15, '#1c4732', '#357d4d');
    drawPine(ctx, 396, 178, 16, '#1c4732', '#357d4d');
    drawPine(ctx, 412, 186, 14, '#1c4732', '#357d4d');
    // Tiny drifting clouds over the mountain summit
    drawCloud(ctx, 210 + Math.round(Math.sin(t * 0.6) * 14), 60, 44, 'rgba(246,242,232,0.5)', 'rgba(192,203,220,0.35)');

    // Winding cobblestone quest path connecting the 5 nodes
    for (let i = 0; i < MAP_NODES.length - 1; i++) {
      const a = MAP_NODES[i];
      const b = MAP_NODES[i + 1];
      const steps = 12;
      const cleared = progress.worldsCleared[worlds[i].id];
      for (let s = 1; s < steps; s++) {
        const px = Math.round(a.x + (b.x - a.x) * (s / steps));
        const py = Math.round(a.y + (b.y - a.y) * (s / steps));
        ctx.fillStyle = PAL.ink;
        ctx.fillRect(px - 2, py - 2, 5, 5);
        ctx.fillStyle = cleared ? PAL.gold : PAL.parchmentMid;
        ctx.fillRect(px - 1, py - 1, 3, 3);
      }
    }

    // Draw Landmark Icons + Node Markers
    MAP_NODES.forEach((node, idx) => {
      const world = worlds[idx];
      const cleared = progress.worldsCleared[world.id];
      const isSelected = idx === selectedIdx;
      const pulse = Math.sin(t * 5) > 0;

      // Landmark mini pixel structure above node
      const lx = node.x, ly = node.y - 14;
      if (idx === 0) { // Cavern arch
        ctx.fillStyle = PAL.ink; ctx.fillRect(lx - 10, ly - 10, 20, 14);
        ctx.fillStyle = PAL.stoneLight; ctx.fillRect(lx - 9, ly - 9, 18, 12);
        ctx.fillStyle = PAL.void; ctx.fillRect(lx - 5, ly - 5, 10, 9);
        ctx.fillStyle = PAL.greenBright; ctx.fillRect(lx - 2, ly - 1, 4, 3);
      } else if (idx === 1) { // Haunted Shrine
        ctx.fillStyle = PAL.ink; ctx.fillRect(lx - 8, ly - 12, 16, 15);
        ctx.fillStyle = PAL.purple; ctx.fillRect(lx - 7, ly - 11, 14, 13);
        ctx.fillStyle = PAL.cyan; ctx.fillRect(lx - 2, ly - 7, 4, 6);
      } else if (idx === 2) { // Forge Anvil Tower
        ctx.fillStyle = PAL.ink; ctx.fillRect(lx - 10, ly - 12, 20, 15);
        ctx.fillStyle = PAL.stoneMid; ctx.fillRect(lx - 9, ly - 11, 18, 13);
        ctx.fillStyle = PAL.lavaGlow; ctx.fillRect(lx - 5, ly - 6, 10, 6);
      } else if (idx === 3) { // Schema Spire Observatory
        ctx.fillStyle = PAL.ink; ctx.fillRect(lx - 7, ly - 16, 14, 19);
        ctx.fillStyle = PAL.navyLight; ctx.fillRect(lx - 6, ly - 15, 12, 17);
        ctx.fillStyle = PAL.gold; ctx.fillRect(lx - 4, ly - 19, 8, 4);
        ctx.fillStyle = PAL.sky; ctx.fillRect(lx - 2, ly - 11, 4, 5);
      } else { // Rank #1 Citadel
        ctx.fillStyle = PAL.ink; ctx.fillRect(lx - 12, ly - 16, 24, 19);
        ctx.fillStyle = PAL.silver; ctx.fillRect(lx - 11, ly - 15, 22, 17);
        ctx.fillStyle = PAL.gold; ctx.fillRect(lx - 9, ly - 21, 5, 6);
        ctx.fillRect(lx - 2, ly - 23, 5, 8);
        ctx.fillRect(lx + 5, ly - 21, 5, 6);
        ctx.fillStyle = PAL.red; ctx.fillRect(lx - 3, ly - 6, 6, 8);
      }

      // Selection ring
      if (isSelected) {
        ctx.fillStyle = pulse ? PAL.goldLight : PAL.gold;
        ctx.fillRect(node.x - 13, node.y - 6, 26, 13);
      }

      // Node medallion
      ctx.fillStyle = PAL.ink;
      ctx.fillRect(node.x - 11, node.y - 5, 22, 11);
      ctx.fillStyle = cleared ? PAL.green : (isSelected ? PAL.amber : PAL.navyMid);
      ctx.fillRect(node.x - 10, node.y - 4, 20, 9);
      PixelFont.draw(ctx, node.label, node.x, node.y - 3, PAL.white, { align: 'center', shadow: PAL.ink });

      // Stars under cleared node
      if (cleared) {
        const stars = cleared.stars || 1;
        for (let s = 0; s < 3; s++) {
          PixelFont.draw(ctx, s < stars ? '★' : '☆', node.x - 10 + s * 8, node.y + 8, s < stars ? PAL.goldLight : PAL.slate, { shadow: PAL.ink });
        }
      }
    });

    // Draw Mini Hero Indicator hovering above selected node
    const sel = MAP_NODES[selectedIdx];
    const bob = Math.round(Math.sin(t * 6) * 2);
    SpriteEngine.drawHero(ctx, Math.floor(t * 2) % 2 === 0 ? 'idleA' : 'idleB', sel.x - 26, sel.y - 38 + bob, 1);
  }

  // ==============================================================
  // 5 BESPOKE ANIMATED BATTLE ARENAS (480x138 top stage)
  // ==============================================================
  function drawBattleStage(ctx, worldIdx, t) {
    const W = 480, H = 138;

    if (worldIdx === 0) {
      // WORLD 1: PAGE 10 CAVERN (Torches, mossy stone arches, crystals, cobblestone floor)
      ctx.fillStyle = '#181526'; ctx.fillRect(0, 0, W, H);
      // Stone brick wall texture
      ctx.fillStyle = '#242138';
      for (let by = 22; by < 98; by += 12) {
        const off = ((by / 12) % 2) * 14;
        for (let bx = -14; bx < W; bx += 28) {
          ctx.fillRect(bx + off + 1, by + 1, 26, 10);
        }
      }
      // Deep arched recesses
      [64, 210, 356].forEach(ax => {
        ctx.fillStyle = '#120f1c';
        ctx.fillRect(ax, 38, 60, 62);
        ctx.fillRect(ax + 6, 30, 48, 10);
        ctx.fillStyle = '#2d2b45';
        ctx.fillRect(ax - 3, 38, 3, 62);
        ctx.fillRect(ax + 60, 38, 3, 62);
      });
      // Hanging stalactites
      ctx.fillStyle = '#2e2b45';
      for (let sx = 12; sx < W; sx += 38) {
        const sh = 10 + (sx % 13);
        ctx.fillRect(sx, 20, 8, sh);
        ctx.fillRect(sx + 2, 20 + sh, 4, 6);
      }
      // Flickering torches
      drawTorch(ctx, 42, 62, t, 1);
      drawTorch(ctx, 186, 62, t, 4);
      drawTorch(ctx, 332, 62, t, 7);
      drawTorch(ctx, 444, 62, t, 2);
      // Glowing emerald SEO crystal cluster in background
      ctx.fillStyle = PAL.greenDark; ctx.fillRect(230, 82, 16, 18);
      ctx.fillStyle = PAL.green; ctx.fillRect(234, 74, 8, 26);
      ctx.fillStyle = PAL.lime; ctx.fillRect(236, 76, 2, 14);
      // Cobblestone floor
      ctx.fillStyle = '#33314a'; ctx.fillRect(0, 98, W, 40);
      ctx.fillStyle = '#474566'; ctx.fillRect(0, 98, W, 3);
      ctx.fillStyle = '#242238';
      for (let fy = 106; fy < H; fy += 10) {
        ctx.fillRect(0, fy, W, 1);
        for (let fx = ((fy / 10) % 2) * 18; fx < W; fx += 36) {
          ctx.fillRect(fx, fy, 1, 10);
        }
      }
      // Drifting dust motes
      for (let i = 0; i < 12; i++) {
        const mx = (i * 47 + Math.floor(t * 7)) % W;
        const my = 34 + Math.floor(Math.sin(t + i) * 16 + (i * 9) % 50);
        ctx.fillStyle = i % 2 === 0 ? '#78739e' : PAL.amber;
        ctx.fillRect(mx, my, 1, 1);
      }
    } else if (worldIdx === 1) {
      // WORLD 2: ORPHAN HOLLOW (Moonlit pine forest, ancient stone obelisk, fireflies)
      ctx.fillStyle = '#131830'; ctx.fillRect(0, 0, W, 50);
      drawDitherBand(ctx, 46, 8, W, '#131830', '#1d2b47');
      ctx.fillStyle = '#1d2b47'; ctx.fillRect(0, 54, W, 46);
      // Crescent pixel moon
      ctx.fillStyle = PAL.goldLight;
      ctx.fillRect(224, 30, 14, 14);
      ctx.fillRect(222, 33, 18, 8);
      ctx.fillStyle = '#131830';
      ctx.fillRect(229, 29, 12, 12);
      // Distant parallax pine ridge
      for (let px = 8; px < W; px += 26) {
        drawPine(ctx, px, 100, 38 + (px % 15), '#142636', '#1e3c47');
      }
      // Closer pine trees on flanks
      drawPine(ctx, 24, 108, 56, '#13302b', '#265c45');
      drawPine(ctx, 456, 108, 58, '#13302b', '#265c45');
      // Carved mossy obelisk in center
      ctx.fillStyle = '#384359'; ctx.fillRect(228, 56, 22, 46);
      ctx.fillStyle = '#536482'; ctx.fillRect(228, 56, 4, 46);
      ctx.fillStyle = PAL.cyan;
      ctx.fillRect(236, 66, 6, 2); ctx.fillRect(236, 72, 6, 2); ctx.fillRect(238, 78, 2, 8);
      // Forest trail ground
      ctx.fillStyle = '#234a36'; ctx.fillRect(0, 98, W, 40);
      ctx.fillStyle = '#387549'; ctx.fillRect(0, 98, W, 4);
      ctx.fillStyle = '#544033'; ctx.fillRect(0, 108, W, 22);
      ctx.fillStyle = '#6e5442'; ctx.fillRect(0, 110, W, 2);
      // Floating glowing fireflies
      for (let i = 0; i < 16; i++) {
        const fx = (i * 39 + Math.floor(Math.sin(t * 0.9 + i) * 14) + W) % W;
        const fy = 42 + (i * 17) % 62 + Math.floor(Math.cos(t * 1.6 + i) * 5);
        const bright = Math.sin(t * 4 + i * 2) > 0;
        ctx.fillStyle = bright ? PAL.lime : PAL.cyan;
        ctx.fillRect(fx, fy, bright ? 2 : 1, bright ? 2 : 1);
      }
    } else if (worldIdx === 2) {
      // WORLD 3: FORGE OF VITALS (Basalt foundry, molten magma glow, chains, rising embers)
      ctx.fillStyle = '#21131b'; ctx.fillRect(0, 0, W, 54);
      drawDitherBand(ctx, 50, 8, W, '#21131b', '#421d24');
      ctx.fillStyle = '#421d24'; ctx.fillRect(0, 58, W, 44);
      // Heavy stone foundry pillars
      [20, 144, 310, 434].forEach(px => {
        ctx.fillStyle = '#2d2838'; ctx.fillRect(px, 20, 26, 82);
        ctx.fillStyle = '#474259'; ctx.fillRect(px, 20, 4, 82);
        ctx.fillStyle = '#191621'; ctx.fillRect(px + 22, 20, 4, 82);
      });
      // Hanging iron chains
      [96, 228, 386].forEach(cx => {
        for (let cy = 22; cy < 76; cy += 6) {
          ctx.fillStyle = '#525770';
          ctx.fillRect(cx, cy, 4, 4);
          ctx.fillStyle = '#1b1824';
          ctx.fillRect(cx + 1, cy + 1, 2, 2);
        }
      });
      // Molten lava window arches
      [62, 194, 352].forEach((lx, idx) => {
        ctx.fillStyle = '#a82a20'; ctx.fillRect(lx, 64, 52, 36);
        ctx.fillStyle = PAL.lava; ctx.fillRect(lx + 4, 72, 44, 28);
        const pulse = Math.floor(Math.sin(t * 3.5 + idx) * 3);
        ctx.fillStyle = PAL.lavaGlow; ctx.fillRect(lx + 8, 84 + pulse, 36, 12);
      });
      // Iron-grate stone bridge floor
      ctx.fillStyle = '#332f42'; ctx.fillRect(0, 98, W, 40);
      ctx.fillStyle = '#5c5873'; ctx.fillRect(0, 98, W, 3);
      // Glowing magma strips seen through floor grates
      for (let gx = 16; gx < W; gx += 44) {
        ctx.fillStyle = PAL.lava; ctx.fillRect(gx, 112, 22, 6);
        ctx.fillStyle = PAL.lavaGlow; ctx.fillRect(gx + 4, 114, 14, 2);
      }
      // Rising forge embers
      for (let i = 0; i < 18; i++) {
        const ex = (i * 31 + Math.floor(Math.sin(t * 2 + i) * 8) + W) % W;
        const ey = 104 - Math.floor((t * 22 + i * 19) % 82);
        ctx.fillStyle = i % 3 === 0 ? PAL.goldLight : PAL.orange;
        ctx.fillRect(ex, ey, 2, 2);
      }
    } else if (worldIdx === 3) {
      // WORLD 4: SCHEMA SPIRE (Starlit celestial observatory, glowing constellations, astrolabe balcony)
      ctx.fillStyle = '#0e1329'; ctx.fillRect(0, 0, W, 56);
      drawDitherBand(ctx, 52, 8, W, '#0e1329', '#19264d');
      ctx.fillStyle = '#19264d'; ctx.fillRect(0, 60, W, 42);
      // Twinkling stars + structured-data constellation lines
      const stars = [[70, 38], [116, 52], [156, 36], [240, 44], [292, 34], [336, 54], [398, 40]];
      ctx.strokeStyle = 'rgba(82, 195, 214, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      stars.forEach(([sx, sy], i) => {
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();
      stars.forEach(([sx, sy], i) => {
        const glow = Math.sin(t * 3 + i) > 0;
        ctx.fillStyle = glow ? PAL.sky : PAL.cyan;
        ctx.fillRect(sx - 1, sy - 1, 3, 3);
        ctx.fillStyle = PAL.white;
        ctx.fillRect(sx, sy, 1, 1);
      });
      // Slow-drifting low clouds beneath observatory
      drawCloud(ctx, ((t * 5) % (W + 100)) - 70, 82, 74, '#2a3e6e', '#1b284d');
      drawCloud(ctx, ((t * 4 + 240) % (W + 100)) - 70, 86, 62, '#2a3e6e', '#1b284d');
      // Brass & stone observatory pillars
      [34, 428].forEach(px => {
        ctx.fillStyle = '#2d375c'; ctx.fillRect(px, 20, 18, 80);
        ctx.fillStyle = PAL.gold; ctx.fillRect(px - 2, 24, 22, 3);
        ctx.fillRect(px - 2, 94, 22, 4);
      });
      // Marble observatory terrace floor with gold inlay
      ctx.fillStyle = '#273154'; ctx.fillRect(0, 98, W, 40);
      ctx.fillStyle = PAL.gold; ctx.fillRect(0, 98, W, 2);
      ctx.fillStyle = '#3b4a78'; ctx.fillRect(0, 100, W, 4);
      ctx.fillStyle = PAL.brassDark; ctx.fillRect(0, 114, W, 2);
    } else {
      // WORLD 5: RANK #1 CITADEL (Grand golden sunset throne bridge above SaaSCity!)
      ctx.fillStyle = '#241a3d'; ctx.fillRect(0, 0, W, 32);
      drawDitherBand(ctx, 30, 6, W, '#241a3d', '#542c57');
      ctx.fillStyle = '#542c57'; ctx.fillRect(0, 36, W, 24);
      drawDitherBand(ctx, 58, 6, W, '#542c57', '#a64b47');
      ctx.fillStyle = '#a64b47'; ctx.fillRect(0, 64, W, 20);
      drawDitherBand(ctx, 82, 6, W, '#a64b47', '#e39642');
      ctx.fillStyle = '#e39642'; ctx.fillRect(0, 88, W, 14);
      // Radiant sunbeams behind the Algorithm Boss
      ctx.fillStyle = 'rgba(255, 240, 153, 0.14)';
      ctx.fillRect(216, 20, 48, 80);
      ctx.fillRect(232, 20, 16, 80);
      // Grand marble pillars + crimson/gold banners
      [48, 178, 286, 416].forEach((px, idx) => {
        ctx.fillStyle = '#474363'; ctx.fillRect(px, 20, 16, 80);
        ctx.fillStyle = '#736f94'; ctx.fillRect(px, 20, 4, 80);
        ctx.fillStyle = PAL.gold; ctx.fillRect(px - 2, 24, 20, 3);
        // Fluttering banner
        const sway = Math.round(Math.sin(t * 4 + idx));
        ctx.fillStyle = PAL.red;
        ctx.fillRect(px + 3, 28, 10, 36);
        ctx.fillRect(px + 3 + sway, 64, 10, 8);
        ctx.fillStyle = PAL.goldLight;
        ctx.fillRect(px + 6, 36, 4, 18);
      });
      // Royal Gold-Trimmed Bridge Floor
      ctx.fillStyle = '#3b3754'; ctx.fillRect(0, 98, W, 40);
      ctx.fillStyle = PAL.goldLight; ctx.fillRect(0, 98, W, 2);
      ctx.fillStyle = PAL.red; ctx.fillRect(0, 106, W, 18);
      ctx.fillStyle = PAL.gold; ctx.fillRect(0, 105, W, 1);
      ctx.fillRect(0, 124, W, 1);
      // Rising golden dust motes
      for (let i = 0; i < 16; i++) {
        const mx = (i * 37 + Math.floor(t * 6)) % W;
        const my = 98 - Math.floor((t * 14 + i * 17) % 74);
        ctx.fillStyle = PAL.goldLight;
        ctx.fillRect(mx, my, 2, 2);
      }
    }

    // Subtle ground oval contact shadows for Hero (left) & Boss (right)
    ctx.fillStyle = 'rgba(10, 8, 18, 0.45)';
    ctx.fillRect(72, 118, 48, 7);
    ctx.fillRect(76, 117, 40, 9);
    ctx.fillRect(326, 118, 76, 8);
    ctx.fillRect(334, 116, 60, 11);
  }

  return { drawRPGBox, drawTitleBackdrop, drawWorldMap, drawBattleStage, MAP_NODES };
})();
