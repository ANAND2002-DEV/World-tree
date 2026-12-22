class AmbientPiano {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.volume = 0.45;
    this.timer = null;
    this.chordIndex = 0;

    // Dreamy romantic progression (Cmaj9 -> Am9 -> Fmaj9 -> G6)
    this.chords = [
      [261.63, 329.63, 392.00, 493.88, 587.33],
      [220.00, 261.63, 329.63, 392.00, 493.88],
      [174.61, 220.00, 261.63, 329.63, 392.00],
      [196.00, 246.94, 293.66, 329.63, 392.00]
    ];
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.volume;
    this.masterGain.connect(this.ctx.destination);
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  playNote(freq, startTime, duration, gainLevel = 0.14) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, startTime);

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1400, startTime);
    filter.frequency.exponentialRampToValueAtTime(480, startTime + duration);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(gainLevel, startTime + 0.06);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(startTime);
    osc2.start(startTime);
    osc.stop(startTime + duration + 0.05);
    osc2.stop(startTime + duration + 0.05);
  }

  scheduleChord() {
    if (!this.isPlaying || !this.ctx) return;
    const now = this.ctx.currentTime;
    const chord = this.chords[this.chordIndex % this.chords.length];
    this.chordIndex++;

    // Gentle arpeggiated piano notes
    chord.forEach((freq, i) => {
      this.playNote(freq, now + i * 0.48, 3.8, 0.09);
    });
    // Soft high melody sparkle
    const melody = chord[chord.length - 1] * 2;
    this.playNote(melody, now + 2.1, 2.8, 0.045);

    this.timer = setTimeout(() => this.scheduleChord(), 4200);
  }

  toggle() {
    this.init();
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    if (this.isPlaying) {
      this.isPlaying = false;
      clearTimeout(this.timer);
      return false;
    } else {
      this.isPlaying = true;
      this.scheduleChord();
      return true;
    }
  }
}

window.ambientPiano = new AmbientPiano();
