class SoundManager {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicInterval: number | null = null;
  private isMusicPlaying: boolean = false;
  private soundEnabled: boolean = true;
  private musicEnabled: boolean = true;
  private soundVolume: number = 0.8;
  private musicVolume: number = 0.4;
  private musicStep: number = 0;

  constructor() {
    // AudioContext will be initialized on first user interaction
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicEnabled ? this.musicVolume : 0;
      this.musicGain.connect(this.ctx.destination);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.soundEnabled ? this.soundVolume : 0;
      this.sfxGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public updateSettings(settings: { soundEnabled: boolean; musicEnabled: boolean; soundVolume: number; musicVolume: number }) {
    this.soundEnabled = settings.soundEnabled;
    this.musicEnabled = settings.musicEnabled;
    this.soundVolume = settings.soundVolume;
    this.musicVolume = settings.musicVolume;

    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(this.soundEnabled ? this.soundVolume : 0, this.ctx.currentTime, 0.05);
    }
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(this.musicEnabled ? this.musicVolume : 0, this.ctx.currentTime, 0.05);
    }

    if (!this.musicEnabled && this.isMusicPlaying) {
      this.stopMusic();
    } else if (this.musicEnabled && !this.isMusicPlaying) {
      this.startMusic();
    }
  }

  // --- Sound Effects ---

  // Slingshot pull stretch sound
  public playStretch(tension: number) {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      
      const pitch = 120 + tension * 260; // 120Hz to 380Hz
      osc.frequency.setValueAtTime(pitch, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(pitch + 30, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.12 * this.soundVolume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.09);
    } catch {
      // Audio error suppressed
    }
  }

  // Slingshot snap & launch whoosh
  public playLaunch() {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    try {
      const now = this.ctx.currentTime;
      
      // Snap pop
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.15);

      gain.gain.setValueAtTime(0.4 * this.soundVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.16);

      // Noise whoosh
      this.playWhiteNoise(0.2, 0.15, 600, 1800);

      // Bird launch chirp
      setTimeout(() => this.playBirdChirp(), 30);
    } catch {
      // Audio error suppressed
    }
  }

  // Bird Chirp
  public playBirdChirp() {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(750, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(900, now + 0.16);

      gain.gain.setValueAtTime(0.25 * this.soundVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.19);
    } catch {
      // audio error suppressed
    }
  }

  // Glass Bottle Hit (Clink)
  public playGlassHit(intensity: number = 1) {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    try {
      const now = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc1.type = 'sine';
      osc2.type = 'triangle';

      const baseFreq = 1600 + Math.random() * 400;
      osc1.frequency.setValueAtTime(baseFreq, now);
      osc2.frequency.setValueAtTime(baseFreq * 1.5, now);

      const vol = Math.min(0.35, 0.15 * intensity) * this.soundVolume;
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.sfxGain);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.13);
      osc2.stop(now + 0.13);
    } catch {
      // Audio error suppressed
    }
  }

  // Glass Bottle Shatter (Crisp glass break + high shimmer)
  public playGlassBreak() {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    try {
      const now = this.ctx.currentTime;
      
      // High glass chimes
      [2200, 2800, 3400, 4200].forEach((freq, idx) => {
        if (!this.ctx || !this.sfxGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq + (Math.random() * 200 - 100), now + idx * 0.02);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.7, now + idx * 0.02 + 0.2);

        gain.gain.setValueAtTime(0.2 * this.soundVolume, now + idx * 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.02 + 0.25);

        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now + idx * 0.02);
        osc.stop(now + idx * 0.02 + 0.26);
      });

      // Crunch noise
      this.playWhiteNoise(0.25, 0.28 * this.soundVolume, 1500, 4500);
    } catch {
      // Audio error suppressed
    }
  }

  // Wood Block Hit / Break
  public playWoodHit(broken: boolean = false) {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(broken ? 220 : 180, now);
      osc.frequency.exponentialRampToValueAtTime(broken ? 90 : 80, now + (broken ? 0.2 : 0.1));

      gain.gain.setValueAtTime((broken ? 0.4 : 0.25) * this.soundVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (broken ? 0.22 : 0.12));

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + (broken ? 0.23 : 0.13));

      if (broken) {
        this.playWhiteNoise(0.18, 0.2 * this.soundVolume, 300, 1000);
      }
    } catch {
      // Audio error suppressed
    }
  }

  // Stone Impact
  public playStoneHit() {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(45, now + 0.12);

      gain.gain.setValueAtTime(0.3 * this.soundVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.15);
    } catch {
      // Audio error suppressed
    }
  }

  // TNT Explosion
  public playExplosion() {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    try {
      const now = this.ctx.currentTime;
      
      // Sub boom
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(30, now + 0.5);

      gain.gain.setValueAtTime(0.6 * this.soundVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.56);

      // Explosive noise
      this.playWhiteNoise(0.6, 0.45 * this.soundVolume, 200, 2500);
    } catch {
      // Audio error suppressed
    }
  }

  // Special Abilities
  public playAbilitySound(type: 'dash' | 'trio' | 'kaboom') {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    try {
      const now = this.ctx.currentTime;

      if (type === 'dash') {
        // Supersonic rocket dash
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(1400, now + 0.25);

        gain.gain.setValueAtTime(0.35 * this.soundVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.31);
        this.playWhiteNoise(0.3, 0.25 * this.soundVolume, 800, 3000);
      } else if (type === 'trio') {
        // Triple chirp split
        [800, 1100, 1400].forEach((freq, idx) => {
          if (!this.ctx || !this.sfxGain) return;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.06);
          osc.frequency.exponentialRampToValueAtTime(freq * 1.3, now + idx * 0.06 + 0.08);

          gain.gain.setValueAtTime(0.25 * this.soundVolume, now + idx * 0.06);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.1);

          osc.connect(gain);
          gain.connect(this.sfxGain);
          osc.start(now + idx * 0.06);
          osc.stop(now + idx * 0.06 + 0.11);
        });
      } else if (type === 'kaboom') {
        this.playExplosion();
      }
    } catch {
      // Audio error suppressed
    }
  }

  // Star Sound (1, 2, 3 stars)
  public playStarSound(starIndex: number) {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    try {
      const now = this.ctx.currentTime;
      const pitches = [523.25, 659.25, 783.99]; // C5, E5, G5
      const pitch = pitches[starIndex % 3] || 1046.5;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(pitch * 1.5, now + 0.25);

      gain.gain.setValueAtTime(0.4 * this.soundVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.46);
    } catch {
      // Audio error suppressed
    }
  }

  // Victory Fanfare
  public playVictory() {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    try {
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        if (!this.ctx || !this.sfxGain) return;
        const now = this.ctx.currentTime + idx * 0.12;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);

        const duration = idx === notes.length - 1 ? 0.6 : 0.15;
        gain.gain.setValueAtTime(0.3 * this.soundVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + duration + 0.05);
      });
    } catch {
      // Audio error suppressed
    }
  }

  // Level Fail Sound
  public playDefeat() {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    try {
      const notes = [440, 415.3, 392, 349.23]; // A4, Ab4, G4, F4
      notes.forEach((freq, idx) => {
        if (!this.ctx || !this.sfxGain) return;
        const now = this.ctx.currentTime + idx * 0.22;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.linearRampToValueAtTime(freq * 0.95, now + 0.2);

        gain.gain.setValueAtTime(0.22 * this.soundVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.26);
      });
    } catch {
      // Audio error suppressed
    }
  }

  // Viral Horror Reel Jumpscare Scream (Sub-bass slam + distorted vocal-formant shriek + harsh dissonant screech)
  public playGhostJumpscare() {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    try {
      const now = this.ctx.currentTime;

      // Soft-clipping WaveShaper for raw horror-video scream distortion
      const shaper = this.ctx.createWaveShaper();
      const curveSamples = 256;
      const curve = new Float32Array(curveSamples);
      for (let i = 0; i < curveSamples; i++) {
        const x = (i * 2) / curveSamples - 1;
        curve[i] = ((3 + 18) * x * 20 * (Math.PI / 180)) / (Math.PI + 18 * Math.abs(x));
      }
      shaper.curve = curve;
      shaper.oversample = '2x';

      const masterJumpscareGain = this.ctx.createGain();
      masterJumpscareGain.gain.setValueAtTime(1.0 * this.soundVolume, now);
      shaper.connect(masterJumpscareGain);
      masterJumpscareGain.connect(this.sfxGain);

      // 1. Massive chest slam + shock thud at 0ms
      const slamOsc = this.ctx.createOscillator();
      const slamGain = this.ctx.createGain();
      slamOsc.type = 'sine';
      slamOsc.frequency.setValueAtTime(145, now);
      slamOsc.frequency.exponentialRampToValueAtTime(22, now + 0.42);
      slamGain.gain.setValueAtTime(1.1 * this.soundVolume, now);
      slamGain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
      slamOsc.connect(slamGain);
      slamGain.connect(this.sfxGain);
      slamOsc.start(now);
      slamOsc.stop(now + 0.48);

      // 2. Dual vocal-formant filtered scream noise (1050Hz + 2600Hz)
      const noiseDuration = 1.18;
      const bufferSize = Math.floor(this.ctx.sampleRate * noiseDuration);
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      [1050, 2550].forEach((centerFreq, idx) => {
        if (!this.ctx) return;
        const src = this.ctx.createBufferSource();
        src.buffer = noiseBuffer;

        const formant = this.ctx.createBiquadFilter();
        formant.type = 'bandpass';
        formant.frequency.setValueAtTime(centerFreq, now);
        formant.frequency.exponentialRampToValueAtTime(centerFreq * 1.45, now + 0.14);
        formant.frequency.exponentialRampToValueAtTime(centerFreq * 0.85, now + noiseDuration);
        formant.Q.setValueAtTime(idx === 0 ? 3.2 : 4.0, now);

        const nGain = this.ctx.createGain();
        nGain.gain.setValueAtTime(0.001, now);
        nGain.gain.linearRampToValueAtTime(idx === 0 ? 0.85 : 0.65, now + 0.015);
        nGain.gain.setValueAtTime(idx === 0 ? 0.72 : 0.55, now + 0.45);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + noiseDuration);

        src.connect(formant);
        formant.connect(nGain);
        nGain.connect(shaper);
        src.start(now);
        src.stop(now + noiseDuration);
      });

      // 3. Piercing dissonant horror shriek voices with frantic dual-rate FM growl
      const screamVoices = [
        { start: 460, peak: 1420, end: 880, type: 'sawtooth' as OscillatorType, vol: 0.34 },
        { start: 492, peak: 1515, end: 940, type: 'sawtooth' as OscillatorType, vol: 0.32 },
        { start: 710, peak: 2040, end: 1180, type: 'square' as OscillatorType, vol: 0.18 }
      ];

      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.type = 'sawtooth';
      lfo.frequency.setValueAtTime(42, now);
      lfoGain.gain.setValueAtTime(95, now);
      lfo.connect(lfoGain);

      screamVoices.forEach((voice) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = voice.type;
        osc.frequency.setValueAtTime(voice.start, now);
        osc.frequency.exponentialRampToValueAtTime(voice.peak, now + 0.09);
        osc.frequency.exponentialRampToValueAtTime(voice.end, now + 1.12);

        lfoGain.connect(osc.frequency);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(voice.vol, now + 0.015);
        gain.gain.setValueAtTime(voice.vol * 0.85, now + 0.48);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.18);

        osc.connect(gain);
        gain.connect(shaper);

        osc.start(now);
        osc.stop(now + 1.2);
      });

      lfo.start(now);
      lfo.stop(now + 1.2);
    } catch {
      // Audio error suppressed
    }
  }

  // UI Button Click
  public playButtonClick() {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(900, now + 0.05);

      gain.gain.setValueAtTime(0.2 * this.soundVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch {
      // Audio error suppressed
    }
  }

  // Helper for White Noise burst (used for explosions, shattering, whoosh)
  private playWhiteNoise(duration: number, volume: number, lowFreq: number, highFreq: number) {
    if (!this.ctx || !this.sfxGain) return;

    try {
      const bufferSize = this.ctx.sampleRate * duration;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime((lowFreq + highFreq) / 2, this.ctx.currentTime);
      filter.Q.setValueAtTime(1.2, this.ctx.currentTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(volume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);

      whiteNoise.start();
      whiteNoise.stop(this.ctx.currentTime + duration);
    } catch {
      // Audio error suppressed
    }
  }

  // Background Music Generator (Procedural playful cartoon groove)
  public startMusic() {
    if (!this.musicEnabled || this.isMusicPlaying) return;
    this.initContext();
    this.isMusicPlaying = true;

    // Melody notes (Pentatonic playful loop in C Major: C4, D4, E4, G4, A4, C5)
    const bassline = [130.81, 130.81, 164.81, 196.00, 174.61, 174.61, 196.00, 220.00]; // C3, E3, G3, F3, A3
    const leadNotes = [
      523.25, 0, 659.25, 783.99, 880.00, 783.99, 659.25, 0,
      587.33, 659.25, 523.25, 0, 392.00, 523.25, 587.33, 0
    ];

    const stepDuration = 220; // ms per 16th beat

    this.musicInterval = window.setInterval(() => {
      if (!this.musicEnabled || !this.ctx || !this.musicGain) return;

      try {
        const now = this.ctx.currentTime;
        const currentStep = this.musicStep % 16;
        const bassStep = Math.floor(currentStep / 2) % bassline.length;

        // Play Bass note on downbeats
        if (currentStep % 2 === 0) {
          const bassFreq = bassline[bassStep];
          const bassOsc = this.ctx.createOscillator();
          const bassGain = this.ctx.createGain();
          bassOsc.type = 'sine';
          bassOsc.frequency.setValueAtTime(bassFreq, now);

          bassGain.gain.setValueAtTime(0.2 * this.musicVolume, now);
          bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

          bassOsc.connect(bassGain);
          bassGain.connect(this.musicGain);
          bassOsc.start(now);
          bassOsc.stop(now + 0.21);
        }

        // Play Lead note
        const leadFreq = leadNotes[currentStep];
        if (leadFreq > 0) {
          const leadOsc = this.ctx.createOscillator();
          const leadGain = this.ctx.createGain();
          leadOsc.type = 'triangle';
          leadOsc.frequency.setValueAtTime(leadFreq, now);

          leadGain.gain.setValueAtTime(0.12 * this.musicVolume, now);
          leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

          leadOsc.connect(leadGain);
          leadGain.connect(this.musicGain);
          leadOsc.start(now);
          leadOsc.stop(now + 0.19);
        }

        // Cute soft percussion 'tick' on off-beats
        if (currentStep % 4 === 2) {
          const tickOsc = this.ctx.createOscillator();
          const tickGain = this.ctx.createGain();
          tickOsc.type = 'sine';
          tickOsc.frequency.setValueAtTime(1200, now);
          tickGain.gain.setValueAtTime(0.04 * this.musicVolume, now);
          tickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
          tickOsc.connect(tickGain);
          tickGain.connect(this.musicGain);
          tickOsc.start(now);
          tickOsc.stop(now + 0.05);
        }

        this.musicStep++;
      } catch {
        // Audio error suppressed
      }
    }, stepDuration);
  }

  public stopMusic() {
    this.isMusicPlaying = false;
    if (this.musicInterval !== null) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }
}

export const soundManager = new SoundManager();
