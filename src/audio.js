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
