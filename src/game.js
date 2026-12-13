// SERP QUEST — Main Game Engine & State Machine (480x270 logical 16-bit pixel canvas)
// Zero external dependencies; keyboard (1-4, Arrows, Enter, F, H, M, Esc) + mouse/touch.

const SerpQuest = (() => {
  const W = 480;
  const H = 270;
  const STORAGE_KEY = 'serp_quest_save_v1';

  let canvas, ctx;
  let rafId = null;
  let lastTs = 0;
  let time = 0;

  // Game state
  let screen = 'title'; // 'title' | 'map' | 'battle' | 'victory' | 'defeat' | 'codex'
  let titleIndex = 0;
  let selectedWorld = 0;
  let codexWorld = 0;
  let codexScroll = 0;
  let codexStudyAll = false;

  // Interactive hitboxes rebuilt every frame for pixel-accurate mouse/touch
  let buttons = [];
  let hoveredId = null;
  let pointer = { x: -1, y: -1 };

  // Visual juice state
  let shakeTime = 0;
  let shakeMag = 0;
  let particles = [];
  let floatTexts = [];
  let copyToastTimer = 0;

  // Persistent progress
  let progress = loadProgress();

  // Active battle state
  let battle = null;
  let lastSummary = null;

  function defaultProgress() {
    return {
      worldsCleared: {}, // { cavern: { stars, bestScore } }
      unlockedNotes: {}, // { w1q1: true }
      bestEndlessScore: 0,
      bestEndlessStreak: 0,
      totalXp: 0,
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultProgress();
      const parsed = JSON.parse(raw);
      return {
        worldsCleared: parsed.worldsCleared || {},
        unlockedNotes: parsed.unlockedNotes || {},
        bestEndlessScore: parsed.bestEndlessScore || 0,
        bestEndlessStreak: parsed.bestEndlessStreak || 0,
        totalXp: parsed.totalXp || 0,
      };
    } catch {
      return defaultProgress();
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Safe fallback in sandboxed iframes
    }
  }

  function computeRank(score, worldsCount) {
    const combined = score + worldsCount * 400;
    if (worldsCount >= 5 || combined >= 3200) return { dr: 'DR 90', title: 'SERP GRANDMASTER', tier: 4 };
    if (worldsCount >= 4 || combined >= 2200) return { dr: 'DR 75', title: 'AUTHORITY ARCHMAGE', tier: 3 };
    if (worldsCount >= 3 || combined >= 1400) return { dr: 'DR 55', title: 'SERP STRATEGIST', tier: 2 };
    if (worldsCount >= 2 || combined >= 750)  return { dr: 'DR 35', title: 'INDEX KNIGHT', tier: 1 };
    if (worldsCount >= 1 || combined >= 250)  return { dr: 'DR 15', title: 'CRAWL SCOUT', tier: 0 };
    return { dr: 'DR 05', title: 'PAGE 10 ROOKIE', tier: 0 };
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function prepareQuestion(qObj) {
    // Shuffle options deterministically per run while preserving correct index
    const indexed = qObj.options.map((text, idx) => ({ text, isCorrect: idx === qObj.answer }));
    const mixed = shuffle(indexed);
    return {
      ...qObj,
      choices: mixed.map(x => x.text),
      correctIdx: mixed.findIndex(x => x.isCorrect),
    };
  }

  function triggerShake(duration, mag) {
    shakeTime = Math.max(shakeTime, duration);
    shakeMag = Math.max(shakeMag, mag);
  }

  function spawnParticles(x, y, colors, count = 14, speed = 75) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = speed * (0.4 + Math.random() * 0.8);
      particles.push({
        x, y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 24,
        life: 0.45 + Math.random() * 0.4,
        maxLife: 0.85,
        size: Math.random() > 0.45 ? 3 : 2,
        color: colors[i % colors.length],
        gravity: 130,
      });
    }
  }

  function spawnConfetti(count = 40) {
    const cols = [PAL.goldLight, PAL.redBright, PAL.cyan, PAL.greenBright, PAL.amber, PAL.white];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * W,
        y: -10 - Math.random() * 90,
        vx: (Math.random() - 0.5) * 32,
        vy: 30 + Math.random() * 48,
        life: 2.2 + Math.random() * 1.8,
        maxLife: 4.0,
        size: Math.random() > 0.5 ? 3 : 2,
        color: cols[i % cols.length],
        gravity: 16,
      });
    }
  }

  function spawnFloatText(x, y, text, color, scale = 1) {
    floatTexts.push({ x, y, text, color, scale, life: 1.05, maxLife: 1.05 });
  }

  // =========================================================================
  // STATE TRANSITIONS
  // =========================================================================
  function clearFX() {
    particles = [];
    floatTexts = [];
    shakeTime = 0;
  }

  function startCampaignBattle(worldIdx) {
    clearFX();
    const world = WORLDS[worldIdx];
    const pool = shuffle(QUESTIONS.filter(q => q.world === worldIdx)).map(prepareQuestion);
    battle = {
      mode: 'campaign',
      worldIdx,
      world,
      queue: pool,
      qIndex: 0,
      heroHp: 4,
      heroMaxHp: 4,
      bossHp: world.bossHp,
      bossMaxHp: world.bossHp,
      score: 0,
      streak: 0,
      maxStreak: 0,
      correctCount: 0,
      answeredCount: 0,
      phase: 'question', // 'question' | 'feedback'
      feedbackGuard: 0,
      lastPickedIdx: -1,
      lastWasCorrect: false,
      lastWasCrit: false,
      prunedIndices: [],
      pruneUsed: false,
      hintUsed: false,
      hintVisible: false,
      choiceCursor: 0,
      heroAnim: 'idle',
      heroAnimTimer: 0,
      heroFlash: 0,
      bossAnim: 'idle',
      bossAnimTimer: 0,
      bossFlash: 0,
      introBannerTimer: 1.4,
    };
    screen = 'battle';
    ChiptuneAudio.setTrack('battle');
  }

  function startEndlessMode() {
    clearFX();
    const pool = shuffle(QUESTIONS).map(prepareQuestion);
    const firstWorld = WORLDS[pool[0].world];
    battle = {
      mode: 'endless',
      worldIdx: pool[0].world,
      world: firstWorld,
      queue: pool,
      qIndex: 0,
      heroHp: 3,
      heroMaxHp: 3,
      bossHp: 99,
      bossMaxHp: 99,
      score: 0,
      streak: 0,
      maxStreak: 0,
      correctCount: 0,
      answeredCount: 0,
      phase: 'question',
      feedbackGuard: 0,
      lastPickedIdx: -1,
      lastWasCorrect: false,
      lastWasCrit: false,
      prunedIndices: [],
      pruneUsed: false,
      hintUsed: false,
      hintVisible: false,
      choiceCursor: 0,
      heroAnim: 'idle',
      heroAnimTimer: 0,
      heroFlash: 0,
      bossAnim: 'idle',
      bossAnimTimer: 0,
      bossFlash: 0,
      introBannerTimer: 1.2,
    };
    screen = 'battle';
    ChiptuneAudio.setTrack('battle');
  }

  function currentQuestion() {
    if (!battle) return null;
    return battle.queue[battle.qIndex];
  }

  function usePruneLifeline() {
    if (!battle || battle.phase !== 'question' || battle.pruneUsed) return;
    const q = currentQuestion();
    const wrongs = [0, 1, 2, 3].filter(i => i !== q.correctIdx);
    const toRemove = shuffle(wrongs).slice(0, 2);
    battle.prunedIndices = toRemove;
    battle.pruneUsed = true;
    ChiptuneAudio.sfx.prune();
    spawnFloatText(44, 52, '50/50 PRUNED!', PAL.cyan, 1);
  }

  function useHintLifeline() {
    if (!battle || battle.phase !== 'question' || battle.hintUsed) return;
    battle.hintUsed = true;
    battle.hintVisible = true;
    ChiptuneAudio.sfx.hint();
    spawnFloatText(104, 64, 'CRAWL LOG OPENED!', PAL.goldLight, 1);
  }

  function submitAnswer(choiceIdx) {
    if (!battle || battle.phase !== 'question') return;
    if (battle.prunedIndices.includes(choiceIdx)) return;

    const q = currentQuestion();
    const isCorrect = choiceIdx === q.correctIdx;
    battle.answeredCount++;
    battle.lastPickedIdx = choiceIdx;
    battle.lastWasCorrect = isCorrect;
    battle.phase = 'feedback';
    battle.feedbackGuard = 0.25;

    // Unlock this question's Field Note in the Codex
    progress.unlockedNotes[q.id] = true;

    if (isCorrect) {
      battle.correctCount++;
      battle.streak++;
      battle.maxStreak = Math.max(battle.maxStreak, battle.streak);
      const isCrit = battle.streak >= 3;
      battle.lastWasCrit = isCrit;
      const gain = isCrit ? 225 : (120 + battle.streak * 20);
      battle.score += gain;
      progress.totalXp += gain;

      battle.heroAnim = 'attack';
      battle.heroAnimTimer = 0.42;
      battle.bossFlash = 0.26;

      if (battle.mode === 'campaign') {
        battle.bossHp = Math.max(0, battle.bossHp - 1);
      }

      if (isCrit) {
        ChiptuneAudio.sfx.crit();
        triggerShake(0.32, 4);
        spawnParticles(362, 92, [PAL.goldLight, PAL.amber, PAL.cyan, PAL.white], 22, 95);
        spawnFloatText(360, 58, 'CRIT! -1 HP', PAL.goldLight, 2);
        spawnFloatText(112, 62, '+' + gain + ' XP', PAL.lime, 1);
      } else {
        ChiptuneAudio.sfx.slash();
        triggerShake(0.18, 2);
        spawnParticles(362, 94, [PAL.cyan, PAL.white, battle.world.accent], 14, 75);
        spawnFloatText(360, 62, '-1 HP', PAL.redBright, 2);
        spawnFloatText(112, 64, '+' + gain + ' XP', PAL.greenBright, 1);
      }
    } else {
      battle.streak = 0;
      battle.lastWasCrit = false;
      battle.heroHp = Math.max(0, battle.heroHp - 1);
      battle.bossAnim = 'attack';
      battle.bossAnimTimer = 0.42;
      battle.heroFlash = 0.28;
      ChiptuneAudio.sfx.hurt();
      triggerShake(0.28, 4);
      spawnParticles(96, 96, [PAL.redBright, PAL.orange, PAL.white], 16, 70);
      spawnFloatText(96, 60, '-1 HEART', PAL.redBright, 2);
    }

    saveProgress();
  }

  function advanceAfterFeedback() {
    if (!battle || battle.phase !== 'feedback' || battle.feedbackGuard > 0) return;

    if (battle.mode === 'campaign') {
      if (battle.bossHp <= 0) {
        finishCampaignVictory();
        return;
      }
      if (battle.heroHp <= 0) {
        finishDefeat();
        return;
      }
    } else {
      // Endless mode
      if (battle.heroHp <= 0 || battle.qIndex + 1 >= battle.queue.length) {
        finishEndlessRun();
        return;
      }
    }

    battle.qIndex++;
    battle.phase = 'question';
    battle.prunedIndices = [];
    battle.hintVisible = false;
    battle.choiceCursor = 0;
    floatTexts = [];

    if (battle.mode === 'endless') {
      const nextQ = currentQuestion();
      battle.worldIdx = nextQ.world;
      battle.world = WORLDS[nextQ.world];
      // Refresh lifelines every 8 endless questions!
      if (battle.qIndex % 8 === 0) {
        battle.pruneUsed = false;
        battle.hintUsed = false;
        spawnFloatText(240, 48, 'LIFELINES RECHARGED!', PAL.goldLight, 1);
      }
    }
    ChiptuneAudio.sfx.select();
  }

  function finishCampaignVictory() {
    const w = battle.world;
    const accuracy = Math.round((battle.correctCount / Math.max(1, battle.answeredCount)) * 100);
    const stars = battle.heroHp === battle.heroMaxHp ? 3 : (battle.heroHp >= 2 ? 2 : 1);
    const prev = progress.worldsCleared[w.id];
    progress.worldsCleared[w.id] = {
      stars: Math.max(prev ? prev.stars : 0, stars),
      bestScore: Math.max(prev ? prev.bestScore : 0, battle.score),
    };
    saveProgress();

    const worldsClearedCount = Object.keys(progress.worldsCleared).length;
    const rank = computeRank(progress.totalXp, worldsClearedCount);
    const allDone = worldsClearedCount >= 5;

    lastSummary = {
      mode: 'campaign',
      worldIdx: battle.worldIdx,
      modeLabel: 'W' + w.num + ' · ' + w.name,
      headline: allDone ? 'RANK #1 CITADEL CONQUERED!' : (w.bossName + ' DEFEATED!'),
      flavor: w.defeatLine,
      score: battle.score,
      totalXp: progress.totalXp,
      accuracy,
      correct: battle.correctCount,
      total: battle.answeredCount,
      maxStreak: battle.maxStreak,
      stars,
      worldsClearedCount,
      codexCount: Object.keys(progress.unlockedNotes).length,
      rankShort: rank.dr,
      rankTitle: rank.title,
      allDone,
    };

    screen = 'victory';
    ChiptuneAudio.sfx.bossDefeat();
    ChiptuneAudio.setTrack('victory');
    spawnConfetti(55);
  }

  function finishEndlessRun() {
    const accuracy = Math.round((battle.correctCount / Math.max(1, battle.answeredCount)) * 100);
    progress.bestEndlessScore = Math.max(progress.bestEndlessScore, battle.score);
    progress.bestEndlessStreak = Math.max(progress.bestEndlessStreak, battle.maxStreak);
    saveProgress();

    const worldsClearedCount = Object.keys(progress.worldsCleared).length;
    const rank = computeRank(Math.max(progress.totalXp, battle.score), worldsClearedCount);
    const stars = battle.correctCount >= 25 ? 3 : (battle.correctCount >= 12 ? 2 : 1);

    lastSummary = {
      mode: 'endless',
      worldIdx: 4,
      modeLabel: 'ENDLESS ARCADE RUN',
      headline: battle.correctCount >= 35 ? 'ENDLESS GAUNTLET MASTERED!' : 'ENDLESS RUN COMPLETE!',
      flavor: 'Cleared ' + battle.correctCount + ' real-world SEO challenges across all 5 realms!',
      score: battle.score,
      totalXp: progress.totalXp,
      accuracy,
      correct: battle.correctCount,
      total: battle.answeredCount,
      maxStreak: battle.maxStreak,
      stars,
      worldsClearedCount,
      codexCount: Object.keys(progress.unlockedNotes).length,
      rankShort: rank.dr,
      rankTitle: rank.title,
      allDone: false,
    };

    screen = 'victory';
    ChiptuneAudio.sfx.bossDefeat();
    ChiptuneAudio.setTrack('victory');
    spawnConfetti(42);
  }

  function finishDefeat() {
    screen = 'defeat';
    ChiptuneAudio.sfx.gameOver();
    ChiptuneAudio.setTrack(null);
  }

  // =========================================================================
  // CREDITS MODAL & EXTERNAL LINKS BRIDGE
  // =========================================================================
  function openCreditsModal() {
    const modal = document.getElementById('credits-modal');
    if (modal) {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    }
  }

  function closeCreditsModal() {
    const modal = document.getElementById('credits-modal');
    if (modal) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }
  }

  function isCreditsOpen() {
    const modal = document.getElementById('credits-modal');
    return modal && modal.classList.contains('open');
  }

  function copyShareText() {
    if (!lastSummary) return;
    const starStr = '★'.repeat(lastSummary.stars) + '☆'.repeat(3 - lastSummary.stars);
    const text =
      'SERP QUEST (16-Bit SEO RPG)\n' +
      lastSummary.rankShort + ' ' + lastSummary.rankTitle + ' ' + starStr + '\n' +
      'Mode: ' + lastSummary.modeLabel + ' | Score: ' + lastSummary.score + ' XP | Accuracy: ' + lastSummary.accuracy + '% | Best Streak: ' + lastSummary.maxStreak + 'x\n' +
      'Built by SaaSCity.io (https://saascity.io)';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    copyToastTimer = 2.0;
    ChiptuneAudio.sfx.select();
  }

  // =========================================================================
  // BUTTON REGISTRATION HELPER
  // =========================================================================
  function addBtn(id, x, y, w, h, onClick, opts = {}) {
    buttons.push({ id, x, y, w, h, onClick, disabled: !!opts.disabled });
    return hoveredId === id && !opts.disabled;
  }

  // =========================================================================
  // RENDERERS PER SCREEN
  // =========================================================================
  function renderTitle(ctx) {
    SceneRenderer.drawTitleBackdrop(ctx, time);

    // Top-left subtle brand pill
    const brandHover = addBtn('title_brand', 8, 8, 128, 15, () => {
      ChiptuneAudio.sfx.select();
      openCreditsModal();
    });
    ctx.fillStyle = PAL.ink;
    ctx.fillRect(8, 8, 128, 15);
    ctx.fillStyle = brandHover ? PAL.navyLight : PAL.navyDark;
    ctx.fillRect(9, 9, 126, 13);
    PixelFont.draw(ctx, 'BUILT BY SAASCITY.IO', 72, 12, brandHover ? PAL.goldLight : PAL.silver, {
      align: 'center', shadow: PAL.ink
    });

    // Top-right sound button
    renderMuteBtn(ctx, 444, 8);

    // Crown & Iconic Metallic Pixel Title
    SpriteEngine.drawIcon(ctx, 'crown', 229, 10, 2);
    PixelFont.draw(ctx, 'SERP QUEST', 240, 28, PAL.gold, {
      scale: 4,
      align: 'center',
      outline: PAL.ink,
      gradientTop: '#fff7bd',
      gradientBot: '#c76d28',
    });

    // Animated glint pixel sweeping across logo
    const glintX = 118 + Math.floor((time * 65) % 260);
    if (glintX > 125 && glintX < 350) {
      ctx.fillStyle = 'rgba(255, 255, 235, 0.55)';
      ctx.fillRect(glintX, 30, 3, 24);
    }

    // Subtitle ribbon
    ctx.fillStyle = 'rgba(20, 16, 28, 0.78)';
    ctx.fillRect(102, 66, 276, 14);
    ctx.fillStyle = PAL.gold;
    ctx.fillRect(102, 66, 276, 1);
    ctx.fillRect(102, 79, 276, 1);
    PixelFont.draw(ctx, 'FROM PAGE 10 CAVERN TO RANK #1 CITADEL', 240, 70, PAL.goldLight, {
      align: 'center', shadow: PAL.ink
    });

    // Main RPG Menu Box
    SceneRenderer.drawRPGBox(ctx, 134, 92, 212, 114, 'navy');
    const codexCount = Object.keys(progress.unlockedNotes).length;
    const clearedCount = Object.keys(progress.worldsCleared).length;
    const items = [
      { id: 'menu_camp', label: 'CAMPAIGN QUEST (' + clearedCount + '/5)', fn: () => { clearFX(); screen = 'map'; ChiptuneAudio.setTrack('overworld'); } },
      { id: 'menu_endless', label: 'ENDLESS ARCADE MODE', fn: () => startEndlessMode() },
      { id: 'menu_codex', label: 'SEO FIELD CODEX (' + codexCount + '/40)', fn: () => { clearFX(); screen = 'codex'; codexScroll = 0; } },
      { id: 'menu_credits', label: 'CREDITS & SEO TOOLS', fn: () => openCreditsModal() },
    ];

    items.forEach((item, idx) => {
      const bx = 144, by = 101 + idx * 24, bw = 192, bh = 20;
      const hover = addBtn(item.id, bx, by, bw, bh, () => {
        ChiptuneAudio.sfx.select();
        item.fn();
      });
      if (hover) titleIndex = idx;
      const active = titleIndex === idx;

      ctx.fillStyle = PAL.ink;
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = active ? PAL.brassMid : PAL.navyMid;
      ctx.fillRect(bx + 1, by + 1, bw - 2, bh - 2);
      if (active) {
        ctx.fillStyle = PAL.goldLight;
        ctx.fillRect(bx + 1, by + 1, bw - 2, 1);
      }

      if (active) {
        const curOff = Math.round(Math.sin(time * 8) * 1.5);
        PixelFont.draw(ctx, '▶', bx + 7 + curOff, by + 6, PAL.goldLight, { shadow: PAL.ink });
      }
      PixelFont.draw(ctx, item.label, bx + 20, by + 7, active ? PAL.white : PAL.silver, { shadow: PAL.ink });
    });

    // Bottom footer attribution & controls bar
    ctx.fillStyle = 'rgba(13, 10, 20, 0.85)';
    ctx.fillRect(0, 250, W, 20);
    ctx.fillStyle = PAL.brassDark;
    ctx.fillRect(0, 250, W, 1);
    PixelFont.draw(ctx, 'CONTROLS: 1-4 · ARROWS · ENTER · M (SOUND)', 10, 257, PAL.mist);
    const linkHover = addBtn('title_footer_link', 322, 252, 150, 16, () => {
      ChiptuneAudio.sfx.select();
      openCreditsModal();
    });
    PixelFont.draw(ctx, 'SAASCITY.IO · FREE TOOLS', 470, 257, linkHover ? PAL.goldLight : PAL.gold, {
      align: 'right', shadow: PAL.ink
    });
  }

  function renderMap(ctx) {
    SceneRenderer.drawWorldMap(ctx, time, WORLDS, selectedWorld, progress);

    // Register clickable map node hitboxes
    SceneRenderer.MAP_NODES.forEach((node, idx) => {
      addBtn('map_node_' + idx, node.x - 18, node.y - 30, 36, 46, () => {
        if (selectedWorld === idx) {
          ChiptuneAudio.sfx.select();
          startCampaignBattle(idx);
        } else {
          selectedWorld = idx;
          ChiptuneAudio.sfx.hover();
        }
      });
    });

    // Top Map Bar
    SceneRenderer.drawRPGBox(ctx, 6, 4, 468, 26, 'navy');
    const backHover = addBtn('map_back', 12, 9, 64, 16, () => {
      ChiptuneAudio.sfx.select();
      screen = 'title';
    });
    ctx.fillStyle = backHover ? PAL.brassMid : PAL.navyLight;
    ctx.fillRect(12, 9, 64, 16);
    PixelFont.draw(ctx, '← TITLE', 44, 14, PAL.white, { align: 'center', shadow: PAL.ink });

    PixelFont.draw(ctx, 'SERP OVERWORLD MAP', 202, 13, PAL.goldLight, { align: 'center', shadow: PAL.ink });

    const clearedCount = Object.keys(progress.worldsCleared).length;
    const rank = computeRank(progress.totalXp, clearedCount);
    PixelFont.draw(ctx, rank.dr + ' · ' + rank.title, 434, 13, PAL.cyan, { align: 'right', shadow: PAL.ink });
    renderMuteBtn(ctx, 444, 9);

    // Bottom Selected World Detail Box
    const w = WORLDS[selectedWorld];
    const cleared = progress.worldsCleared[w.id];
    SceneRenderer.drawRPGBox(ctx, 6, 206, 468, 58, 'navy');

    // Boss sprite thumbnail in box
    ctx.fillStyle = PAL.void;
    ctx.fillRect(14, 214, 46, 42);
    ctx.fillStyle = PAL.brassDark;
    ctx.fillRect(14, 214, 46, 1); ctx.fillRect(14, 255, 46, 1);
    SpriteEngine.drawBoss(ctx, w.bossId, Math.floor(time * 2.5), 21, 222, 1, { noExtras: true });

    // World metadata
    PixelFont.draw(ctx, 'WORLD ' + w.num + ': ' + w.name.toUpperCase(), 70, 215, PAL.goldLight, { shadow: PAL.ink });
    PixelFont.draw(ctx, 'SKILL: ' + w.topic, 70, 228, PAL.white, { shadow: PAL.ink });
    const statusText = cleared
      ? 'CLEARED · BEST ' + cleared.bestScore + ' XP · ' + '★'.repeat(cleared.stars)
      : 'BOSS: ' + w.bossName + ' (' + w.bossHp + ' HP)';
    PixelFont.draw(ctx, statusText, 70, 241, cleared ? PAL.lime : PAL.cyan, { shadow: PAL.ink });

    // Enter Dungeon button
    const goHover = addBtn('map_enter', 332, 218, 132, 34, () => {
      ChiptuneAudio.sfx.select();
      startCampaignBattle(selectedWorld);
    });
    SceneRenderer.drawRPGBox(ctx, 332, 218, 132, 34, goHover ? 'green' : 'stone');
    PixelFont.draw(ctx, 'ENTER BATTLE ▶', 398, 228, goHover ? PAL.goldLight : PAL.white, {
      align: 'center', shadow: PAL.ink
    });
    PixelFont.draw(ctx, '[PRESS ENTER]', 398, 240, PAL.mist, { align: 'center' });
  }

  function renderBattle(ctx) {
    const b = battle;
    const q = currentQuestion();

    // 1. Animated Battle Stage (top 138px)
    SceneRenderer.drawBattleStage(ctx, b.worldIdx, time);

    // 2. Hero Sprite (left) with lunge/hit animations
    let heroX = 72;
    let heroY = 78;
    let heroPose = Math.floor(time * 2.6) % 2 === 0 ? 'idleA' : 'idleB';
    if (b.heroAnim === 'attack') {
      const p = b.heroAnimTimer / 0.42;
      heroX += Math.round(Math.sin(p * Math.PI) * 58);
      heroPose = 'attack';
    } else if (b.heroFlash > 0) {
      heroX -= 6;
    }
    SpriteEngine.drawHero(ctx, heroPose, heroX, heroY, 2, { flash: b.heroFlash > 0 });

    // 3. Boss Sprite (right) with float/lunge/enrage animations
    let bossX = 336;
    let bossY = 72;
    if (b.world.bossId === 'specter' || b.world.bossId === 'algo' || b.world.bossId === 'dragon') {
      bossY += Math.round(Math.sin(time * 3.5) * 4);
    }
    if (b.bossAnim === 'attack') {
      const p = b.bossAnimTimer / 0.42;
      bossX -= Math.round(Math.sin(p * Math.PI) * 54);
    } else if (b.bossFlash > 0) {
      bossX += 6;
    }
    // Enraged golden/crimson aura when Boss HP <= 2
    if (b.mode === 'campaign' && b.bossHp <= 2 && b.bossHp > 0) {
      ctx.fillStyle = Math.sin(time * 12) > 0 ? 'rgba(235, 66, 77, 0.22)' : 'rgba(245, 169, 56, 0.22)';
      ctx.fillRect(bossX - 4, bossY - 4, 68, 56);
    }
    const bossFrame = Math.floor(time * 3.2);
    SpriteEngine.drawBoss(ctx, b.world.bossId, bossFrame, bossX, bossY, 2, { flash: b.bossFlash > 0 });

    // 4. Top Battle HUD Bar (y = 0..22)
    ctx.fillStyle = PAL.ink;
    ctx.fillRect(0, 0, W, 22);
    ctx.fillStyle = PAL.navyDark;
    ctx.fillRect(0, 0, W, 21);
    ctx.fillStyle = PAL.gold;
    ctx.fillRect(0, 21, W, 1);

    // Hero Hearts (left)
    for (let i = 0; i < b.heroMaxHp; i++) {
      SpriteEngine.drawIcon(ctx, i < b.heroHp ? 'heartFull' : 'heartEmpty', 6 + i * 11, 6, 1);
    }

    // Streak badge
    if (b.streak >= 2) {
      SpriteEngine.drawIcon(ctx, 'flame', 54, 5, 1);
      PixelFont.draw(ctx, 'x' + b.streak, 65, 7, b.streak >= 3 ? PAL.goldLight : PAL.amber, { shadow: PAL.ink });
    }

    // Center Round + Score
    const roundLabel = b.mode === 'campaign'
      ? 'W' + b.world.num + ' Q' + (b.qIndex + 1) + ' · ' + b.score + ' XP'
      : 'ENDLESS Q' + (b.qIndex + 1) + ' · ' + b.score + ' XP';
    PixelFont.draw(ctx, roundLabel, 172, 7, PAL.white, { align: 'center', shadow: PAL.ink });

    // Boss Name & Segmented HP Bar
    if (b.mode === 'campaign') {
      PixelFont.draw(ctx, b.world.bossName, 330, 3, b.world.accent, { align: 'center', shadow: PAL.ink });
      const segCount = b.bossMaxHp;
      const segW = 20;
      const barTotal = segCount * (segW + 2);
      const bx0 = Math.round(330 - barTotal / 2);
      ctx.fillStyle = PAL.void;
      ctx.fillRect(bx0 - 2, 12, barTotal + 2, 7);
      for (let s = 0; s < segCount; s++) {
        const filled = s < b.bossHp;
        ctx.fillStyle = filled ? (b.bossHp <= 2 ? PAL.amber : PAL.red) : '#2a2236';
        ctx.fillRect(bx0 + s * (segW + 2), 13, segW, 5);
        if (filled) {
          ctx.fillStyle = b.bossHp <= 2 ? PAL.goldLight : PAL.redBright;
          ctx.fillRect(bx0 + s * (segW + 2), 13, segW, 1);
        }
      }
    } else {
      PixelFont.draw(ctx, 'BOSS: ' + b.world.bossName, 330, 7, b.world.accent, { align: 'center', shadow: PAL.ink });
    }

    // Map / Exit mini button + Mute button
    const mapHover = addBtn('battle_map', 406, 3, 34, 15, () => {
      ChiptuneAudio.sfx.select();
      screen = b.mode === 'campaign' ? 'map' : 'title';
      ChiptuneAudio.setTrack('overworld');
    });
    ctx.fillStyle = mapHover ? PAL.brassMid : PAL.navyMid;
    ctx.fillRect(406, 3, 34, 15);
    PixelFont.draw(ctx, 'MAP', 423, 7, PAL.white, { align: 'center', shadow: PAL.ink });
    renderMuteBtn(ctx, 446, 3);

    // 5. Lifeline Buttons on Stage Top-Left (during question phase)
    if (b.phase === 'question') {
      const pHover = addBtn('life_prune', 8, 26, 68, 16, usePruneLifeline, { disabled: b.pruneUsed });
      ctx.fillStyle = PAL.ink; ctx.fillRect(8, 26, 68, 16);
      ctx.fillStyle = b.pruneUsed ? '#1e202e' : (pHover ? PAL.teal : PAL.navyDark);
      ctx.fillRect(9, 27, 66, 14);
      if (!b.pruneUsed) { ctx.fillStyle = PAL.cyan; ctx.fillRect(9, 27, 66, 1); }
      SpriteEngine.drawIcon(ctx, 'prune', 12, 30, 1);
      PixelFont.draw(ctx, '[F] 50/50', 25, 31, b.pruneUsed ? PAL.slate : PAL.white);

      const hHover = addBtn('life_hint', 80, 26, 62, 16, useHintLifeline, { disabled: b.hintUsed });
      ctx.fillStyle = PAL.ink; ctx.fillRect(80, 26, 62, 16);
      ctx.fillStyle = b.hintUsed ? '#1e202e' : (hHover ? PAL.brassMid : PAL.navyDark);
      ctx.fillRect(81, 27, 60, 14);
      if (!b.hintUsed) { ctx.fillStyle = PAL.gold; ctx.fillRect(81, 27, 60, 1); }
      SpriteEngine.drawIcon(ctx, 'hint', 84, 30, 1);
      PixelFont.draw(ctx, '[H] HINT', 96, 31, b.hintUsed ? PAL.slate : PAL.goldLight);

      // Active Hint Parchment Ribbon
      if (b.hintVisible) {
        SceneRenderer.drawRPGBox(ctx, 148, 25, 324, 28, 'parchment');
        PixelFont.drawWrapped(ctx, 'HINT: ' + q.hint, 155, 30, 310, 9, PAL.parchmentInk);
      }
    }

    // Brief Boss Intro Taunt Toast (fades automatically, never blocks clicks)
    if (b.introBannerTimer > 0 && !b.hintVisible) {
      SceneRenderer.drawRPGBox(ctx, 148, 25, 324, 24, 'navy');
      PixelFont.draw(ctx, b.world.bossName + ': "' + b.world.taunt + '"', 310, 34, PAL.goldLight, {
        align: 'center', shadow: PAL.ink
      });
    }

    // 6. Bottom RPG Dialogue / Battle Command Panel (y = 136..268)
    if (b.phase === 'question') {
      SceneRenderer.drawRPGBox(ctx, 4, 136, 472, 132, 'navy');

      // Question text (crisp white, max 2-3 wrapped lines)
      PixelFont.drawWrapped(ctx, q.q, 14, 144, 452, 10, PAL.white, { shadow: PAL.ink });

      // 2x2 Tactile Answer Grid
      for (let i = 0; i < 4; i++) {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const bx = 12 + col * 230;
        const by = 176 + row * 43;
        const bw = 226;
        const bh = 39;
        const isPruned = b.prunedIndices.includes(i);
        const hover = addBtn('ans_' + i, bx, by, bw, bh, () => submitAnswer(i), { disabled: isPruned });
        if (hover) b.choiceCursor = i;
        const active = !isPruned && b.choiceCursor === i;

        ctx.fillStyle = PAL.ink;
        ctx.fillRect(bx, by, bw, bh);
        ctx.fillStyle = isPruned ? '#181a26' : (active ? '#33456e' : '#222b45');
        ctx.fillRect(bx + 1, by + 1, bw - 2, bh - 2);
        ctx.fillStyle = isPruned ? '#252938' : (active ? PAL.goldLight : PAL.slate);
        ctx.fillRect(bx + 1, by + 1, bw - 2, 1);
        ctx.fillStyle = PAL.ink;
        ctx.fillRect(bx + 1, by + bh - 2, bw - 2, 1);

        // Key number pill [1]-[4]
        ctx.fillStyle = isPruned ? '#252938' : (active ? PAL.gold : PAL.navyDark);
        ctx.fillRect(bx + 5, by + 6, 15, 13);
        PixelFont.draw(ctx, String(i + 1), bx + 12, by + 9, isPruned ? PAL.slate : (active ? PAL.ink : PAL.goldLight), {
          align: 'center'
        });

        // Choice text
        const txtCol = isPruned ? '#454c66' : (active ? PAL.white : PAL.silver);
        PixelFont.drawWrapped(ctx, q.choices[i], bx + 25, by + 6, bw - 31, 9, txtCol, {
          shadow: isPruned ? null : PAL.ink
        });

        // Strike-through line cleanly over pruned text
        if (isPruned) {
          ctx.fillStyle = PAL.red;
          ctx.fillRect(bx + 24, by + 10, bw - 34, 1);
        }
      }
    } else {
      // FIELD NOTE PARCHMENT FEEDBACK PANEL
      SceneRenderer.drawRPGBox(ctx, 4, 136, 472, 132, 'parchment');

      // Top result banner strip
      const bannerCol = b.lastWasCorrect ? (b.lastWasCrit ? PAL.brassMid : PAL.greenDark) : PAL.redDark;
      ctx.fillStyle = bannerCol;
      ctx.fillRect(10, 142, 460, 17);
      const headline = b.lastWasCorrect
        ? (b.lastWasCrit ? 'CRITICAL HIT! STREAK x' + b.streak + ' — BOSS STAGGERED!' : 'DIRECT HIT! SOLID SEO KNOWLEDGE!')
        : 'BOSS COUNTER-STRIKE! -1 HEART — STUDY THIS RULE:';
      PixelFont.draw(ctx, headline, 18, 147, b.lastWasCrit ? PAL.goldLight : PAL.white, { shadow: PAL.ink });

      // Correct answer confirmation
      const ansText = 'CORRECT ANSWER: ' + q.choices[q.correctIdx];
      PixelFont.drawWrapped(ctx, ansText, 16, 164, 448, 9, b.lastWasCorrect ? PAL.greenDark : PAL.redDark);

      // Divider rule
      ctx.fillStyle = PAL.parchmentBorder;
      ctx.fillRect(14, 183, 452, 1);

      // Field Note takeaway
      PixelFont.draw(ctx, 'FIELD NOTE:', 16, 189, PAL.woodDark);
      PixelFont.drawWrapped(ctx, q.note, 16, 200, 448, 10, PAL.parchmentInk);

      // Bottom bar: Codex progress + Continue CTA
      const noteCount = Object.keys(progress.unlockedNotes).length;
      PixelFont.draw(ctx, 'SAVED TO FIELD CODEX (' + noteCount + '/40)', 16, 249, PAL.parchmentSub);

      const contHover = addBtn('btn_continue', 324, 240, 142, 22, advanceAfterFeedback);
      ctx.fillStyle = PAL.ink; ctx.fillRect(324, 240, 142, 22);
      ctx.fillStyle = contHover ? PAL.green : PAL.navyDark;
      ctx.fillRect(325, 241, 140, 20);
      ctx.fillStyle = contHover ? PAL.lime : PAL.gold;
      ctx.fillRect(325, 241, 140, 1);
      PixelFont.draw(ctx, 'CONTINUE [ENTER] ▶', 395, 248, PAL.goldLight, { align: 'center', shadow: PAL.ink });
    }
  }

  function renderVictory(ctx) {
    SceneRenderer.drawTitleBackdrop(ctx, time * 0.6);
    ctx.fillStyle = 'rgba(13, 10, 20, 0.62)';
    ctx.fillRect(0, 0, W, H);
    renderMuteBtn(ctx, 448, 6);

    const s = lastSummary;
    if (!s) return;

    // Left Hero & Rank Emblem Card
    SceneRenderer.drawRPGBox(ctx, 14, 24, 144, 204, 'navy');
    SpriteEngine.drawHero(ctx, 'victory', 62, 42, 2);
    SpriteEngine.drawIcon(ctx, 'shield', 72, 94, 2);

    // 3 Star rating
    for (let i = 0; i < 3; i++) {
      PixelFont.draw(ctx, i < s.stars ? '★' : '☆', 60 + i * 24, 130, i < s.stars ? PAL.goldLight : PAL.slate, {
        scale: 2, shadow: PAL.ink
      });
    }

    PixelFont.draw(ctx, s.rankShort, 86, 158, PAL.goldLight, { scale: 2, align: 'center', shadow: PAL.ink });
    PixelFont.draw(ctx, s.rankTitle, 86, 178, PAL.cyan, { align: 'center', shadow: PAL.ink });
    PixelFont.draw(ctx, 'TOTAL: ' + s.totalXp + ' XP', 86, 196, PAL.silver, { align: 'center' });
    PixelFont.draw(ctx, 'WORLDS: ' + s.worldsClearedCount + '/5', 86, 209, PAL.lime, { align: 'center' });

    // Right Victory Ledger & Actions
    SceneRenderer.drawRPGBox(ctx, 166, 24, 300, 204, 'parchment');
    ctx.fillStyle = PAL.navyDark;
    ctx.fillRect(172, 30, 288, 22);
    PixelFont.draw(ctx, s.headline, 316, 37, PAL.goldLight, { align: 'center', shadow: PAL.ink });

    PixelFont.drawWrapped(ctx, s.flavor, 178, 58, 276, 9, PAL.parchmentSub);
    ctx.fillStyle = PAL.parchmentBorder;
    ctx.fillRect(176, 78, 280, 1);

    const statRows = [
      ['STAGE', s.modeLabel],
      ['RUN SCORE', s.score + ' XP'],
      ['ACCURACY', s.accuracy + '% (' + s.correct + '/' + s.total + ')'],
      ['MAX STREAK', s.maxStreak + 'x COMBO'],
      ['CODEX UNLOCKED', s.codexCount + ' / 40 SEO RULES'],
    ];
    statRows.forEach(([k, v], i) => {
      const y = 86 + i * 14;
      PixelFont.draw(ctx, k, 178, y, PAL.parchmentSub);
      PixelFont.draw(ctx, v, 452, y, PAL.parchmentInk, { align: 'right' });
    });

    // Share / Download Row
    const dlHover = addBtn('vic_card', 176, 162, 150, 22, () => {
      ChiptuneAudio.sfx.select();
      ResultCard.downloadCard(s);
      spawnFloatText(250, 156, 'CARD SAVED!', PAL.lime, 1);
    });
    ctx.fillStyle = PAL.ink; ctx.fillRect(176, 162, 150, 22);
    ctx.fillStyle = dlHover ? PAL.teal : PAL.navyDark;
    ctx.fillRect(177, 163, 148, 20);
    PixelFont.draw(ctx, 'SAVE RANK CARD PNG', 251, 170, PAL.goldLight, { align: 'center', shadow: PAL.ink });

    const cpHover = addBtn('vic_copy', 332, 162, 124, 22, copyShareText);
    ctx.fillStyle = PAL.ink; ctx.fillRect(332, 162, 124, 22);
    ctx.fillStyle = cpHover ? PAL.brassMid : PAL.navyMid;
    ctx.fillRect(333, 163, 122, 20);
    PixelFont.draw(ctx, copyToastTimer > 0 ? 'SCORE COPIED!' : 'COPY SCORE TEXT', 394, 170, PAL.white, {
      align: 'center', shadow: PAL.ink
    });

    // Navigation Row
    const hasNext = s.mode === 'campaign' && s.worldIdx < 4;
    const nextLabel = hasNext ? 'NEXT WORLD ▶' : 'ENDLESS MODE ▶';
    const nxtHover = addBtn('vic_next', 176, 192, 150, 24, () => {
      ChiptuneAudio.sfx.select();
      if (hasNext) {
        selectedWorld = s.worldIdx + 1;
        startCampaignBattle(selectedWorld);
      } else {
        startEndlessMode();
      }
    });
    SceneRenderer.drawRPGBox(ctx, 176, 192, 150, 24, nxtHover ? 'green' : 'navy');
    PixelFont.draw(ctx, nextLabel, 251, 201, PAL.goldLight, { align: 'center', shadow: PAL.ink });

    const mapHover = addBtn('vic_map', 332, 192, 124, 24, () => {
      ChiptuneAudio.sfx.select();
      clearFX();
      screen = 'map';
      ChiptuneAudio.setTrack('overworld');
    });
    SceneRenderer.drawRPGBox(ctx, 332, 192, 124, 24, mapHover ? 'stone' : 'navy');
    PixelFont.draw(ctx, 'WORLD MAP', 394, 201, PAL.white, { align: 'center', shadow: PAL.ink });

    // Bottom SaaSCity Attribution Bar
    const saasHover = addBtn('vic_saas', 14, 236, 452, 24, () => {
      ChiptuneAudio.sfx.select();
      openCreditsModal();
    });
    SceneRenderer.drawRPGBox(ctx, 14, 236, 452, 24, saasHover ? 'green' : 'navy');
    PixelFont.draw(ctx, 'BUILT BY SAASCITY.IO — EXPLORE FREE SAAS & SEO TOOLS ▶', 240, 245, saasHover ? PAL.goldLight : PAL.silver, {
      align: 'center', shadow: PAL.ink
    });
  }

  function renderDefeat(ctx) {
    SceneRenderer.drawBattleStage(ctx, battle ? battle.worldIdx : 0, time);
    ctx.fillStyle = 'rgba(13, 8, 18, 0.78)';
    ctx.fillRect(0, 0, W, H);

    SceneRenderer.drawRPGBox(ctx, 76, 44, 328, 176, 'red');
    PixelFont.draw(ctx, 'DEINDEXED!', 240, 62, PAL.redBright, {
      scale: 3, align: 'center', outline: PAL.ink
    });
    const bossName = battle ? battle.world.bossName : 'THE BOSS';
    PixelFont.draw(ctx, bossName + ' HELD THE SERP THIS ROUND.', 240, 96, PAL.white, {
      align: 'center', shadow: PAL.ink
    });
    PixelFont.draw(ctx, 'Every missed question is now saved in your Field Codex!', 240, 114, PAL.goldLight, {
      align: 'center', shadow: PAL.ink
    });
    if (battle) {
      PixelFont.draw(ctx, 'SCORE: ' + battle.score + ' XP · CORRECT: ' + battle.correctCount + '/' + battle.answeredCount, 240, 132, PAL.silver, {
        align: 'center'
      });
    }

    const rHover = addBtn('def_retry', 100, 156, 134, 26, () => {
      ChiptuneAudio.sfx.select();
      if (battle && battle.mode === 'endless') startEndlessMode();
      else startCampaignBattle(battle ? battle.worldIdx : 0);
    });
    SceneRenderer.drawRPGBox(ctx, 100, 156, 134, 26, rHover ? 'green' : 'navy');
    PixelFont.draw(ctx, 'RETRY BATTLE ▶', 167, 166, PAL.goldLight, { align: 'center', shadow: PAL.ink });

    const mHover = addBtn('def_map', 246, 156, 134, 26, () => {
      ChiptuneAudio.sfx.select();
      screen = 'map';
      ChiptuneAudio.setTrack('overworld');
    });
    SceneRenderer.drawRPGBox(ctx, 246, 156, 134, 26, mHover ? 'stone' : 'navy');
    PixelFont.draw(ctx, 'WORLD MAP', 313, 166, PAL.white, { align: 'center', shadow: PAL.ink });

    const cHover = addBtn('def_codex', 168, 188, 144, 20, () => {
      ChiptuneAudio.sfx.select();
      codexWorld = battle ? battle.worldIdx : 0;
      codexScroll = 0;
      screen = 'codex';
    });
    ctx.fillStyle = cHover ? PAL.brassMid : PAL.navyMid;
    ctx.fillRect(168, 188, 144, 20);
    PixelFont.draw(ctx, 'REVIEW FIELD CODEX', 240, 195, PAL.white, { align: 'center', shadow: PAL.ink });
  }

  function renderCodex(ctx) {
    ctx.fillStyle = PAL.navyDark;
    ctx.fillRect(0, 0, W, H);

    // Top bar
    SceneRenderer.drawRPGBox(ctx, 6, 4, 468, 28, 'navy');
    const bkHover = addBtn('codex_back', 12, 10, 62, 16, () => {
      ChiptuneAudio.sfx.select();
      screen = 'title';
    });
    ctx.fillStyle = bkHover ? PAL.brassMid : PAL.navyLight;
    ctx.fillRect(12, 10, 62, 16);
    PixelFont.draw(ctx, '← BACK', 43, 15, PAL.white, { align: 'center', shadow: PAL.ink });

    PixelFont.draw(ctx, 'SEO FIELD CODEX (' + Object.keys(progress.unlockedNotes).length + '/40)', 208, 14, PAL.goldLight, {
      align: 'center', shadow: PAL.ink
    });

    const stHover = addBtn('codex_study', 346, 10, 92, 16, () => {
      ChiptuneAudio.sfx.select();
      codexStudyAll = !codexStudyAll;
    });
    ctx.fillStyle = codexStudyAll ? PAL.green : (stHover ? PAL.brassMid : PAL.navyMid);
    ctx.fillRect(346, 10, 92, 16);
    PixelFont.draw(ctx, codexStudyAll ? 'STUDY: ALL ON' : 'STUDY ALL', 392, 15, PAL.white, { align: 'center', shadow: PAL.ink });
    renderMuteBtn(ctx, 444, 10);

    // 5 World Tabs
    WORLDS.forEach((w, idx) => {
      const tx = 8 + idx * 94;
      const tabHover = addBtn('codex_tab_' + idx, tx, 36, 90, 18, () => {
        ChiptuneAudio.sfx.hover();
        codexWorld = idx;
        codexScroll = 0;
      });
      const active = codexWorld === idx;
      ctx.fillStyle = PAL.ink; ctx.fillRect(tx, 36, 90, 18);
      ctx.fillStyle = active ? PAL.parchmentBg : (tabHover ? PAL.navyLight : PAL.navyMid);
      ctx.fillRect(tx + 1, 37, 88, 17);
      PixelFont.draw(ctx, 'W' + w.num + ' ' + w.name.split(' ')[0].toUpperCase(), tx + 45, 42, active ? PAL.parchmentInk : PAL.silver, {
        align: 'center'
      });
    });

    // Main Parchment Journal Box
    SceneRenderer.drawRPGBox(ctx, 6, 54, 468, 210, 'parchment');
    const world = WORLDS[codexWorld];
    PixelFont.draw(ctx, 'WORLD ' + world.num + ': ' + world.topic.toUpperCase(), 16, 62, PAL.woodDark);

    const list = QUESTIONS.filter(q => q.world === codexWorld);
    const pageSize = 3;
    const maxPage = Math.ceil(list.length / pageSize) - 1;
    const page = Math.max(0, Math.min(maxPage, codexScroll));
    const slice = list.slice(page * pageSize, page * pageSize + pageSize);

    slice.forEach((item, idx) => {
      const y = 76 + idx * 54;
      const unlocked = codexStudyAll || !!progress.unlockedNotes[item.id];
      ctx.fillStyle = 'rgba(156, 115, 68, 0.14)';
      ctx.fillRect(14, y, 452, 49);
      ctx.fillStyle = PAL.parchmentBorder;
      ctx.fillRect(14, y, 3, 49);

      if (unlocked) {
        PixelFont.draw(ctx, '#' + (page * pageSize + idx + 1) + '  ' + item.options[item.answer], 22, y + 4, PAL.greenDark);
        PixelFont.drawWrapped(ctx, item.note, 22, y + 15, 438, 10, PAL.parchmentInk);
      } else {
        PixelFont.draw(ctx, '#' + (page * pageSize + idx + 1) + '  [LOCKED FIELD NOTE]', 22, y + 10, PAL.parchmentSub);
        PixelFont.draw(ctx, 'Answer this encounter in battle — or toggle STUDY ALL above.', 22, y + 24, PAL.parchmentSub);
      }
    });

    // Pagination buttons
    const prevHover = addBtn('codex_prev', 14, 240, 86, 18, () => {
      if (codexScroll > 0) { codexScroll--; ChiptuneAudio.sfx.hover(); }
    }, { disabled: page === 0 });
    ctx.fillStyle = page === 0 ? PAL.parchmentMid : (prevHover ? PAL.brassMid : PAL.navyDark);
    ctx.fillRect(14, 240, 86, 18);
    PixelFont.draw(ctx, '← PREV', 57, 246, page === 0 ? PAL.parchmentBorder : PAL.white, { align: 'center' });

    PixelFont.draw(ctx, 'PAGE ' + (page + 1) + ' / ' + (maxPage + 1), 240, 246, PAL.parchmentInk, { align: 'center' });

    const nextHover = addBtn('codex_next', 380, 240, 86, 18, () => {
      if (codexScroll < maxPage) { codexScroll++; ChiptuneAudio.sfx.hover(); }
    }, { disabled: page >= maxPage });
    ctx.fillStyle = page >= maxPage ? PAL.parchmentMid : (nextHover ? PAL.brassMid : PAL.navyDark);
    ctx.fillRect(380, 240, 86, 18);
    PixelFont.draw(ctx, 'NEXT →', 423, 246, page >= maxPage ? PAL.parchmentBorder : PAL.white, { align: 'center' });
  }

  function renderMuteBtn(ctx, x, y) {
    const hover = addBtn('btn_mute', x, y, 26, 15, () => {
      ChiptuneAudio.toggleMute();
    });
    ctx.fillStyle = PAL.ink; ctx.fillRect(x, y, 26, 15);
    ctx.fillStyle = hover ? PAL.brassMid : PAL.navyMid;
    ctx.fillRect(x + 1, y + 1, 24, 13);
    SpriteEngine.drawIcon(ctx, ChiptuneAudio.isMuted() ? 'soundOff' : 'soundOn', x + 8, y + 3, 1);
  }

  function renderFX(ctx) {
    // Pixel particles
    particles.forEach(p => {
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    });
    // Floating combat numbers
    floatTexts.forEach(f => {
      PixelFont.draw(ctx, f.text, Math.round(f.x), Math.round(f.y), f.color, {
        scale: f.scale, align: 'center', outline: PAL.ink
      });
    });
  }

  // =========================================================================
  // UPDATE & LOOP
  // =========================================================================
  function update(dt) {
    time += dt;
    if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);
    if (copyToastTimer > 0) copyToastTimer = Math.max(0, copyToastTimer - dt);

    if (battle) {
      if (battle.feedbackGuard > 0) battle.feedbackGuard = Math.max(0, battle.feedbackGuard - dt);
      if (battle.introBannerTimer > 0) battle.introBannerTimer = Math.max(0, battle.introBannerTimer - dt);
      if (battle.heroFlash > 0) battle.heroFlash = Math.max(0, battle.heroFlash - dt);
      if (battle.bossFlash > 0) battle.bossFlash = Math.max(0, battle.bossFlash - dt);
      if (battle.heroAnimTimer > 0) {
        battle.heroAnimTimer -= dt;
        if (battle.heroAnimTimer <= 0) battle.heroAnim = 'idle';
      }
      if (battle.bossAnimTimer > 0) {
        battle.bossAnimTimer -= dt;
        if (battle.bossAnimTimer <= 0) battle.bossAnim = 'idle';
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const f = floatTexts[i];
      f.life -= dt;
      if (f.life <= 0) { floatTexts.splice(i, 1); continue; }
      f.y -= 22 * dt;
    }
  }

  function render() {
    buttons = [];
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (shakeTime > 0) {
      const dx = Math.round((Math.random() - 0.5) * 2 * shakeMag);
      const dy = Math.round((Math.random() - 0.5) * 2 * shakeMag);
      ctx.translate(dx, dy);
    }

    if (screen === 'title') renderTitle(ctx);
    else if (screen === 'map') renderMap(ctx);
    else if (screen === 'battle') renderBattle(ctx);
    else if (screen === 'victory') renderVictory(ctx);
    else if (screen === 'defeat') renderDefeat(ctx);
    else if (screen === 'codex') renderCodex(ctx);

    renderFX(ctx);
    ctx.restore();

    // Update hovered button from pointer
    updateHover();
  }

  function updateHover() {
    let found = null;
    for (let i = buttons.length - 1; i >= 0; i--) {
      const b = buttons[i];
      if (!b.disabled && pointer.x >= b.x && pointer.x <= b.x + b.w && pointer.y >= b.y && pointer.y <= b.y + b.h) {
        found = b.id;
        break;
      }
    }
    if (found !== hoveredId) {
      hoveredId = found;
      canvas.style.cursor = found ? 'pointer' : 'default';
    }
  }

  function toLogicalCoords(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * W,
      y: ((clientY - rect.top) / rect.height) * H,
    };
  }

  function handlePointerDown(clientX, clientY) {
    ChiptuneAudio.unlock();
    if (isCreditsOpen()) return;
    const pt = toLogicalCoords(clientX, clientY);
    pointer = pt;
    for (let i = buttons.length - 1; i >= 0; i--) {
      const b = buttons[i];
      if (!b.disabled && pt.x >= b.x && pt.x <= b.x + b.w && pt.y >= b.y && pt.y <= b.y + b.h) {
        b.onClick();
        return;
      }
    }
  }

  function handleKeyDown(e) {
    ChiptuneAudio.unlock();
    const key = e.key;

    if (isCreditsOpen()) {
      if (key === 'Escape') { closeCreditsModal(); e.preventDefault(); }
      return;
    }

    if (key === 'm' || key === 'M') {
      ChiptuneAudio.toggleMute();
      e.preventDefault();
      return;
    }

    if (screen === 'title') {
      if (key === 'ArrowDown' || key === 's' || key === 'S') {
        titleIndex = (titleIndex + 1) % 4;
        ChiptuneAudio.sfx.hover();
        e.preventDefault();
      } else if (key === 'ArrowUp' || key === 'w' || key === 'W') {
        titleIndex = (titleIndex + 3) % 4;
        ChiptuneAudio.sfx.hover();
        e.preventDefault();
      } else if (key === 'Enter' || key === ' ') {
        ChiptuneAudio.sfx.select();
        if (titleIndex === 0) { clearFX(); screen = 'map'; ChiptuneAudio.setTrack('overworld'); }
        else if (titleIndex === 1) startEndlessMode();
        else if (titleIndex === 2) { clearFX(); screen = 'codex'; codexScroll = 0; }
        else openCreditsModal();
        e.preventDefault();
      }
    } else if (screen === 'map') {
      if (key === 'ArrowRight' || key === 'd' || key === 'D') {
        selectedWorld = (selectedWorld + 1) % WORLDS.length;
        ChiptuneAudio.sfx.hover();
        e.preventDefault();
      } else if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
        selectedWorld = (selectedWorld + WORLDS.length - 1) % WORLDS.length;
        ChiptuneAudio.sfx.hover();
        e.preventDefault();
      } else if (key === 'Enter' || key === ' ') {
        ChiptuneAudio.sfx.select();
        startCampaignBattle(selectedWorld);
        e.preventDefault();
      } else if (key === 'Escape') {
        ChiptuneAudio.sfx.select();
        screen = 'title';
        e.preventDefault();
      } else if (key >= '1' && key <= '5') {
        selectedWorld = parseInt(key, 10) - 1;
        ChiptuneAudio.sfx.hover();
      }
    } else if (screen === 'battle') {
      if (battle.phase === 'question') {
        if (key >= '1' && key <= '4') {
          submitAnswer(parseInt(key, 10) - 1);
          e.preventDefault();
        } else if (key === 'f' || key === 'F') {
          usePruneLifeline();
          e.preventDefault();
        } else if (key === 'h' || key === 'H') {
          useHintLifeline();
          e.preventDefault();
        } else if (key === 'ArrowRight') {
          battle.choiceCursor = (battle.choiceCursor + 1) % 4;
          ChiptuneAudio.sfx.hover();
          e.preventDefault();
        } else if (key === 'ArrowLeft') {
          battle.choiceCursor = (battle.choiceCursor + 3) % 4;
          ChiptuneAudio.sfx.hover();
          e.preventDefault();
        } else if (key === 'ArrowDown' || key === 'ArrowUp') {
          battle.choiceCursor = (battle.choiceCursor + 2) % 4;
          ChiptuneAudio.sfx.hover();
          e.preventDefault();
        } else if (key === 'Enter' || key === ' ') {
          submitAnswer(battle.choiceCursor);
          e.preventDefault();
        } else if (key === 'Escape') {
          screen = battle.mode === 'campaign' ? 'map' : 'title';
          ChiptuneAudio.setTrack('overworld');
          e.preventDefault();
        }
      } else if (battle.phase === 'feedback') {
        if (key === 'Enter' || key === ' ') {
          advanceAfterFeedback();
          e.preventDefault();
        }
      }
    } else if (screen === 'victory') {
      if (key === 'Enter' || key === ' ') {
        ChiptuneAudio.sfx.select();
        if (lastSummary && lastSummary.mode === 'campaign' && lastSummary.worldIdx < 4) {
          selectedWorld = lastSummary.worldIdx + 1;
          startCampaignBattle(selectedWorld);
        } else {
          screen = 'map';
          ChiptuneAudio.setTrack('overworld');
        }
        e.preventDefault();
      } else if (key === 'Escape') {
        clearFX();
        screen = 'map';
        ChiptuneAudio.setTrack('overworld');
      }
    } else if (screen === 'defeat') {
      if (key === 'Enter' || key === ' ') {
        ChiptuneAudio.sfx.select();
        if (battle && battle.mode === 'endless') startEndlessMode();
        else startCampaignBattle(battle ? battle.worldIdx : 0);
        e.preventDefault();
      } else if (key === 'Escape') {
        clearFX();
        screen = 'map';
        ChiptuneAudio.setTrack('overworld');
      }
    } else if (screen === 'codex') {
      if (key === 'Escape') { screen = 'title'; ChiptuneAudio.sfx.select(); }
      else if (key === 'ArrowRight') { codexScroll = Math.min(2, codexScroll + 1); ChiptuneAudio.sfx.hover(); }
      else if (key === 'ArrowLeft') { codexScroll = Math.max(0, codexScroll - 1); ChiptuneAudio.sfx.hover(); }
    }
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    update(dt);
    render();
    rafId = requestAnimationFrame(loop);
  }

  function init() {
    canvas = document.getElementById('game-canvas');
    if (!canvas) return;
    canvas.width = W;
    canvas.height = H;
    ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    canvas.addEventListener('mousemove', e => {
      pointer = toLogicalCoords(e.clientX, e.clientY);
      updateHover();
    });
    canvas.addEventListener('mouseleave', () => {
      pointer = { x: -1, y: -1 };
      hoveredId = null;
    });
    canvas.addEventListener('mousedown', e => {
      if (e.button === 0) handlePointerDown(e.clientX, e.clientY);
    });
    canvas.addEventListener('touchstart', e => {
      if (e.touches.length > 0) {
        e.preventDefault();
        handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: false });

    window.addEventListener('keydown', handleKeyDown);

    const closeBtn = document.getElementById('credits-close');
    const modal = document.getElementById('credits-modal');
    if (closeBtn) closeBtn.addEventListener('click', closeCreditsModal);
    if (modal) {
      modal.addEventListener('click', e => {
        if (e.target === modal) closeCreditsModal();
      });
    }

    ChiptuneAudio.setTrack('overworld');
    rafId = requestAnimationFrame(loop);
  }

  // Expose debug/test hook cleanly for automated verification & press-kit art capture
  function getState() {
    return {
      screen,
      selectedWorld,
      battle: battle ? {
        mode: battle.mode,
        worldIdx: battle.worldIdx,
        qIndex: battle.qIndex,
        phase: battle.phase,
        heroHp: battle.heroHp,
        bossHp: battle.bossHp,
        score: battle.score,
        streak: battle.streak,
        correctIdx: currentQuestion() ? currentQuestion().correctIdx : -1,
      } : null,
      worldsCount: WORLDS.length,
      questionsCount: QUESTIONS.length,
      codexCount: Object.keys(progress.unlockedNotes).length,
    };
  }

  return {
    init,
    getState,
    openCreditsModal,
    closeCreditsModal,
    _renderTitle: (c, t) => SceneRenderer.drawTitleBackdrop(c, t),
    _sprites: SpriteEngine,
    _font: PixelFont,
    _scenes: SceneRenderer,
    _worlds: WORLDS,
    _questions: QUESTIONS,
    _pal: PAL,
    _resultCard: ResultCard,
    _jumpToVictoryDemo: () => {
      progress.worldsCleared.cavern = { stars: 3, bestScore: 865 };
      progress.worldsCleared.woods = { stars: 3, bestScore: 885 };
      progress.worldsCleared.forge = { stars: 2, bestScore: 760 };
      progress.worldsCleared.spire = { stars: 3, bestScore: 910 };
      progress.worldsCleared.citadel = { stars: 3, bestScore: 950 };
      progress.totalXp = 4370;
      QUESTIONS.slice(0, 28).forEach(q => { progress.unlockedNotes[q.id] = true; });
      lastSummary = {
        mode: 'campaign',
        worldIdx: 4,
        modeLabel: 'W5 · Rank #1 Citadel',
        headline: 'RANK #1 CITADEL CONQUERED!',
        flavor: WORLDS[4].defeatLine,
        score: 950,
        totalXp: 4370,
        accuracy: 100,
        correct: 5,
        total: 5,
        maxStreak: 5,
        stars: 3,
        worldsClearedCount: 5,
        codexCount: 28,
        rankShort: 'DR 90',
        rankTitle: 'SERP GRANDMASTER',
        allDone: true,
      };
      screen = 'victory';
      spawnConfetti(45);
    }
  };
})();

window.addEventListener('DOMContentLoaded', () => {
  SerpQuest.init();
});
