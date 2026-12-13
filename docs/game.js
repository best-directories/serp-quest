/* SERP QUEST v1.0.0 — 16-Bit Pixel-Art SEO RPG — Built by SaaSCity.io (MIT License) */
(function () {
'use strict';

/* ===== palette.js ===== */
// 16-bit SNES/GBA inspired warm fantasy palette (zero neon SaaS slop)
const PAL = {
  // Core outlines & darks
  ink: '#14101c',
  void: '#0d0a14',
  navyDark: '#1b2034',
  navyMid: '#262f4d',
  navyLight: '#36446b',
  slate: '#54648c',
  mist: '#8b9bb4',
  silver: '#c0cbdc',
  white: '#f6f2e8',

  // RPG Brass, Gold & Wood Chrome
  woodDark: '#3a221d',
  woodMid: '#5c3629',
  woodLight: '#8a5439',
  brassDark: '#7a4b2a',
  brassMid: '#be772b',
  gold: '#e8b741',
  goldLight: '#ffe885',

  // Parchment Field Notes
  parchmentBg: '#f3e7cb',
  parchmentMid: '#e2cea4',
  parchmentBorder: '#9c7344',
  parchmentInk: '#2c1e18',
  parchmentSub: '#5e4332',

  // Combat & Status
  redDark: '#6b1d2f',
  red: '#d13b46',
  redBright: '#ff6e72',
  orange: '#eb792d',
  amber: '#f5a938',

  greenDark: '#1d4f3c',
  green: '#33985a',
  greenBright: '#6bd17b',
  lime: '#a8e66d',

  tealDark: '#1b3f52',
  teal: '#2a7b88',
  cyan: '#52c3d6',
  sky: '#7cd8f5',

  purpleDark: '#2c1e45',
  purple: '#5d3880',
  violet: '#9362b8',
  lavender: '#cbb0e8',

  // World-specific earth & stone
  stoneDark: '#2a2a38',
  stoneMid: '#45475c',
  stoneLight: '#6b7089',
  moss: '#427a43',
  bark: '#4f3224',
  leafDark: '#1e4234',
  leafMid: '#2f6a46',
  leafLight: '#589c52',
  lava: '#f05a28',
  lavaGlow: '#ffba42',
};



/* ===== font.js ===== */
// Hand-crafted crisp proportional 5x7 pixel bitmap font (GBA/SNES RPG style)
// Zero external font dependencies — renders pixel-exact on any offline canvas.

const FONT_GLYPHS = {
  ' ': { w: 3, g: [] },
  'A': { w: 5, g: ['01110','10001','10001','11111','10001','10001','10001'] },
  'B': { w: 5, g: ['11110','10001','10001','11110','10001','10001','11110'] },
  'C': { w: 5, g: ['01110','10001','10000','10000','10000','10001','01110'] },
  'D': { w: 5, g: ['11110','10001','10001','10001','10001','10001','11110'] },
  'E': { w: 5, g: ['11111','10000','10000','11110','10000','10000','11111'] },
  'F': { w: 5, g: ['11111','10000','10000','11110','10000','10000','10000'] },
  'G': { w: 5, g: ['01110','10001','10000','10111','10001','10001','01110'] },
  'H': { w: 5, g: ['10001','10001','10001','11111','10001','10001','10001'] },
  'I': { w: 3, g: ['111','010','010','010','010','010','111'] },
  'J': { w: 5, g: ['00111','00010','00010','00010','10010','10010','01100'] },
  'K': { w: 5, g: ['10001','10010','10100','11000','10100','10010','10001'] },
  'L': { w: 5, g: ['10000','10000','10000','10000','10000','10000','11111'] },
  'M': { w: 5, g: ['10001','11011','10101','10101','10001','10001','10001'] },
  'N': { w: 5, g: ['10001','11001','10101','10011','10001','10001','10001'] },
  'O': { w: 5, g: ['01110','10001','10001','10001','10001','10001','01110'] },
  'P': { w: 5, g: ['11110','10001','10001','11110','10000','10000','10000'] },
  'Q': { w: 5, g: ['01110','10001','10001','10001','10101','10010','01101'] },
  'R': { w: 5, g: ['11110','10001','10001','11110','10100','10010','10001'] },
  'S': { w: 5, g: ['01111','10000','10000','01110','00001','00001','11110'] },
  'T': { w: 5, g: ['11111','00100','00100','00100','00100','00100','00100'] },
  'U': { w: 5, g: ['10001','10001','10001','10001','10001','10001','01110'] },
  'V': { w: 5, g: ['10001','10001','10001','10001','10001','01010','00100'] },
  'W': { w: 5, g: ['10001','10001','10001','10101','10101','11011','10001'] },
  'X': { w: 5, g: ['10001','10001','01010','00100','01010','10001','10001'] },
  'Y': { w: 5, g: ['10001','10001','01010','00100','00100','00100','00100'] },
  'Z': { w: 5, g: ['11111','00001','00010','00100','01000','10000','11111'] },

  'a': { w: 4, g: ['0000','0000','0110','0001','0111','1001','0111'] },
  'b': { w: 4, g: ['1000','1000','1110','1001','1001','1001','1110'] },
  'c': { w: 4, g: ['0000','0000','0111','1000','1000','1000','0111'] },
  'd': { w: 4, g: ['0001','0001','0111','1001','1001','1001','0111'] },
  'e': { w: 4, g: ['0000','0000','0110','1001','1111','1000','0111'] },
  'f': { w: 3, g: ['011','100','111','100','100','100','100'] },
  'g': { w: 4, g: ['0000','0000','0111','1001','1001','0111','0001','0110'] },
  'h': { w: 4, g: ['1000','1000','1110','1001','1001','1001','1001'] },
  'i': { w: 2, g: ['10','00','10','10','10','10','11'] },
  'j': { w: 3, g: ['001','000','001','001','001','001','101','010'] },
  'k': { w: 4, g: ['1000','1000','1001','1010','1100','1010','1001'] },
  'l': { w: 2, g: ['10','10','10','10','10','10','01'] },
  'm': { w: 5, g: ['00000','00000','11010','10101','10101','10101','10001'] },
  'n': { w: 4, g: ['0000','0000','1110','1001','1001','1001','1001'] },
  'o': { w: 4, g: ['0000','0000','0110','1001','1001','1001','0110'] },
  'p': { w: 4, g: ['0000','0000','1110','1001','1001','1110','1000','1000'] },
  'q': { w: 4, g: ['0000','0000','0111','1001','1001','0111','0001','0001'] },
  'r': { w: 4, g: ['0000','0000','1011','1100','1000','1000','1000'] },
  's': { w: 4, g: ['0000','0000','0111','1000','0110','0001','1110'] },
  't': { w: 3, g: ['010','010','111','010','010','010','001'] },
  'u': { w: 4, g: ['0000','0000','1001','1001','1001','1001','0111'] },
  'v': { w: 4, g: ['0000','0000','1001','1001','1001','0110','0110'] },
  'w': { w: 5, g: ['00000','00000','10001','10001','10101','10101','01010'] },
  'x': { w: 4, g: ['0000','0000','1001','0110','0110','1001','1001'] },
  'y': { w: 4, g: ['0000','0000','1001','1001','1001','0111','0001','0110'] },
  'z': { w: 4, g: ['0000','0000','1111','0010','0100','1000','1111'] },

  '0': { w: 5, g: ['01110','10001','10011','10101','11001','10001','01110'] },
  '1': { w: 3, g: ['010','110','010','010','010','010','111'] },
  '2': { w: 5, g: ['01110','10001','00001','00110','01000','10000','11111'] },
  '3': { w: 5, g: ['11110','00001','00001','01110','00001','00001','11110'] },
  '4': { w: 5, g: ['00010','00110','01010','10010','11111','00010','00010'] },
  '5': { w: 5, g: ['11111','10000','11110','00001','00001','10001','01110'] },
  '6': { w: 5, g: ['01110','10000','10000','11110','10001','10001','01110'] },
  '7': { w: 5, g: ['11111','00001','00010','00100','01000','01000','01000'] },
  '8': { w: 5, g: ['01110','10001','10001','01110','10001','10001','01110'] },
  '9': { w: 5, g: ['01110','10001','10001','01111','00001','00001','01110'] },

  '.': { w: 2, g: ['00','00','00','00','00','11','11'] },
  ',': { w: 2, g: ['00','00','00','00','00','01','01','10'] },
  ':': { w: 2, g: ['00','00','11','00','00','11','00'] },
  ';': { w: 2, g: ['00','00','01','00','00','01','01','10'] },
  '!': { w: 2, g: ['11','11','11','11','00','11','11'] },
  '?': { w: 5, g: ['01110','10001','00010','00100','00100','00000','00100'] },
  '-': { w: 4, g: ['0000','0000','0000','1111','0000','0000','0000'] },
  '–': { w: 4, g: ['0000','0000','0000','1111','0000','0000','0000'] },
  '—': { w: 5, g: ['00000','00000','00000','11111','00000','00000','00000'] },
  '_': { w: 5, g: ['00000','00000','00000','00000','00000','00000','11111'] },
  '+': { w: 5, g: ['00000','00100','00100','11111','00100','00100','00000'] },
  '=': { w: 4, g: ['0000','0000','1111','0000','1111','0000','0000'] },
  '/': { w: 4, g: ['0001','0001','0010','0100','0100','1000','1000'] },
  '\\':{ w: 4, g: ['1000','1000','0100','0100','0010','0001','0001'] },
  '(': { w: 3, g: ['001','010','100','100','100','010','001'] },
  ')': { w: 3, g: ['100','010','001','001','001','010','100'] },
  '[': { w: 3, g: ['111','100','100','100','100','100','111'] },
  ']': { w: 3, g: ['111','001','001','001','001','001','111'] },
  '{': { w: 3, g: ['011','010','010','100','010','010','011'] },
  '}': { w: 3, g: ['110','010','010','001','010','010','110'] },
  '<': { w: 4, g: ['0001','0010','0100','1000','0100','0010','0001'] },
  '>': { w: 4, g: ['1000','0100','0010','0001','0010','0100','1000'] },
  '#': { w: 5, g: ['01010','01010','11111','01010','11111','01010','01010'] },
  '%': { w: 5, g: ['11001','11010','00010','00100','01000','01011','10011'] },
  '&': { w: 5, g: ['01100','10010','10100','01000','10101','10010','01101'] },
  '*': { w: 5, g: ['00000','10101','01110','11111','01110','10101','00000'] },
  "'": { w: 2, g: ['10','10','00','00','00','00','00'] },
  '’': { w: 2, g: ['10','10','00','00','00','00','00'] },
  '"': { w: 4, g: ['1010','1010','0000','0000','0000','0000','0000'] },
  '@': { w: 5, g: ['01110','10001','10111','10101','10110','10000','01110'] },
  '·': { w: 2, g: ['00','00','00','11','11','00','00'] },
  '★': { w: 7, g: ['0001000','0001000','1111111','0111110','0011100','0110110','1000001'] },
  '☆': { w: 7, g: ['0001000','0010100','1100011','0100010','0010100','0101010','1000001'] },
  '▶': { w: 5, g: ['10000','11000','11100','11110','11100','11000','10000'] },
  '←': { w: 5, g: ['00100','01000','11111','01000','00100','00000','00000'] },
  '→': { w: 5, g: ['00100','00010','11111','00010','00100','00000','00000'] },
};

const PixelFont = {
  measure(str, scale = 1) {
    let w = 0;
    const s = String(str);
    for (let i = 0; i < s.length; i++) {
      const ch = FONT_GLYPHS[s[i]] || FONT_GLYPHS[s[i].toUpperCase()] || FONT_GLYPHS[' '];
      w += (ch.w + 1) * scale;
    }
    return Math.max(0, w - scale);
  },

  draw(ctx, str, x, y, color = PAL.white, opts = {}) {
    const scale = opts.scale || 1;
    const align = opts.align || 'left';
    const shadow = opts.shadow || null;
    const outline = opts.outline || null;
    const gradTop = opts.gradientTop || null;
    const gradBot = opts.gradientBot || null;
    const s = String(str);

    let startX = Math.round(x);
    const startY = Math.round(y);
    if (align !== 'left') {
      const totalW = this.measure(s, scale);
      if (align === 'center') startX = Math.round(x - totalW / 2);
      else if (align === 'right') startX = Math.round(x - totalW);
    }

    const drawPass = (ox, oy, fillColor, useGrad) => {
      let cx = startX + ox;
      for (let i = 0; i < s.length; i++) {
        const ch = FONT_GLYPHS[s[i]] || FONT_GLYPHS[s[i].toUpperCase()] || FONT_GLYPHS[' '];
        const rows = ch.g;
        for (let r = 0; r < rows.length; r++) {
          const row = rows[r];
          if (useGrad && gradTop && gradBot) {
            ctx.fillStyle = r < 3 ? gradTop : (r < 5 ? fillColor : gradBot);
          } else {
            ctx.fillStyle = fillColor;
          }
          for (let c = 0; c < row.length; c++) {
            if (row[c] === '1') {
              ctx.fillRect(cx + c * scale, startY + oy + r * scale, scale, scale);
            }
          }
        }
        cx += (ch.w + 1) * scale;
      }
    };

    if (outline) {
      const d = Math.max(1, Math.floor(scale * 0.6));
      drawPass(-d, 0, outline, false);
      drawPass(d, 0, outline, false);
      drawPass(0, -d, outline, false);
      drawPass(0, d, outline, false);
      drawPass(-d, d, outline, false);
      drawPass(d, d, outline, false);
      drawPass(-d, -d, outline, false);
      drawPass(d, -d, outline, false);
    }
    if (shadow) {
      drawPass(scale, scale, shadow, false);
    }
    drawPass(0, 0, color, true);
  },

  wrap(str, maxWidth, scale = 1) {
    const words = String(str).split(' ');
    const lines = [];
    let current = '';
    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const test = current ? current + ' ' + word : word;
      if (this.measure(test, scale) <= maxWidth) {
        current = test;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  },

  drawWrapped(ctx, str, x, y, maxWidth, lineHeight, color = PAL.white, opts = {}) {
    const scale = opts.scale || 1;
    const lines = this.wrap(str, maxWidth, scale);
    for (let i = 0; i < lines.length; i++) {
      this.draw(ctx, lines[i], x, y + i * lineHeight, color, opts);
    }
    return lines.length;
  }
};



/* ===== audio.js ===== */
// Pure WebAudio 8-bit/16-bit Chiptune Synthesizer & Music Sequencer
// Muted until first user interaction; zero external audio assets.

const ChiptuneAudio = (() => {
  let ctx = null;
  let masterGain = null;
  let bgmGain = null;
  let sfxGain = null;
  let muted = false;
  let unlocked = false;
  let currentTrack = null;
  let stepTimer = null;
  let stepIndex = 0;

  // MIDI note number to Hz
  function midiToHz(n) {
    return 440 * Math.pow(2, (n - 69) / 12);
  }

  function ensureContext() {
    if (ctx) {
      if (ctx.state === 'suspended' && !muted) {
        ctx.resume().catch(() => {});
      }
      return true;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0 : 0.42;
      masterGain.connect(ctx.destination);

      bgmGain = ctx.createGain();
      bgmGain.gain.value = 0.24;
      bgmGain.connect(masterGain);

      sfxGain = ctx.createGain();
      sfxGain.gain.value = 0.55;
      sfxGain.connect(masterGain);
      return true;
    } catch {
      return false;
    }
  }

  function unlock() {
    if (unlocked) return;
    if (!ensureContext()) return;
    unlocked = true;
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (currentTrack && !stepTimer && !muted) {
      startLoop();
    }
  }

  function playTone(freq, dur, type, vol, target, delay = 0, slideTo = null) {
    if (!ctx || muted || !unlocked || !freq) return;
    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + dur);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(target || sfxGain);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch {
      // Ignore audio scheduling errors in restricted environments
    }
  }

  function playNoise(dur, vol, highpass = 1200, target = null, delay = 0) {
    if (!ctx || muted || !unlocked) return;
    try {
      const now = ctx.currentTime + delay;
      const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < sampleCount; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(highpass, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(target || sfxGain);
      src.start(now);
      src.stop(now + dur + 0.02);
    } catch {
      // Ignore
    }
  }

  // Original 16-bit Adventure Overworld Track (32 eighth-note steps, C major / A minor heroic)
  const TRACKS = {
    overworld: {
      stepMs: 175,
      lead: [
        72, 0, 76, 79, 81, 0, 79, 76,
        74, 0, 77, 74, 72, 0, 67, 0,
        69, 0, 72, 76, 79, 0, 76, 72,
        74, 76, 74, 71, 72, 0, 0, 0,
      ],
      bass: [
        48, 0, 55, 0, 48, 0, 55, 0,
        50, 0, 55, 0, 48, 0, 55, 0,
        45, 0, 52, 0, 48, 0, 55, 0,
        50, 0, 43, 0, 48, 55, 48, 0,
      ],
      arp: [
        64, 67, 72, 67, 65, 69, 72, 69,
        62, 65, 69, 65, 64, 67, 72, 67,
        60, 64, 69, 64, 64, 67, 72, 67,
        62, 67, 71, 67, 64, 67, 72, 0,
      ],
      perc: false,
    },
    battle: {
      stepMs: 138,
      lead: [
        62, 0, 65, 69, 74, 0, 72, 69,
        70, 0, 69, 67, 69, 0, 65, 0,
        62, 65, 69, 74, 77, 0, 76, 74,
        72, 0, 70, 69, 67, 69, 64, 0,
      ],
      bass: [
        38, 38, 45, 38, 38, 38, 45, 41,
        46, 46, 41, 46, 45, 45, 40, 45,
        38, 38, 45, 38, 41, 41, 48, 41,
        43, 43, 46, 43, 45, 45, 49, 45,
      ],
      arp: [
        57, 62, 65, 62, 57, 62, 65, 62,
        58, 62, 65, 62, 57, 61, 64, 61,
        57, 62, 65, 62, 60, 65, 69, 65,
        58, 62, 67, 62, 57, 61, 64, 69,
      ],
      perc: true,
    },
    victory: {
      stepMs: 160,
      lead: [
        72, 0, 76, 79, 84, 0, 79, 84,
        83, 0, 79, 76, 79, 0, 0, 0,
        81, 0, 79, 76, 77, 0, 74, 71,
        72, 0, 76, 79, 84, 0, 0, 0,
      ],
      bass: [
        48, 0, 52, 55, 60, 0, 55, 52,
        55, 0, 50, 47, 55, 0, 50, 0,
        53, 0, 57, 60, 50, 0, 55, 47,
        48, 0, 55, 52, 48, 0, 0, 0,
      ],
      arp: [
        64, 67, 72, 67, 64, 67, 72, 67,
        62, 67, 71, 67, 62, 67, 71, 67,
        65, 69, 72, 69, 62, 65, 71, 67,
        64, 67, 72, 67, 64, 67, 72, 0,
      ],
      perc: false,
    }
  };

  function tick() {
    if (!currentTrack || muted || !unlocked) return;
    const t = TRACKS[currentTrack];
    if (!t) return;
    const i = stepIndex % t.lead.length;
    const durSec = (t.stepMs / 1000) * 0.88;

    if (t.lead[i]) playTone(midiToHz(t.lead[i]), durSec, 'square', 0.24, bgmGain);
    if (t.bass[i]) playTone(midiToHz(t.bass[i]), durSec * 1.05, 'triangle', 0.36, bgmGain);
    if (t.arp[i]) playTone(midiToHz(t.arp[i]), durSec * 0.5, 'square', 0.08, bgmGain);
    if (t.perc) {
      if (i % 4 === 0) playTone(115, 0.06, 'triangle', 0.35, bgmGain, 0, 42);
      else if (i % 4 === 2) playNoise(0.055, 0.14, 1800, bgmGain);
      else playNoise(0.025, 0.05, 5000, bgmGain);
    }
    stepIndex++;
  }

  function startLoop() {
    stopLoop();
    const t = TRACKS[currentTrack];
    if (!t) return;
    stepIndex = 0;
    tick();
    stepTimer = setInterval(tick, t.stepMs);
  }

  function stopLoop() {
    if (stepTimer) {
      clearInterval(stepTimer);
      stepTimer = null;
    }
  }

  function setTrack(name) {
    if (currentTrack === name && stepTimer) return;
    currentTrack = name;
    if (unlocked && !muted && name) {
      startLoop();
    } else if (!name) {
      stopLoop();
    }
  }

  function toggleMute() {
    muted = !muted;
    if (masterGain && ctx) {
      masterGain.gain.setValueAtTime(muted ? 0 : 0.42, ctx.currentTime);
    }
    if (muted) {
      stopLoop();
    } else {
      unlock();
      if (currentTrack) startLoop();
    }
    return muted;
  }

  function isMuted() {
    return muted || !unlocked;
  }

  // Retro Sound Effects
  const sfx = {
    hover() {
      playTone(620, 0.03, 'square', 0.12, sfxGain, 0, 740);
    },
    select() {
      playTone(523.25, 0.05, 'square', 0.24, sfxGain, 0);
      playTone(783.99, 0.08, 'square', 0.24, sfxGain, 0.045);
    },
    slash() {
      playNoise(0.09, 0.35, 1600, sfxGain, 0);
      playTone(580, 0.08, 'sawtooth', 0.25, sfxGain, 0.01, 180);
      playTone(659.25, 0.09, 'square', 0.28, sfxGain, 0.08);
      playTone(987.77, 0.12, 'square', 0.26, sfxGain, 0.15);
    },
    crit() {
      playNoise(0.11, 0.42, 1200, sfxGain, 0);
      playTone(220, 0.11, 'triangle', 0.4, sfxGain, 0, 70);
      playTone(523.25, 0.07, 'square', 0.3, sfxGain, 0.06);
      playTone(659.25, 0.07, 'square', 0.3, sfxGain, 0.12);
      playTone(783.99, 0.07, 'square', 0.3, sfxGain, 0.18);
      playTone(1046.5, 0.18, 'square', 0.34, sfxGain, 0.24);
    },
    hurt() {
      playNoise(0.14, 0.4, 500, sfxGain, 0);
      playTone(210, 0.12, 'sawtooth', 0.35, sfxGain, 0, 82);
      playTone(145, 0.18, 'square', 0.3, sfxGain, 0.09, 65);
    },
    prune() {
      playTone(880, 0.05, 'square', 0.22, sfxGain, 0, 440);
      playTone(660, 0.07, 'square', 0.22, sfxGain, 0.06, 330);
    },
    hint() {
      playTone(587.33, 0.08, 'triangle', 0.32, sfxGain, 0);
      playTone(880, 0.08, 'triangle', 0.32, sfxGain, 0.06);
      playTone(1174.66, 0.16, 'triangle', 0.34, sfxGain, 0.12);
    },
    bossDefeat() {
      playNoise(0.22, 0.45, 400, sfxGain, 0);
      playTone(180, 0.22, 'sawtooth', 0.35, sfxGain, 0, 48);
      const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      const times = [0.22, 0.31, 0.40, 0.50, 0.64, 0.74];
      const durs = [0.08, 0.08, 0.08, 0.12, 0.08, 0.32];
      notes.forEach((n, idx) => playTone(n, durs[idx], 'square', 0.3, sfxGain, times[idx]));
    },
    gameOver() {
      const notes = [392, 369.99, 349.23, 329.63, 293.66];
      notes.forEach((n, idx) => playTone(n, 0.18, 'square', 0.26, sfxGain, idx * 0.16));
    }
  };

  return { unlock, setTrack, toggleMute, isMuted, sfx };
})();



/* ===== sprites.js ===== */
// Hand-crafted 16-bit pixel art sprite matrices & cached offscreen renderer.
// Every character, boss, and UI icon is authored pixel-by-pixel — zero emojis, zero generic shapes.

const SpriteEngine = (() => {
  const cache = new Map();

  function getCached(key, matrix, colors, flashWhite = false) {
    const cacheKey = key + (flashWhite ? '_W' : '');
    if (cache.has(cacheKey)) return cache.get(cacheKey);
    const h = matrix.length;
    const w = matrix[0].length;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    for (let y = 0; y < h; y++) {
      const row = matrix[y];
      for (let x = 0; x < row.length; x++) {
        const ch = row[x];
        if (ch === '.' || ch === ' ') continue;
        const col = flashWhite ? '#fffdf5' : colors[ch];
        if (!col) continue;
        g.fillStyle = col;
        g.fillRect(x, y, 1, 1);
      }
    }
    cache.set(cacheKey, c);
    return c;
  }

  function draw(ctx, key, matrix, colors, x, y, scale = 2, opts = {}) {
    const img = getCached(key, matrix, colors, !!opts.flash);
    const w = img.width * scale;
    const h = img.height * scale;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    const dx = Math.round(x);
    const dy = Math.round(y);
    if (opts.flipX) {
      ctx.translate(dx + w, dy);
      ctx.scale(-1, 1);
      ctx.drawImage(img, 0, 0, w, h);
    } else {
      ctx.drawImage(img, dx, dy, w, h);
    }
    ctx.restore();
  }

  // Color maps per sprite
  const HERO_COLORS = {
    'k': '#14101c', // ink outline
    'r': '#c9303e', // crimson cape/plume
    'R': '#f05a5b', // bright cape highlight
    'd': '#781c2c', // dark cape shadow
    's': '#8b9bb4', // steel armor mid
    'S': '#d7e2f0', // steel highlight
    'a': '#49587a', // steel shadow
    'b': '#2c4878', // tunic cobalt
    'B': '#4a77b5', // tunic highlight
    'g': '#e8b741', // gold trim
    'G': '#fff099', // gold glint
    'f': '#f0c49a', // face visor skin
    'w': '#7a4b2a', // leather boots/belt
    'W': '#b07241', // leather light
    'c': '#52c3d6', // blade cyan sheen
    'C': '#d9fbff', // blade edge gleam
  };

  const HERO_IDLE_A = [
    '.......krrrkk...........',
    '......kRRRrrk...........',
    '......krrkkkk...........',
    '.....kkSSssgk...........',
    '....kSSssSSggk..........',
    '....kSskkkkSSk..........',
    '....kSakffkSak....kC....',
    '....kkakffkakk...kCc....',
    '...krdkggggkdk..kCck....',
    '..krRRkBBBbkk..kCck.....',
    '..krRRkBggBsk.kCck......',
    '.kdrRkkBBBBsskCck.......',
    '.kdrkskBggBssggk........',
    '.kddkskBBBBsgGk.........',
    '.kdk.kkwwwwkkwk.........',
    '..k..kskBBksk...........',
    '.....kskBBksk...........',
    '.....ksk..ksk...........',
    '.....kak..kak...........',
    '....kWWk..kWWk..........',
    '....kwwk..kwwk..........',
    '....kkkk..kkkk..........',
  ];

  const HERO_IDLE_B = [
    '........................',
    '.......krrrkk...........',
    '......kRRRrrk...........',
    '.....krrkkkkk...........',
    '.....kkSSssgk...........',
    '....kSSssSSggk..........',
    '....kSskkkkSSk.....kC...',
    '....kSakffkSak....kCc...',
    '...krdkkkkkkdk...kCck...',
    '..krRRkggggkk...kCck....',
    '.kdrRRkBBBbssk.kCck.....',
    '.kdrRkkBggBsskkCck......',
    '.kddkskBBBBssggk........',
    '..kdkskBggBsgGk.........',
    '..kk.kkwwwwkkwk.........',
    '.....kskBBksk...........',
    '.....kskBBksk...........',
    '.....ksk..ksk...........',
    '.....kak..kak...........',
    '....kWWk..kWWk..........',
    '....kwwk..kwwk..........',
    '....kkkk..kkkk..........',
  ];

  const HERO_ATTACK = [
    '........................',
    '........krrrkk..........',
    '.......kRRRrrk..........',
    '......kkSSssgk..........',
    '.....kSSssSSggk.........',
    '.....kSskkkkSSk.........',
    '.....kSakffkSak.........',
    '...krdkkkkkkdk..........',
    '..krRRkggggkssk.........',
    '.kdrRRkBBBBssgk.........',
    '.kdrRkkBggBssgGkkkkkkkk.',
    '..kddkkBBBBssgGCCCCCCCk.',
    '...kk.kwwwwkkggcccccccC.',
    '......kskBBksk.kkkkkkkk.',
    '.....ksk..ksk...........',
    '....ksk....ksk..........',
    '....kak....kak..........',
    '...kWWk....kWWk.........',
    '...kwwk....kwwk.........',
    '...kkkk....kkkk.........',
    '........................',
    '........................',
  ];

  const HERO_VICTORY = [
    '..............kC........',
    '..............kCk.......',
    '..............kCk.......',
    '......krrrkk..kCk.......',
    '.....kRRRrrk..kCk.......',
    '.....kkSSssgk.kCk.......',
    '....kSSssSSggkggk.......',
    '....kSskkkkSSkgGk.......',
    '....kSakffkSakwkk.......',
    '...krdkggggkdksk........',
    '..krRRkBBBBsskk.........',
    '.kdrRRkBggBssk..........',
    '.kdrRkkBBBBsk...........',
    '.kddk.kwwwwkk...........',
    '..kk..kskBBksk..........',
    '......kskBBksk..........',
    '......ksk..ksk..........',
    '......kak..kak..........',
    '.....kWWk..kWWk.........',
    '.....kwwk..kwwk.........',
    '.....kkkk..kkkk.........',
    '........................',
  ];

  // BOSS 1: DUPLICATE SLIME (26x24) — Crowned Emerald Ooze + twin mini-slimes
  const SLIME_COLORS = {
    'k': '#14101c',
    'g': '#329656',
    'G': '#65d172',
    'l': '#b4f27c',
    'd': '#1a573d',
    'w': '#f6f2e8',
    'y': '#f0b938',
    'Y': '#fff399',
    'o': '#b36b24',
    'r': '#d93848',
  };

  const SLIME_A = [
    '.........k...k...k........',
    '........kyk.kYk.kyk.......',
    '........kyYkYyYkYyk.......',
    '........kyrYyrYyrYk.......',
    '........kooooooooook......',
    '.......kkkkkGGGkkkkkk.....',
    '.....kkGGGGGlllGGGGGGkk...',
    '....kGGlllGGGGGGGGGGGGGk..',
    '...kGllGGGGGgGGGGGGGGGGgk.',
    '..kGGGlGGGGggggGGGGGGGGGgk',
    '..kGGGGgGGggggggGGgGGGGGgk',
    '.kGGGGgkkwwkggkkwwkgGGGGdk',
    '.kGGGGgkwwkkggkwwkkgGGGGdk',
    '.kGGGggkkyykggkkyykgGGGGdk',
    '.kGGggggkkkkggkkkkgggGGGdk',
    '.kGggggggGGGGGGGGggggggddk',
    '.kGggddggkGGGGGGkggddggddk',
    '.kGggddgggkkkkkkgggddgdddk',
    '..kggddddgggggggggddddddk.',
    '..kdddddddddddddddddddddk.',
    '...kkdddddddddddddddddmk..',
    '.....kkkkkkkkkkkkkkkkkk...',
  ].map(r => r.replace(/m/g, 'd'));

  const SLIME_B = [
    '..........................',
    '.........k...k...k........',
    '........kyk.kYk.kyk.......',
    '........kyYkYyYkYyk.......',
    '........kyrYyrYyrYk.......',
    '........kooooooooook......',
    '......kkkkGGGGGGGkkkk.....',
    '....kkGGlllGGGGGGGGGGkk...',
    '...kGGllGGGGGGGGGGGGGGGk..',
    '..kGGGlGGGGggggGGGGGGGGGk.',
    '.kGGGGgGGGggggggGGgGGGGGgk',
    '.kGGGggkkwwkggkkwwkgGGGGgk',
    '.kGGGggkwwkkggkwwkkgGGGGdk',
    '.kGGGggkkyykggkkyykgGGGGdk',
    'kGGgggggkkkkggkkkkgggGGGdk',
    'kGgggggggGGGGGGGGggggggddk',
    'kGggdddggkGGGGGGkggdddgddk',
    'kGggdddgggkkkkkkgggdddgddk',
    '.kggdddddgggggggggddddddk.',
    '.kddddddddddddddddddddddk.',
    '..kkddddddddddddddddddkk..',
    '....kkkkkkkkkkkkkkkkkk....',
  ];

  const MINI_SLIME = [
    '....kkkk....',
    '..kkGllGkk..',
    '.kGlGGGGGGk.',
    '.kGGkGGkGGk.',
    'kGGgGGGGgGdk',
    'kGggggggggdk',
    '.kddddddddk.',
    '..kkkkkkkk..',
  ];

  // BOSS 2: ORPHAN SPECTER (26x26) — Floating Hooded Wraith with Broken Link Chains
  const SPECTER_COLORS = {
    'k': '#14101c',
    'p': '#4b3375',
    'P': '#7d59b3',
    'd': '#281b45',
    'c': '#4ec2d6',
    'C': '#bdf8ff',
    'y': '#ffba42',
    'Y': '#fff4a3',
    's': '#8b9bb4',
    'S': '#d4e0f0',
    'a': '#49546e',
  };

  const SPECTER_A = [
    '..........kkkkkk..........',
    '........kkPPPPPPkk........',
    '.......kPPppppppPPk.......',
    '......kPppddddddppPk......',
    '.....kPppdkkkkkkdppPk.....',
    '.....kPpdkkkkkkkkdppk.....',
    '....kPppdkkYkkYkkdppPk....',
    '....kPppdkkykkykkdppPk....',
    '....kPppdkkkkkkkkdppPk....',
    '.....kPppddkkkkddppPk.....',
    '..kk..kPppddddddppPk..kk..',
    '.kSSk..kPPppppppPPk..kSSk.',
    '.kSak.kkPpppccpppPkk.kSak.',
    '..kk.kPPpppcCCcpppPPk.kk..',
    '.kSSkkPppppcCCcppppPkkSSk.',
    '.kSak.kPppppccppppPk.kSak.',
    '..kk...kPppddddppPk...kk..',
    '.......kPppddddppPk.......',
    '......kPppdPppdPppPk......',
    '......kPpd.kPpk.dpPk......',
    '.....kPpd..kPpk..dpPk.....',
    '.....kdk...kPpk...kdk.....',
    '......k....kdk.....k......',
    '............k.............',
  ];

  const SPECTER_B = [
    '..........................',
    '..........kkkkkk..........',
    '........kkPPPPPPkk........',
    '.......kPPppppppPPk.......',
    '......kPppddddddppPk......',
    '.....kPppdkkkkkkdppPk.....',
    '.....kPpdkkkkkkkkdppk.....',
    '....kPppdkkYkkYkkdppPk....',
    '....kPppdkkykkykkdppPk....',
    '....kPppdkkkkkkkkdppPk....',
    '.kk..kPppddkkkkddppPk..kk.',
    'kSSk..kPppddddddppPk..kSSk',
    'kSak..kPPppppppPPk..kSak..',
    '.kk..kkPpppccpppPkk..kk...',
    'kSSkkPPpppcCCcpppPPkkSSk..',
    'kSak.kPpppcCCcppppPk.kSak.',
    '.kk...kPpppccppppPk...kk..',
    '......kPppddddppPk........',
    '.....kPppdPppdPppPk.......',
    '.....kPpd.kPpk.dpPk.......',
    '....kPpd..kPpk..dpPk......',
    '....kdk...kPpk...kdk......',
    '.....k....kdk.....k.......',
    '...........k..............',
  ];

  // BOSS 3: CORE WEB VITALS GOLEM (28x26) — Basalt Rune Colossus with Tri-Color Metric Core
  const GOLEM_COLORS = {
    'k': '#14101c',
    's': '#5a5f78',
    'S': '#8e95b3',
    'd': '#313447',
    'm': '#3d7a47',
    'M': '#68b866',
    'g': '#38c768', // LCP green
    'y': '#f5b335', // INP amber
    'r': '#eb424d', // CLS red
    'w': '#fff4cc',
    'c': '#52c3d6',
  };

  const GOLEM_A = [
    '.........kkkkkkkkkk.........',
    '.......kkSSmMMmSSSSkk.......',
    '......kSSmmMssSSsSSSSk......',
    '......kSssssddssssSSSk......',
    '......kSskkwwwwwwkSSSk......',
    '......kSskwrygwwrkSSSk......',
    '......kSskkkkkkkkssSSk......',
    '....kkkSssssssssssssSkkk....',
    '..kkSSmMssssssssssssSSmMkk..',
    '.kSSmmMssddkkkkkkddssSSmmSk.',
    '.kSssssssdkggggggkdssssSSSk.',
    '.kSsssddsdkgyyyggkdssddSSSk.',
    '.kSssddssdkgyrrgykdsssddSSk.',
    '.kSssdsssdkgrrrrgkdssssdSSk.',
    'kkSsskkkssdkkkkkkdsskkkssSkk',
    'kSSsk..kssddddddddssk..kSSSk',
    'kSssk..kssddssssddssk..kSSSk',
    'kddsk..kssddkkkkddssk..kddsk',
    'kkkk...kssdk....kdssk...kkkk',
    '.......kssdk....kdssk.......',
    '.......kdddk....kdddk.......',
    '......kSSddk....kddSSk......',
    '......kddddk....kddddk......',
    '......kkkkkk....kkkkkk......',
  ];

  const GOLEM_B = [
    '............................',
    '.........kkkkkkkkkk.........',
    '.......kkSSmMMmSSSSkk.......',
    '......kSSmmMssSSsSSSSk......',
    '......kSssssddssssSSSk......',
    '......kSskkwwwwwwkSSSk......',
    '......kSskwgrwwyrkSSSk......',
    '....kkkSskkkkkkkkssSSkkk....',
    '..kkSSmMssssssssssssSSmMkk..',
    '.kSSmmMssddkkkkkkddssSSmmSk.',
    '.kSssssssdkggyyggkdssssSSSk.',
    '.kSsssddsdkgyyyygkdssddSSSk.',
    '.kSssddssdkgyrrgykdsssddSSk.',
    'kkSssdsssdkgrrrrgkdssssdSSkk',
    'kSSsskkkssdkkkkkkdsskkkssSSk',
    'kSssk..kssddddddddssk..kSSSk',
    'kddsk..kssddssssddssk..kddsk',
    'kkkk...kssddkkkkddssk...kkkk',
    '.......kssdk....kdssk.......',
    '.......kssdk....kdssk.......',
    '.......kdddk....kdddk.......',
    '......kSSddk....kddSSk......',
    '......kddddk....kddddk......',
    '......kkkkkk....kkkkkk......',
  ];

  // BOSS 4: CRAWL-BUDGET DRAGON (32x26) — Winged Crimson-Obsidian Drake
  const DRAGON_COLORS = {
    'k': '#14101c',
    'r': '#b82838',
    'R': '#e84a50',
    'd': '#691426',
    'w': '#3c253d', // wing membrane
    'W': '#663d61',
    'y': '#f0b63a',
    'Y': '#fff29c',
    'o': '#eb7628',
    'h': '#d6cdb8', // horns & claws
  };

  const DRAGON_A = [
    '..kk.......................kk...',
    '.kRRkk...................kkRRk..',
    '.kRWWwkk...............kkwWWRk..',
    '.kRWWWwwkk...kh..kh..kkwwWWWRk..',
    '..kRWWWWwwk..khkkhk.kwwWWWWRk...',
    '..kRRWWWWwwkkRRRRRRkwwWWWWRRk...',
    '...kRRWWWwwkRRrRRrRRkwwWWWRk....',
    '....kRRWWwwkRrYrrYrRkwwWWRk.....',
    '.....kRRWwkRRrrrrrrRRkwWRk......',
    '......kkRRkRrrddddrrRkRRkk......',
    '........kkRRrkhhhhkrRRkk........',
    '.........kRRrkkYYkkrRRk.........',
    '........kRRrrkYYYYkrrRRk........',
    '.......kRRrrrkYooYkrrrRRk.......',
    '......kRRrrddkYYYYkddrrRRk......',
    '......kRrrdddkYooYkdddrrRk......',
    '.....kRRrdddkkYYYYkkdddrrRk.....',
    '.....kRrrddk.kYooYk.kddrrRk.....',
    '....kRRrddk..kYYYYk..kddrrRk....',
    '....kRrrdk...kkddkk...kdrRRk....',
    '...khhkdk.....kddk.....kdkhhk...',
    '...kkkkk....kkdddkk.....kkkkk...',
    '...........kRRr..rRRk...........',
    '..........khhk....khhk..........',
    '..........kkkk....kkkk..........',
  ];

  const DRAGON_B = [
    '................................',
    '.............kh..kh.............',
    '.............khkkhk.............',
    '............kRRRRRRk............',
    '...........kRRrRRrRRk...........',
    '..........kRRrYrrYrRRk..........',
    '..kkkk....kRRrrrrrrRRk....kkkk..',
    '.kRRRRkk..kRrrddddrrRk..kkRRRRk.',
    'kRRWWWwwkkRRrkhhhhkrRRkkwwWWWRRk',
    'kRWWWWwwwkRRrkkYYkkrRRkwwwWWWWRk',
    'kRWWWWwwkRRrrkYYYYkrrRRkwwWWWWRk',
    '.kRRWWwwkRrrrkYooYkrrrRkwwWWRRk.',
    '..kRRWwkRRrddkYYYYkddrRRkwWRRk..',
    '...kkRwkRrrddkYooYkddrrRkwRkk...',
    '.....kkkRRddkkYYYYkkddRRkkk.....',
    '.......kRrrdkkYooYkkdrrRk.......',
    '......kRRrddk.kYYk.kddrRRk......',
    '......kRrrdk..kddk..kdrrRk......',
    '.....khhkdk...kddk...kdkhhk.....',
    '.....kkkkk...kkddkk...kkkkk.....',
    '............kRRddRRk............',
    '...........kRRr..rRRk...........',
    '..........khhk....khhk..........',
    '..........kkkk....kkkk..........',
    '................................',
  ];

  // BOSS 5: THE ALGORITHM BOSS (30x26) — Radiant Golden-Obsidian Core Seraph Monolith
  const ALGO_COLORS = {
    'k': '#14101c',
    'g': '#e8b741',
    'G': '#fff299',
    'b': '#9e6825',
    'n': '#222842',
    'N': '#3b4973',
    'c': '#4ec2d6',
    'C': '#c7fbff',
    'r': '#e34252',
    'w': '#ffffff',
  };

  const ALGO_A = [
    '..............kk..............',
    '.............kGGk.............',
    '.....kk.....kGggGk.....kk.....',
    '....kGGk...kGggggGk...kGGk....',
    '...kGggGk..kggNNggk..kGggGk...',
    '..kGgbbgGkkgNNNNNNgkkGgbbgGk..',
    '.kGgb..bgkkNNNnnNNNkkbg..bgGk.',
    '.kGb....kNNNNnnnnNNNNk....bGk.',
    '.kk....kNNNnnkkkkknNNNk....kk.',
    '......kNNnnkkCCCCkknnNNk......',
    '..kCk.kNNnkCCcwwcCCknNNk.kCk..',
    '.kCCckkNNnkCcwrrwcCknNNkkcCCk.',
    '..kCk.kNNnkCCcwwcCCknNNk.kCk..',
    '......kNNnnkkCCCCkknnNNk......',
    '.......kNNNnnkkkkknNNNk.......',
    '...kk...kNNNNnnnnNNNNk...kk...',
    '..kGGk...kggNNNNNNggk...kGGk..',
    '..kggk....kggGggGggk....kggk..',
    '...kk......kggGGggk......kk...',
    '............kGggGk............',
    '.............kggk.............',
    '......kCk....kbbk....kCk......',
    '.......k......kk......k.......',
    '..............................',
  ];

  const ALGO_B = [
    '.............kGGk.............',
    '............kGggGk............',
    '....kk.....kGggggGk.....kk....',
    '...kGGk....kggNNggk....kGGk...',
    '..kGggGk..kgNNNNNNgk..kGggGk..',
    '.kGgbbgGk.kNNNnnNNNk.kGgbbgGk.',
    '.kGb..bgkkNNNnnnnNNNkkbg..bGk.',
    '.kk....kNNNNnkkkkknNNNk....kk.',
    '......kNNNnnkCCCCknnNNNk......',
    '..kGk.kNNnkCCcwwcCCknNNk.kGk..',
    '.kGGgkkNNnkCcwrrwcCknNNkkgGGk.',
    '..kGk.kNNnkCCcwwcCCknNNk.kGk..',
    '......kNNnnkkCCCCkknnNNk......',
    '.......kNNNnnkkkkknNNNk.......',
    '........kNNNNnnnnNNNNk........',
    '..kCk....kggNNNNNNggk....kCk..',
    '..kck.....kggGggGggk.....kck..',
    '...k.......kggGGggk.......k...',
    '............kGggGk............',
    '.............kggk.............',
    '.....kGGk....kbbk....kGGk.....',
    '......kk......kk......kk......',
    '..............................',
    '..............................',
  ];

  // Crisp UI Icons (1x scale)
  const ICONS = {
    heartFull: {
      c: { k: '#14101c', r: '#d13b46', R: '#ff6e72', w: '#fff2e6', d: '#7a1c2f' },
      m: [
        '.kk...kk.',
        'kRRk.kRRk',
        'kRwRkRRR k'.replace(' ', ''),
        'kRRRRRRrk',
        'kRRRRrrdk',
        '.kRRrrdk.',
        '..krrdk..',
        '...kdk...',
        '....k....',
      ]
    },
    heartEmpty: {
      c: { k: '#14101c', a: '#2b3048', b: '#434b6b' },
      m: [
        '.kk...kk.',
        'kbbk.kbbk',
        'kbaakbaak',
        'kaaaaaaak',
        'kaaaaaaak',
        '.kaaaaak.',
        '..kaaak..',
        '...kak...',
        '....k....',
      ]
    },
    flame: {
      c: { k: '#14101c', r: '#d13b46', o: '#f07829', y: '#ffe066' },
      m: [
        '....k....',
        '...kok...',
        '..koyok..',
        '.koryrok.',
        'kroyyyork',
        'krooyyork',
        'krrroorrk',
        '.krrrrrk.',
        '..kkkkk..',
      ]
    },
    crown: {
      c: { k: '#14101c', g: '#e8b741', G: '#fff299', b: '#9e6825', r: '#d13b46', c: '#52c3d6' },
      m: [
        'k...k...k..',
        'kGk.kGk.kGk',
        'kGgkGGgkGgk',
        'kGgrGcgrGgk',
        'kgggggggggk',
        'kbbbbbbbbbk',
        'kkkkkkkkkkk',
      ]
    },
    soundOn: {
      c: { k: '#14101c', w: '#f6f2e8', g: '#e8b741' },
      m: [
        '....kk....',
        '...kwk.g..',
        '.kkwwk..g.',
        'kwwwwk.g.g',
        'kwwwwk.g.g',
        '.kkwwk..g.',
        '...kwk.g..',
        '....kk....',
      ]
    },
    soundOff: {
      c: { k: '#14101c', a: '#8b9bb4', r: '#e04850' },
      m: [
        '....kk....',
        '...kakr..r',
        '.kkaak.rr.',
        'kaaaak.rr.',
        'kaaaak.rr.',
        '.kkaakr..r',
        '...kak....',
        '....kk....',
      ]
    },
    prune: {
      c: { k: '#14101c', s: '#c0cbdc', g: '#e8b741', r: '#ff6e72' },
      m: [
        'k.......k',
        'ks.....sk',
        '.ks...sk.',
        '..ks.sk..',
        '...ksk...',
        '..kgkgk..',
        '.kgk.kgk.',
        '.kkk.kkk.',
      ]
    },
    hint: {
      c: { k: '#14101c', p: '#f3e7cb', d: '#c9ae7d', c: '#52c3d6' },
      m: [
        '.kkkkkkk.',
        'kpppppppk',
        'kpcppcppk',
        'kpppppppk',
        'kppcccppk',
        'kppdddppk',
        'kdddddpdk',
        '.kkkkkkk.',
      ]
    },
    shield: {
      c: { k: '#14101c', g: '#e8b741', G: '#fff299', b: '#8f5922', f: '#2e5c8a', F: '#52c3d6' },
      m: [
        '..kkkkkkkkkk..',
        '.kGGGGGGGGGGk.',
        'kGgFFFFFFFFgGk',
        'kGgFFGGGGFFgGk',
        'kGgFFGffGFFgGk',
        'kGgffGffGffgGk',
        'kGbffGGGGffbGk',
        '.kGbffffffbGk.',
        '.kGbffffffbGk.',
        '..kGbffffbGk..',
        '...kGbffbGk...',
        '....kGbbGk....',
        '.....kGGk.....',
        '......kk......',
      ]
    },
  };

  function drawHero(ctx, pose, x, y, scale = 2, opts = {}) {
    let m = HERO_IDLE_A;
    let key = 'hero_a';
    if (pose === 'idleB') { m = HERO_IDLE_B; key = 'hero_b'; }
    else if (pose === 'attack') { m = HERO_ATTACK; key = 'hero_atk'; }
    else if (pose === 'victory') { m = HERO_VICTORY; key = 'hero_vic'; }
    draw(ctx, key, m, HERO_COLORS, x, y, scale, opts);
  }

  function drawBoss(ctx, bossId, frame, x, y, scale = 2, opts = {}) {
    const alt = frame % 2 === 1;
    if (bossId === 'slime') {
      draw(ctx, alt ? 'slime_b' : 'slime_a', alt ? SLIME_B : SLIME_A, SLIME_COLORS, x, y, scale, opts);
      // Twin mini-slime duplicates bobbing around the boss!
      if (!opts.noExtras) {
        const bob = alt ? -2 : 1;
        draw(ctx, 'mini_slime', MINI_SLIME, SLIME_COLORS, x - 18, y + 26 + bob, Math.max(1, scale - 0.5), opts);
        draw(ctx, 'mini_slime', MINI_SLIME, SLIME_COLORS, x + 46, y + 28 - bob, Math.max(1, scale - 0.5), opts);
      }
    } else if (bossId === 'specter') {
      draw(ctx, alt ? 'spec_b' : 'spec_a', alt ? SPECTER_B : SPECTER_A, SPECTER_COLORS, x, y, scale, opts);
    } else if (bossId === 'golem') {
      draw(ctx, alt ? 'golem_b' : 'golem_a', alt ? GOLEM_B : GOLEM_A, GOLEM_COLORS, x, y, scale, opts);
    } else if (bossId === 'dragon') {
      draw(ctx, alt ? 'drag_b' : 'drag_a', alt ? DRAGON_B : DRAGON_A, DRAGON_COLORS, x, y, scale, opts);
    } else {
      draw(ctx, alt ? 'algo_b' : 'algo_a', alt ? ALGO_B : ALGO_A, ALGO_COLORS, x, y, scale, opts);
    }
  }

  function drawIcon(ctx, name, x, y, scale = 1, opts = {}) {
    const ic = ICONS[name];
    if (!ic) return;
    draw(ctx, 'ic_' + name, ic.m, ic.c, x, y, scale, opts);
  }

  return { drawHero, drawBoss, drawIcon };
})();



/* ===== scenes.js ===== */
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



/* ===== questions.js ===== */
// 5 Themed Worlds x 8 Handcrafted Practical SEO Questions = 40 Questions Total.
// Every question is technically accurate to current Google Search & GEO standards,
// with a tactical Field Hint and a memorable 1-2 sentence Field Note.

const WORLDS = [
  {
    id: 'cavern',
    num: 1,
    name: 'Page 10 Cavern',
    topic: 'Crawlability & Technical SEO',
    bossId: 'slime',
    bossName: 'DUPLICATE SLIME',
    bossTitle: 'Split-URL Ooze',
    bossHp: 5,
    accent: PAL.greenBright,
    taunt: 'Your uncanonicalized URLs feed my clones!',
    defeatLine: 'Canonicalized and consolidated into one clean URL!',
  },
  {
    id: 'woods',
    num: 2,
    name: 'Orphan Hollow',
    topic: 'On-Page & Semantic Craft',
    bossId: 'specter',
    bossName: 'ORPHAN SPECTER',
    bossTitle: 'Unlinked Page Wraith',
    bossHp: 5,
    accent: PAL.cyan,
    taunt: 'Pages with zero internal links drift forever in the fog!',
    defeatLine: 'The internal link graph shines clear through the woods!',
  },
  {
    id: 'forge',
    num: 3,
    name: 'Forge of Vitals',
    topic: 'Core Web Vitals & Architecture',
    bossId: 'golem',
    bossName: 'CORE WEB VITALS GOLEM',
    bossTitle: 'Layout-Shift Titan',
    bossHp: 5,
    accent: PAL.amber,
    taunt: 'Unsized hero images and bloated scripts fuel my tremors!',
    defeatLine: 'LCP, INP, and CLS locked firmly in the green!',
  },
  {
    id: 'spire',
    num: 4,
    name: 'Schema Spire',
    topic: 'Structured Data & GEO / AI Search',
    bossId: 'dragon',
    bossName: 'CRAWL-BUDGET DRAGON',
    bossTitle: 'Entity & Bot Wyrm',
    bossHp: 5,
    accent: PAL.redBright,
    taunt: 'Unstructured walls of fluff waste crawler and LLM budgets!',
    defeatLine: 'Clean JSON-LD entities and citable data tamed the wyrm!',
  },
  {
    id: 'citadel',
    num: 5,
    name: 'Rank #1 Citadel',
    topic: 'Backlinks, Authority & SERP Mastery',
    bossId: 'algo',
    bossName: 'THE ALGORITHM BOSS',
    bossTitle: 'Sovereign Core Update',
    bossHp: 5,
    accent: PAL.goldLight,
    taunt: 'Only authentic authority and earned links claim Position #1!',
    defeatLine: 'You claimed the Rank #1 Throne as a true SERP Grandmaster!',
  },
];

const QUESTIONS = [
  // =========================================================================
  // WORLD 1: CRAWLABILITY & TECHNICAL SEO (8 Questions)
  // =========================================================================
  {
    id: 'w1q1',
    world: 0,
    q: 'You add "Disallow: /secret" in robots.txt AND a "noindex" meta tag on /secret. Why can /secret still appear in Google?',
    options: [
      'Disallow blocks Googlebot from reading the noindex tag',
      'Robots.txt files take 90 days to update',
      'Meta noindex only works on HTTP, not HTTPS',
      'Google ignores Disallow rules on subdirectories',
    ],
    answer: 0,
    hint: 'A crawler cannot obey an HTML meta tag on a page it is forbidden to fetch.',
    note: 'Never block a URL in robots.txt if you want it deindexed via meta noindex. Allow crawling so Googlebot can read the noindex tag (or return X-Robots-Tag: noindex).',
  },
  {
    id: 'w1q2',
    world: 0,
    q: 'Your pricing page moved permanently from /plans to /pricing. Which HTTP status code best consolidates link equity?',
    options: [
      '302 Found (Temporary)',
      '301 Moved Permanently',
      '200 OK with meta refresh',
      '410 Gone with link in body',
    ],
    answer: 1,
    hint: 'Choose the permanent server-side redirect that signals canonical transfer.',
    note: 'A 301 (or 308) permanent redirect tells search engines to pass canonical signals and ranking equity from the old URL to the new destination.',
  },
  {
    id: 'w1q3',
    world: 0,
    q: 'Tracking links like /pricing?utm_source=x create duplicate URLs. What is the cleanest way to consolidate them?',
    options: [
      'Return 404 on every URL with parameters',
      'Add a self-referencing rel="canonical" to /pricing',
      'Block all query strings in your XML sitemap',
      'Put rel="nofollow" on the homepage nav',
    ],
    answer: 1,
    hint: 'Point parameter variants back to one clean preferred URL.',
    note: 'A rel="canonical" tag pointing to the clean URL (/pricing) consolidates signals from UTM and tracking parameter variants without breaking analytics.',
  },
  {
    id: 'w1q4',
    world: 0,
    q: 'Which statement about rel="canonical" is actually true in Google Search?',
    options: [
      'It is a strict directive Google must always obey',
      'It is a strong hint Google weighs against other signals',
      'It deletes duplicate pages from your server',
      'It only works across different domains',
    ],
    answer: 1,
    hint: 'Conflicting redirects, internal links, and sitemaps can override it.',
    note: 'Google treats rel="canonical" as a strong hint, not an absolute directive. Align internal links, sitemaps, and redirects with your chosen canonical URL.',
  },
  {
    id: 'w1q5',
    world: 0,
    q: 'Which URLs belong inside your primary XML sitemap (sitemap.xml)?',
    options: [
      'Every URL including 301s, 404s, and noindex pages',
      'Only 200-OK, indexable, canonical URLs you want ranked',
      'Only your homepage and privacy policy',
      'Only pages blocked by robots.txt',
    ],
    answer: 1,
    hint: 'Keep your sitemap clean — it signals which pages matter most.',
    note: 'Include only indexable, canonical 200-OK URLs in XML sitemaps. Listing redirects, 404s, or noindex URLs wastes crawl budget and sends mixed canonical signals.',
  },
  {
    id: 'w1q6',
    world: 0,
    q: 'Your SaaS marketing pages render empty HTML shells until client-side JS runs. What is the biggest SEO risk?',
    options: [
      'Google refuses to index any site using JavaScript',
      'Delayed rendering, missed links, and weaker AI-bot visibility',
      'HTTPS certificates fail on SPA routes',
      'Meta descriptions automatically turn into H1 tags',
    ],
    answer: 1,
    hint: 'Many search and AI crawlers fetch raw HTML without executing heavy JS.',
    note: 'While Google renders JS in a queued rendering step, SSR or static pre-rendering ensures instant indexing and guarantees AI bots and link previews see full content.',
  },
  {
    id: 'w1q7',
    world: 0,
    q: 'What is the real difference between returning HTTP 404 vs HTTP 410 for a permanently deleted page?',
    options: [
      '410 signals intentional permanent removal slightly faster',
      '404 deletes your whole domain from search',
      '410 redirects users to your homepage automatically',
      'Google penalizes sites that ever return 404',
    ],
    answer: 0,
    hint: 'Both drop URLs from the index, but one is explicitly permanent.',
    note: 'Both 404 and 410 drop URLs from the index over time, and normal 404s do not penalize a site. Returning 410 tells Googlebot the removal is intentional and permanent.',
  },
  {
    id: 'w1q8',
    world: 0,
    q: 'When does "crawl budget" actually become a real bottleneck for a website?',
    options: [
      'On every 20-page indie SaaS landing site',
      'On large sites with thousands of URLs or infinite param traps',
      'Whenever you publish more than one blog post per week',
      'Only if your site lacks a favicon.ico file',
    ],
    answer: 1,
    hint: 'Small sites rarely hit limits unless URL parameters multiply endlessly.',
    note: 'Small sites rarely have crawl-budget issues, unless calendar traps, search URLs, or faceted filters generate thousands of low-value URLs that distract bots.',
  },

  // =========================================================================
  // WORLD 2: ON-PAGE & SEMANTIC STRUCTURE (8 Questions)
  // =========================================================================
  {
    id: 'w2q1',
    world: 1,
    q: 'What defines an "orphan page" on your website?',
    options: [
      'A page with zero incoming internal links from your site',
      'A blog post written without an author bio',
      'A landing page missing an H2 subheading',
      'Any page older than twelve months',
    ],
    answer: 0,
    hint: 'Think about how crawlers discover pages by following links.',
    note: 'Orphan pages receive zero internal links from anywhere else on your domain. Even if listed in a sitemap, they lack internal PageRank and contextual relevance signals.',
  },
  {
    id: 'w2q2',
    world: 1,
    q: 'A user searches "best invoice software for freelancers". What search intent should your page match?',
    options: [
      'A 200-word dictionary definition of invoicing',
      'Commercial comparison with options, pricing, and clear trade-offs',
      'A login screen with zero visible copy',
      'A generic company press release',
    ],
    answer: 1,
    hint: 'Look at the modifier "best" — the searcher is evaluating tools.',
    note: 'Matching search intent is foundational: "best X" queries expect structured comparisons, criteria, and transparent trade-offs rather than a thin definition or sales pitch.',
  },
  {
    id: 'w2q3',
    world: 1,
    q: 'Which heading structure gives crawlers and screen readers the clearest semantic outline?',
    options: [
      'Use H1 for every bold phrase on the page',
      'One clear H1 for the main topic, nested H2/H3 subsections',
      'Style headings only with <div class="big-text">',
      'Skip straight from H1 to H5 for smaller fonts',
    ],
    answer: 1,
    hint: 'Use HTML tags for document hierarchy, CSS for visual font sizing.',
    note: 'A clean heading hierarchy (one primary H1, logical H2 and H3 sections) helps both search engines and readers parse topic structure quickly. Use CSS, not heading levels, for sizing.',
  },
  {
    id: 'w2q4',
    world: 1,
    q: 'How does a page\'s <meta name="description"> impact organic SEO performance?',
    options: [
      'It is Google\'s #1 direct ranking factor',
      'Not a direct ranking signal, but strong copy boosts SERP CTR',
      'Stuffing 30 keywords into it doubles impressions',
      'Google refuses to index pages without one',
    ],
    answer: 1,
    hint: 'Think of it as your free organic ad snippet below the title link.',
    note: 'Meta descriptions are not a direct ranking signal, but a concise, specific value proposition earns higher click-through rates when Google displays it in search results.',
  },
  {
    id: 'w2q5',
    world: 1,
    q: 'Two blog posts on your site target the exact same keyword and keep trading rank #9 and #14. What is this called?',
    options: [
      'Keyword cannibalization',
      'Schema hydration',
      'Link velocity decay',
      'Robots throttling',
    ],
    answer: 0,
    hint: 'Your own pages are competing against each other in the same SERP.',
    note: 'Keyword cannibalization splits internal links, backlinks, and relevance across overlapping pages. Consolidate them into one authoritative guide and 301-redirect the weaker URL.',
  },
  {
    id: 'w2q6',
    world: 1,
    q: 'Why is descriptive internal anchor text like "robots.txt generator" better than "click here"?',
    options: [
      'It passes clear topical context about the target page',
      'Search engines cannot crawl links labeled "click here"',
      'Longer anchors automatically trigger sitelinks',
      'It makes the page load faster',
    ],
    answer: 0,
    hint: 'Anchor words tell crawlers what the linked destination is about.',
    note: 'Descriptive internal anchor text gives search engines and users clear semantic clues about the target page\'s topic, strengthening relevance for that query.',
  },
  {
    id: 'w2q7',
    world: 1,
    q: 'Which best describes "thin content" that struggles after Google Helpful Content / Core updates?',
    options: [
      'Any page shorter than 2,500 words',
      'Pages offering little original value, answers, or first-hand insight',
      'Clean tool pages with an interactive calculator',
      'Concise product pricing tables',
    ],
    answer: 1,
    hint: 'Value per pixel matters far more than raw word count.',
    note: 'Word count itself is not a ranking factor. Thin content means fluff that fails to satisfy the user\'s task — a concise, working free tool can outrank a padded 3,000-word essay.',
  },
  {
    id: 'w2q8',
    world: 1,
    q: 'What makes a <title> tag far less likely to be rewritten by Google in search results?',
    options: [
      'Stuffing five keyword variations separated by pipes',
      'Concise (~50-60 chars), accurate, matching the page\'s H1',
      'Writing the entire title in ALL CAPS with symbols',
      'Leaving the title identical across every page',
    ],
    answer: 1,
    hint: 'Google rewrites bloated, misleading, or boilerplate titles.',
    note: 'Unique, concise titles (~50-60 characters) that accurately align with your H1 and avoid keyword stuffing are much more likely to appear verbatim in SERPs.',
  },

  // =========================================================================
  // WORLD 3: CORE WEB VITALS & ARCHITECTURE (8 Questions)
  // =========================================================================
  {
    id: 'w3q1',
    world: 2,
    q: 'Which Core Web Vital replaced FID in 2024 to measure full-page interaction responsiveness?',
    options: [
      'INP (Interaction to Next Paint)',
      'TTFB (Time to First Byte)',
      'DOMContentLoaded',
      'FCP (First Contentful Paint)',
    ],
    answer: 0,
    hint: 'It measures the latency from user click/tap to the next visual frame.',
    note: 'INP (Interaction to Next Paint) officially replaced FID in March 2024. Aim for <= 200ms at the 75th percentile by breaking up long JavaScript main-thread tasks.',
  },
  {
    id: 'w3q2',
    world: 2,
    q: 'Your hero banner loads lazily with loading="lazy" and hurts LCP (>3.8s). What is the immediate fix?',
    options: [
      'Remove lazy-loading on the hero and add fetchpriority="high"',
      'Convert the hero image to a 4MB uncompressed PNG',
      'Hide the hero behind a 3-second JS preloader',
      'Wrap the image in five nested <iframe> tags',
    ],
    answer: 0,
    hint: 'Above-the-fold LCP images should be discovered and prioritized immediately.',
    note: 'Never lazy-load your above-the-fold LCP image! Load it eagerly with fetchpriority="high" (and preload if needed) to bring LCP under the 2.5-second "Good" threshold.',
  },
  {
    id: 'w3q3',
    world: 2,
    q: 'Buttons jump down the screen while ads and images finish loading. Which Core Web Vital is failing?',
    options: [
      'CLS (Cumulative Layout Shift)',
      'LCP (Largest Contentful Paint)',
      'INP (Interaction to Next Paint)',
      'TBT (Total Blocking Time)',
    ],
    answer: 0,
    hint: 'Visual stability is scored below 0.1 for a "Good" rating.',
    note: 'CLS measures unexpected layout jumps (target <= 0.1). Always reserve explicit width/height or CSS aspect-ratio boxes for images, embeds, and dynamic banners.',
  },
  {
    id: 'w3q4',
    world: 2,
    q: 'An e-commerce filter lets users combine color + size + sort + price into 400,000 crawlable URLs. What is the hazard?',
    options: [
      'Faceted navigation crawl traps and index bloat',
      'Automatic DR 90 authority boost',
      'Faster Core Web Vitals scores',
      'Automatic rich product star ratings',
    ],
    answer: 0,
    hint: 'Combinatorial filter URLs create near-duplicate pages at massive scale.',
    note: 'Uncontrolled faceted navigation creates massive crawl traps and duplicate index bloat. Canonicalize, noindex, or block low-demand filter combinations while keeping high-demand hubs indexable.',
  },
  {
    id: 'w3q5',
    world: 2,
    q: 'What separates successful Programmatic SEO from thin doorway-page spam?',
    options: [
      'Swapping only a city name inside identical boilerplate paragraphs',
      'Unique structured data, real metrics, and genuinely useful insights per page',
      'Publishing 50,000 empty pages in a single hour',
      'Hiding extra keywords in white text on white backgrounds',
    ],
    answer: 1,
    hint: 'Each generated page must deliver distinct, real value to its searcher.',
    note: 'Great programmatic SEO pairs clean templates with genuinely distinct data, benchmarks, comparisons, or tools per page — never thin find-and-replace doorway pages.',
  },
  {
    id: 'w3q6',
    world: 2,
    q: 'Under Google\'s mobile-first indexing, what happens if you hide key copy or links on your mobile layout?',
    options: [
      'Google still indexes the desktop version instead',
      'Google may miss that content because it primarily indexes the mobile view',
      'Mobile users get boosted rankings automatically',
      'Desktop backlinks stop counting',
    ],
    answer: 1,
    hint: 'Googlebot Smartphone is the primary crawler for almost all sites.',
    note: 'Mobile-first indexing means Google predominantly crawls and indexes the mobile version of your pages. Keep primary copy, structured data, and internal links consistent across mobile and desktop.',
  },
  {
    id: 'w3q7',
    world: 2,
    q: 'Why is a flat, logical site architecture (important pages within ~3 clicks of home) recommended?',
    options: [
      'URLs deeper than 3 slashes return HTTP 500 errors',
      'Crawlers find key pages faster and internal equity flows more cleanly',
      'Google bans nested folder paths in URLs',
      'It removes the need for HTTPS',
    ],
    answer: 1,
    hint: 'Click depth from the homepage matters more than slash count.',
    note: 'Keeping important pages within a few clicks of the homepage via clean hub pages and breadcrumbs ensures reliable discovery and stronger internal PageRank distribution.',
  },
  {
    id: 'w3q8',
    world: 2,
    q: 'What is the "Good" benchmark for Largest Contentful Paint (LCP) in real-user CrUX field data?',
    options: [
      '2.5 seconds or faster',
      'Under 8.0 seconds',
      'Exactly 5.0 seconds',
      'LCP is measured in kilobytes, not seconds',
    ],
    answer: 0,
    hint: '2.5s green, 2.5s-4.0s needs improvement, >4.0s poor.',
    note: 'Google\'s "Good" Core Web Vitals thresholds (at the 75th percentile of real-user loads) are LCP <= 2.5s, INP <= 200ms, and CLS <= 0.1.',
  },

  // =========================================================================
  // WORLD 4: STRUCTURED DATA & GEO / AI SEARCH (8 Questions)
  // =========================================================================
  {
    id: 'w4q1',
    world: 3,
    q: 'Which structured data format does Google officially recommend for implementing Schema.org markup?',
    options: [
      'JSON-LD inside a <script type="application/ld+json"> tag',
      'HTML comments at the bottom of <footer>',
      'Inline CSS data attributes',
      'Plain text inside robots.txt',
    ],
    answer: 0,
    hint: 'It stays cleanly decoupled from your HTML DOM structure.',
    note: 'JSON-LD is Google\'s preferred structured data format because it is clean to maintain, less error-prone than inline Microdata, and easy for both search and AI parsers to read.',
  },
  {
    id: 'w4q2',
    world: 3,
    q: 'You run a SaaS web app and want search engines and LLMs to understand its category, OS, and pricing. Which schema fits best?',
    options: [
      'SoftwareApplication (with offers & applicationCategory)',
      'Recipe',
      'LocalBusiness (only for brick-and-mortar shops)',
      'JobPosting',
    ],
    answer: 0,
    hint: 'Match the Schema.org type directly to software products.',
    note: 'SoftwareApplication schema lets you declare operatingSystem, applicationCategory, offers, and aggregateRating cleanly — clarifying your product entity for search and AI engines.',
  },
  {
    id: 'w4q3',
    world: 3,
    q: 'What critical rule applies to any claims, prices, or FAQs you include inside JSON-LD structured data?',
    options: [
      'They must match visible content actually shown on the page',
      'They should contain hidden keywords users cannot see',
      'They only work if copied from a competitor\'s homepage',
      'You can invent 5-star reviews to win rich snippets',
    ],
    answer: 0,
    hint: 'Hidden or misleading schema can trigger a manual structured-data action.',
    note: 'Never put hidden or fabricated facts in JSON-LD. Google\'s guidelines require structured data to accurately represent content visible to human visitors on that exact page.',
  },
  {
    id: 'w4q4',
    world: 3,
    q: 'In GEO (Generative Engine Optimization / AI Search), what makes a page far more likely to be cited by LLMs?',
    options: [
      'Vague hype paragraphs with zero concrete numbers',
      'Original benchmarks, clear definitions, and structured factual tables',
      'Blocking all web crawlers with 403 errors',
      'Repeating your brand name 80 times in the footer',
    ],
    answer: 1,
    hint: 'AI answer engines retrieve concise, verifiable, high-signal facts.',
    note: 'AI search and RAG systems strongly favor clear, quotable facts: original datasets, transparent benchmarks, concise answer blocks, and well-structured comparison tables.',
  },
  {
    id: 'w4q5',
    world: 3,
    q: 'How does the "sameAs" property inside Organization JSON-LD strengthen entity SEO?',
    options: [
      'It connects your brand entity to verified profiles (GitHub, LinkedIn, Wiki)',
      'It duplicates your page across multiple domains',
      'It forces Google to rank you above Wikipedia',
      'It redirects social traffic straight to checkout',
    ],
    answer: 0,
    hint: 'It helps knowledge graphs confirm two profiles belong to the same entity.',
    note: 'Adding verified official URLs via Organization sameAs (plus consistent brand naming and @id references) disambiguates your entity across search Knowledge Graphs and LLMs.',
  },
  {
    id: 'w4q6',
    world: 3,
    q: 'What is the practical purpose of publishing an /llms.txt file at the root of a docs or SaaS site?',
    options: [
      'A curated Markdown index helping AI agents & LLMs discover key docs cleanly',
      'A mandatory Google Search ranking signal since 2018',
      'A replacement for SSL/TLS certificates',
      'A way to block browsers from loading CSS',
    ],
    answer: 0,
    hint: 'Think of it as a clean, AI-friendly table of contents in Markdown.',
    note: 'llms.txt is a proposed convention offering LLMs and coding agents a crisp Markdown map of your most important docs and pages — complementary to (not replacing) sitemaps and clean HTML.',
  },
  {
    id: 'w4q7',
    world: 3,
    q: 'You add BreadcrumbList JSON-LD to a nested directory page (/tools/seo/robots-txt). What benefit does it give?',
    options: [
      'Clearer site-hierarchy understanding and cleaner breadcrumb trails in SERPs',
      'Instant immunity from Google Core updates',
      'Automatic translation into 40 languages',
      'Guaranteed #1 ranking for single-word queries',
    ],
    answer: 0,
    hint: 'It tells Google exactly where a page sits inside your taxonomy.',
    note: 'BreadcrumbList schema helps Google understand your site taxonomy and display tidy, clickable category paths instead of messy raw URLs in search results.',
  },
  {
    id: 'w4q8',
    world: 3,
    q: 'Why do co-citations and brand mentions on authoritative niche directories & dev docs help AI Search visibility?',
    options: [
      'They associate your brand entity with your category across trusted sources',
      'LLMs only read websites that pay for banner ads',
      'Mentions automatically rewrite your server robots.txt',
      'AI models ignore everything outside your own homepage',
    ],
    answer: 0,
    hint: 'AI answers synthesize consensus across multiple trusted third-party pages.',
    note: 'Consistent, accurate brand mentions alongside your category terms across reputable directories, docs, and roundups reinforce entity association in both web search and AI retrieval.',
  },

  // =========================================================================
  // WORLD 5: BACKLINKS, AUTHORITY & SERP MASTERY (8 Questions)
  // =========================================================================
  {
    id: 'w5q1',
    world: 4,
    q: 'You earn a sitewide footer link giving 500 links from 1 blog vs 1 editorial link each from 25 unique sites. Which usually helps more?',
    options: [
      '25 contextual editorial links from 25 unique referring domains',
      '500 identical footer links from 1 single domain',
      'They carry identical SEO weight',
      'Footer links always pass 10x more equity than body links',
    ],
    answer: 0,
    hint: 'Diversity of independent referring domains beats repeated links from one site.',
    note: 'Unique referring domains carry far more marginal authority than hundreds of repeated sitewide links from a single domain, especially when placed editorially inside relevant content.',
  },
  {
    id: 'w5q2',
    world: 4,
    q: 'Which link rel attribute should be applied to paid placements, affiliate links, or sponsored listings?',
    options: [
      'rel="sponsored" (or rel="nofollow")',
      'rel="dofollow" (non-standard)',
      'rel="canonical"',
      'rel="preload"',
    ],
    answer: 0,
    hint: 'Google\'s link spam policy requires qualifying paid links clearly.',
    note: 'Qualify paid or affiliate links with rel="sponsored" (and user-submitted forum/comment links with rel="ugc"). Leaving paid links unqualified violates Google\'s spam policies.',
  },
  {
    id: 'w5q3',
    world: 4,
    q: 'Does a natural rel="nofollow" link from a major trusted publication or community have zero value?',
    options: [
      'No — it drives real referral traffic, brand trust, and Google treats nofollow as a hint',
      'Yes — Google penalizes sites that receive nofollow links',
      'Yes — browsers refuse to open nofollow links',
      'No — nofollow links pass twice as much PageRank as standard links',
    ],
    answer: 0,
    hint: 'Think beyond PageRank alone — plus Google updated nofollow to a hint in 2019.',
    note: 'A healthy backlink profile naturally mixes standard followed links and nofollow/UGC links. High-authority mentions bring real visitors, brand discovery, and secondary editorial links.',
  },
  {
    id: 'w5q4',
    world: 4,
    q: '95% of your external backlinks use the exact commercial anchor "best cheap crm software". Why is that risky?',
    options: [
      'Unnatural exact-match anchor concentration looks like manipulative link spam',
      'Search engines cannot read anchors longer than three words',
      'It forces your homepage to return a 302 redirect',
      'Exact-match anchors only work on PDF files',
    ],
    answer: 0,
    hint: 'Organic links naturally mix brand names, bare URLs, titles, and partial phrases.',
    note: 'Real websites link to you mostly with your brand name, URL, or natural descriptive phrases. Over-optimized exact-match commercial anchors are a classic unnatural-link pattern.',
  },
  {
    id: 'w5q5',
    world: 4,
    q: 'Which tactic builds the most durable, compounding editorial backlinks for an indie SaaS or dev tool?',
    options: [
      'Buying 1,000 automated spam comments for $10',
      'Shipping linkable assets: free interactive tools, open data, or indie games',
      'Hiding reciprocal link farms in an invisible footer',
      'Spinning identical press releases onto 500 dead blogs',
    ],
    answer: 1,
    hint: 'Ask yourself: why would a real writer or maker voluntarily link to this?',
    note: 'Linkable assets — genuine free utilities, open datasets, original studies, open-source packages, and playable indie web tools — earn authentic links that survive every algorithm update.',
  },
  {
    id: 'w5q6',
    world: 4,
    q: 'You notice a handful of random scraper domains linking to your site. What does Google actually recommend?',
    options: [
      'Ignore them — Google automatically ignores most low-quality scraper links',
      'Disavow your entire backlink profile every Friday',
      'Change your domain name immediately',
      'Email Google Search Console asking for manual removal',
    ],
    answer: 0,
    hint: 'The Disavow Tool is an advanced last resort, not routine hygiene.',
    note: 'Google\'s systems are very good at ignoring random scraper and spam links automatically. Reserve the Disavow Tool only for severe paid-link messes or an active manual action.',
  },
  {
    id: 'w5q7',
    world: 4,
    q: 'What is the smartest way to use curated SaaS & niche launch directories when launching a new product?',
    options: [
      'Submit accurately to relevant, live, moderated directories with unique copy',
      'Blast identical copy to 5,000 dead link farms overnight',
      'Create 30 fake accounts to upvote your own listing',
      'Only submit if the directory promises guaranteed #1 Google rank',
    ],
    answer: 0,
    hint: 'Relevance, real human traffic, and clean editorial profiles beat blind volume.',
    note: 'Relevant, actively curated directories (SaaS, dev, Mac, indie game hubs) help new domains get discovered, indexed quickly, and build early topical authority without spam signals.',
  },
  {
    id: 'w5q8',
    world: 4,
    q: 'What is "DR" (Domain Rating) or "DA" (Domain Authority) in SEO tools like Ahrefs or Moz?',
    options: [
      'A third-party estimate of backlink strength, NOT an official Google ranking factor',
      'Google\'s secret live score stored inside Chrome',
      'A metric measuring how fast your CSS renders',
      'The exact number of visitors your site gets per day',
    ],
    answer: 0,
    hint: 'Useful directional shorthand, never a substitute for real traffic and relevance.',
    note: 'DR and DA are third-party link-profile proxies, not official Google metrics. Use them as rough directional signals alongside real topical relevance, organic traffic, and editorial quality.',
  },
];



/* ===== card.js ===== */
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



/* ===== game.js ===== */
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


window.SerpQuest = SerpQuest;
})();
