// Procedural Web Audio Gothic-Midnight Soundtrack & Per-Scene SFX Engine
// Title: Phantom: The Stolen Midnight

export class GothicSoundtrackEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicBus = null;
    this.sfxBus = null;
    this.musicVolume = 0.36;
    this.isPlayingMusic = false;
    this.musicTimer = null;
    this.stepIndex = 0;
    this.currentSceneIndex = 0;
    this.padNodes = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.musicVolume;
      this.masterGain.connect(this.ctx.destination);

      // Gentle low-pass warm bus for score
      this.musicBus = this.ctx.createGain();
      this.musicBus.gain.value = 0.72;
      this.musicBus.connect(this.masterGain);

      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = 1.15;
      this.sfxBus.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setVolume(val) {
    this.musicVolume = Math.max(0, Math.min(1, Number(val) || 0));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.musicVolume, this.ctx.currentTime, 0.05);
    }
  }

  setScene(sceneIdx) {
    this.currentSceneIndex = sceneIdx;
  }

  _startAmbientPad() {
    if (!this.ctx || this.padNodes) return;
    const now = this.ctx.currentTime;
    const padGain = this.ctx.createGain();
    padGain.gain.setValueAtTime(0.001, now);
    padGain.gain.linearRampToValueAtTime(0.09, now + 1.5);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 460;

    const oscA = this.ctx.createOscillator();
    const oscB = this.ctx.createOscillator();
    oscA.type = 'triangle';
    oscB.type = 'sine';
    oscA.frequency.value = 73.42; // D2
    oscB.frequency.value = 110.0; // A2

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(padGain);
    padGain.connect(this.musicBus);
    oscA.start(now);
    oscB.start(now);

    this.padNodes = { oscA, oscB, filter, padGain };
  }

  _stopAmbientPad() {
    if (!this.padNodes || !this.ctx) return;
    const now = this.ctx.currentTime;
    const { oscA, oscB, padGain } = this.padNodes;
    try {
      padGain.gain.setTargetAtTime(0.0001, now, 0.15);
      oscA.stop(now + 0.5);
      oscB.stop(now + 0.5);
    } catch {
      // Ignore already stopped oscillators
    }
    this.padNodes = null;
  }

  startScore() {
    const ctx = this.ensureContext();
    if (!ctx || this.isPlayingMusic) return;
    this.isPlayingMusic = true;
    this._startAmbientPad();

    // Per-stage gothic-midnight motifs (frequencies in Hz)
    const motifs = [
      // Stage 1: The Stolen Bell — haunting D minor celesta
      [293.66, 349.23, 440.0, 415.30, 349.23, 329.63, 293.66, 220.0],
      // Stage 2: The Briar Ambush — mischievous dark scherzo (D harmonic minor)
      [293.66, 329.63, 349.23, 554.37, 440.0, 349.23, 329.63, 277.18],
      // Stage 3: Twin Mirrors of the Queen — crystalline upper register arpeggio
      [587.33, 698.46, 880.0, 659.25, 587.33, 523.25, 659.25, 440.0],
      // Stage 4: Shadow King's Hourglass — heavy gothic bass & tritone tension
      [146.83, 207.65, 220.0, 174.61, 146.83, 138.59, 146.83, 220.0],
      // Stage 5: Shattering Midnight — urgent heroic pulse
      [293.66, 440.0, 523.25, 587.33, 440.0, 587.33, 659.25, 880.0],
      // Stage 6: Dawn Over the Town — radiant D major sunrise
      [293.66, 369.99, 440.0, 587.33, 739.99, 587.33, 493.88, 440.0]
    ];

    this.musicTimer = setInterval(() => {
      if (!this.isPlayingMusic || !this.ctx || this.musicVolume <= 0.01) return;
      const now = this.ctx.currentTime;
      const idx = Math.max(0, Math.min(motifs.length - 1, this.currentSceneIndex));
      const scale = motifs[idx];
      const freq = scale[this.stepIndex % scale.length];

      // Shift ambient pad root between gothic D minor and warm D major dawn
      if (this.padNodes) {
        const isDawn = idx === 5;
        const isClimax = idx === 3 || idx === 4;
        this.padNodes.oscA.frequency.setTargetAtTime(isDawn ? 146.83 : 73.42, now, 0.6);
        this.padNodes.oscB.frequency.setTargetAtTime(isDawn ? 220.0 : (isClimax ? 103.83 : 110.0), now, 0.6);
        this.padNodes.filter.frequency.setTargetAtTime(isDawn ? 900 : (isClimax ? 620 : 420), now, 0.5);
      }

      // Main celesta / music-box note
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = idx === 3 ? 'sawtooth' : (idx === 5 ? 'triangle' : 'sine');
      overtone.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      overtone.frequency.setValueAtTime(freq * 2.0, now);

      const peak = idx === 3 ? 0.11 : (idx === 5 ? 0.16 : 0.14);
      gain.gain.setValueAtTime(0.0008, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);

      const overtoneGain = this.ctx.createGain();
      overtoneGain.gain.value = idx === 2 || idx === 5 ? 0.35 : 0.15;

      const noteFilter = this.ctx.createBiquadFilter();
      noteFilter.type = 'lowpass';
      noteFilter.frequency.value = idx === 3 ? 950 : 2400;

      osc.connect(noteFilter);
      overtone.connect(overtoneGain);
      overtoneGain.connect(noteFilter);
      noteFilter.connect(gain);
      gain.connect(this.musicBus);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 0.46);
      overtone.stop(now + 0.46);

      // Subtle gothic clockwork tick on stages 1-5 (stops when dawn arrives!)
      if (idx < 5 && this.stepIndex % 2 === 0) {
        this._playClockTick(now, this.stepIndex % 4 === 0);
      }

      this.stepIndex++;
    }, 440);
  }

  stopScore() {
    this.isPlayingMusic = false;
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    this._stopAmbientPad();
  }

  _playClockTick(now, accent) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(accent ? 1680 : 1320, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.025);
    gain.gain.setValueAtTime(accent ? 0.055 : 0.032, now);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.03);
    osc.connect(gain);
    gain.connect(this.musicBus);
    osc.start(now);
    osc.stop(now + 0.035);
  }

  _createNoiseBuffer(durationSec) {
    const sampleRate = this.ctx.sampleRate;
    const length = Math.max(1, Math.floor(sampleRate * durationSec));
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  // Stage transition spectral cloak whoosh
  playWhoosh() {
    const ctx = this.ensureContext();
    if (!ctx || this.musicVolume <= 0.01) return;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this._createNoiseBuffer(0.45);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 2.4;
    filter.frequency.setValueAtTime(320, now);
    filter.frequency.exponentialRampToValueAtTime(1180, now + 0.16);
    filter.frequency.exponentialRampToValueAtTime(220, now + 0.44);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxBus);
    src.start(now);
    src.stop(now + 0.46);
  }

  // Stage 1: Deep Gothic Clock Tower Bell Chime
  playClockChime(strikes = 1) {
    const ctx = this.ensureContext();
    if (!ctx || this.musicVolume <= 0.01) return;
    const baseNow = ctx.currentTime;
    const partials = [
      { ratio: 1.0, amp: 0.28, decay: 2.2 },
      { ratio: 2.0, amp: 0.16, decay: 1.6 },
      { ratio: 2.4, amp: 0.12, decay: 1.3 },
      { ratio: 3.0, amp: 0.08, decay: 0.9 },
      { ratio: 4.2, amp: 0.05, decay: 0.6 }
    ];

    for (let s = 0; s < strikes; s++) {
      const start = baseNow + s * 0.95;
      partials.forEach((p) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(196.0 * p.ratio, start); // G3 metallic bell
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(p.amp, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + p.decay);
        osc.connect(gain);
        gain.connect(this.sfxBus);
        osc.start(start);
        osc.stop(start + p.decay + 0.05);
      });
    }
  }

  // Stage 2: Briar Vine Whip Snap
  playBriarSnap() {
    const ctx = this.ensureContext();
    if (!ctx || this.musicVolume <= 0.01) return;
    const now = ctx.currentTime;

    // Sweeping vine whip
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.22);
    oscGain.gain.setValueAtTime(0.001, now);
    oscGain.gain.linearRampToValueAtTime(0.18, now + 0.04);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(oscGain);
    oscGain.connect(this.sfxBus);
    osc.start(now);
    osc.stop(now + 0.26);

    // Sharp thorny snap crack
    const crack = ctx.createBufferSource();
    crack.buffer = this._createNoiseBuffer(0.16);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1800;
    const cGain = ctx.createGain();
    cGain.gain.setValueAtTime(0.001, now + 0.11);
    cGain.gain.linearRampToValueAtTime(0.32, now + 0.13);
    cGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    crack.connect(hp);
    hp.connect(cGain);
    cGain.connect(this.sfxBus);
    crack.start(now + 0.11);
    crack.stop(now + 0.27);
  }

  // Stage 3: Enchanted Twin Mirror Shimmer
  playMirrorShimmer() {
    const ctx = this.ensureContext();
    if (!ctx || this.musicVolume <= 0.01) return;
    const now = ctx.currentTime;
    const notes = [880, 1174.66, 1318.51, 1760, 2093, 2637];
    notes.forEach((freq, i) => {
      const start = now + i * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.015, start + 0.55);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.65);
      osc.connect(gain);
      gain.connect(this.sfxBus);
      osc.start(start);
      osc.stop(start + 0.68);
    });
  }

  // Stage 4: Shadow King Ominous Gong / Time-Freeze Resonance
  playShadowGong() {
    const ctx = this.ensureContext();
    if (!ctx || this.musicVolume <= 0.01) return;
    const now = ctx.currentTime;
    [82.41, 123.47, 155.56, 233.08].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.94, now + 1.4);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(750, now);
      filter.frequency.exponentialRampToValueAtTime(160, now + 1.4);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(i === 0 ? 0.28 : 0.11, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.55);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxBus);
      osc.start(now);
      osc.stop(now + 1.6);
    });
  }

  // Stage 5: Dramatic Hourglass Shatter & Sparkling Sand Burst
  playHourglassShatter() {
    const ctx = this.ensureContext();
    if (!ctx || this.musicVolume <= 0.01) return;
    const now = ctx.currentTime;

    // Deep impact thud
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'triangle';
    sub.frequency.setValueAtTime(135, now);
    sub.frequency.exponentialRampToValueAtTime(32, now + 0.42);
    subGain.gain.setValueAtTime(0.45, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    sub.connect(subGain);
    subGain.connect(this.sfxBus);
    sub.start(now);
    sub.stop(now + 0.46);

    // Glass shatter noise burst
    const glass = ctx.createBufferSource();
    glass.buffer = this._createNoiseBuffer(0.65);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(3400, now);
    bp.Q.value = 1.2;
    const gGain = ctx.createGain();
    gGain.gain.setValueAtTime(0.38, now);
    gGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    glass.connect(bp);
    bp.connect(gGain);
    gGain.connect(this.sfxBus);
    glass.start(now);
    glass.stop(now + 0.65);

    // Cascading crystalline glass shards & bursting time-sands
    const shardFreqs = [2217, 1760, 2637, 1975, 3135, 1480, 2793, 2349];
    shardFreqs.forEach((freq, i) => {
      const t = now + 0.04 + i * 0.048;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.10, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.38);
      osc.connect(gain);
      gain.connect(this.sfxBus);
      osc.start(t);
      osc.stop(t + 0.4);
    });
  }

  // Stage 6: Joyful Dawn Town Bells
  playDawnBells() {
    const ctx = this.ensureContext();
    if (!ctx || this.musicVolume <= 0.01) return;
    const now = ctx.currentTime;
    const chord = [293.66, 369.99, 440.0, 587.33]; // D major radiant peal
    chord.forEach((freq, i) => {
      const start = now + i * 0.16;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      harmonic.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      harmonic.frequency.setValueAtTime(freq * 2, start);

      const hGain = ctx.createGain();
      hGain.gain.value = 0.22;

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.18, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 1.8);

      osc.connect(gain);
      harmonic.connect(hGain);
      hGain.connect(gain);
      gain.connect(this.sfxBus);

      osc.start(start);
      harmonic.start(start);
      osc.stop(start + 1.85);
      harmonic.stop(start + 1.85);
    });
  }

  // Trigger scene-appropriate entrance SFX
  playSceneCue(sceneIdx) {
    switch (sceneIdx) {
      case 0:
        this.playClockChime(1);
        break;
      case 1:
        this.playBriarSnap();
        break;
      case 2:
        this.playMirrorShimmer();
        break;
      case 3:
        this.playShadowGong();
        break;
      case 4:
        this.playHourglassShatter();
        break;
      case 5:
        this.playDawnBells();
        break;
      default:
        this.playWhoosh();
    }
  }

  // Subtle crisp feedback when toggling Ink <-> Full Color panels
  playPanelToggle(isColor) {
    const ctx = this.ensureContext();
    if (!ctx || this.musicVolume <= 0.01) return;
    const now = ctx.currentTime;
    const freqs = isColor ? [523.25, 783.99] : [659.25, 440.0];
    freqs.forEach((f, i) => {
      const t = now + i * 0.06;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.12, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(this.sfxBus);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }
}
