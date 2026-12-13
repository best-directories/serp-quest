// Generates a crisp 960x540 (2x nearest-neighbor) shareable pixel-art Rank Certificate PNG.

const ResultCard = (() => {
  function renderCardDataUrl(summary) {
    // Draw at logical 480x270 first, then scale 2x crisp-edges to 960x540
    const base = document.createElement('canvas');
    base.width = 480;
    base.height = 270;
    const ctx = base.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // Background panorama (sunset citadel)
    SceneRenderer.drawTitleBackdrop(ctx, 1.4);
    ctx.fillStyle = 'rgba(13, 10, 20, 0.58)';
    ctx.fillRect(0, 0, 480, 270);

    // Grand Certificate Frame
    SceneRenderer.drawRPGBox(ctx, 18, 16, 444, 238, 'navy');
    SceneRenderer.drawRPGBox(ctx, 26, 24, 428, 222, 'parchment');

    // Top Ribbon
    ctx.fillStyle = PAL.navyDark;
    ctx.fillRect(36, 32, 408, 28);
    ctx.fillStyle = PAL.gold;
    ctx.fillRect(36, 32, 408, 2);
    ctx.fillRect(36, 58, 408, 2);
    SpriteEngine.drawIcon(ctx, 'crown', 48, 39, 2);
    SpriteEngine.drawIcon(ctx, 'crown', 410, 39, 2);
    PixelFont.draw(ctx, 'SERP QUEST', 240, 38, PAL.goldLight, {
      scale: 2, align: 'center', shadow: PAL.ink, gradientTop: '#fff7bd', gradientBot: PAL.amber
    });

    // Left hero showcase
    SceneRenderer.drawRPGBox(ctx, 42, 70, 126, 134, 'navy');
    SpriteEngine.drawHero(ctx, 'victory', 80, 90, 2);
    SpriteEngine.drawIcon(ctx, 'shield', 91, 140, 2);
    PixelFont.draw(ctx, summary.rankShort, 105, 174, PAL.goldLight, { align: 'center', shadow: PAL.ink });
    PixelFont.draw(ctx, summary.rankTitle, 105, 186, PAL.white, { align: 'center', shadow: PAL.ink });

    // Right stats column
    PixelFont.draw(ctx, 'SEO ADVENTURER RANK CERTIFICATE', 180, 74, PAL.woodDark);
    ctx.fillStyle = PAL.parchmentBorder;
    ctx.fillRect(180, 84, 256, 1);

    PixelFont.draw(ctx, summary.headline, 180, 92, PAL.parchmentInk, { scale: 1 });
    PixelFont.draw(ctx, 'MODE: ' + summary.modeLabel, 180, 106, PAL.parchmentSub);

    const rows = [
      ['TOTAL SCORE', summary.score + ' XP'],
      ['ACCURACY', summary.accuracy + '% (' + summary.correct + '/' + summary.total + ')'],
      ['BEST STREAK', summary.maxStreak + 'x COMBO'],
      ['WORLDS CLEARED', summary.worldsClearedCount + ' / 5 DUNGEONS'],
      ['CODEX NOTES', summary.codexCount + ' / 40 LEARNED'],
    ];

    rows.forEach(([label, val], idx) => {
      const ry = 124 + idx * 16;
      ctx.fillStyle = idx % 2 === 0 ? 'rgba(156, 115, 68, 0.14)' : 'transparent';
      ctx.fillRect(178, ry - 2, 258, 13);
      PixelFont.draw(ctx, label, 182, ry, PAL.parchmentSub);
      PixelFont.draw(ctx, val, 432, ry, PAL.parchmentInk, { align: 'right' });
    });

    // Bottom stamp
    ctx.fillStyle = PAL.navyDark;
    ctx.fillRect(36, 214, 408, 22);
    PixelFont.draw(ctx, 'SERP QUEST · 16-BIT SEO RPG · BUILT BY SAASCITY.IO', 240, 221, PAL.goldLight, {
      align: 'center', shadow: PAL.ink
    });

    // Upscale 2x crisp-edges to 960x540
    const out = document.createElement('canvas');
    out.width = 960;
    out.height = 540;
    const octx = out.getContext('2d');
    octx.imageSmoothingEnabled = false;
    octx.drawImage(base, 0, 0, 960, 540);
    return out.toDataURL('image/png');
  }

  function downloadCard(summary) {
    try {
      const url = renderCardDataUrl(summary);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'serp-quest-rank-card.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return true;
    } catch {
      return false;
    }
  }

  return { renderCardDataUrl, downloadCard };
})();
