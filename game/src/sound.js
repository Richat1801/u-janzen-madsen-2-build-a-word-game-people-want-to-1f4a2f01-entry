// The forge's sounds: short synthesized tones from the Web Audio API, no files.
// Every sound is guarded, so a browser without audio still plays in silence.
let audio = null;
let muted = false;

/** The shared audio context, made on the first sound (a user gesture's doing). */
function context() {
  if (audio === null) {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audio = AudioContext ? new AudioContext() : null;
    } catch {
      audio = null;
    }
  }
  if (audio !== null && audio.state === 'suspended') audio.resume().catch(() => {});
  return audio;
}

/** One tone: `frequency` Hz, `seconds` long, `kind` of wave, at `volume`. */
function tone(frequency, seconds, kind, volume, delay = 0) {
  if (muted) return;
  const ctx = context();
  if (ctx === null) return;
  try {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = kind;
    oscillator.frequency.value = frequency;
    const start = ctx.currentTime + delay;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + seconds + 0.05);
  } catch {
    // Silence is always acceptable.
  }
}

/** A tile laid in the forge: a bright metal tap. */
export function soundPlace() {
  tone(660, 0.09, 'triangle', 0.12);
}

/** A tile lifted back: a softer tap, a step lower. */
export function soundRemove() {
  tone(440, 0.08, 'triangle', 0.09);
}

/** A word forged: a rising arpeggio, anvil-bright. */
export function soundForge() {
  tone(523.25, 0.14, 'triangle', 0.14);
  tone(659.25, 0.14, 'triangle', 0.14, 0.09);
  tone(783.99, 0.16, 'triangle', 0.14, 0.18);
  tone(1046.5, 0.28, 'triangle', 0.15, 0.27);
}

/** A wrong word: a low, dull thud. */
export function soundWrong() {
  tone(140, 0.22, 'sawtooth', 0.08);
  tone(110, 0.25, 'sawtooth', 0.07, 0.05);
}

/** A hint spent: a quick chime. */
export function soundHint() {
  tone(880, 0.1, 'sine', 0.1);
  tone(1174.66, 0.14, 'sine', 0.1, 0.08);
}

/** The fuse running low: one short tick. */
export function soundTick() {
  tone(980, 0.05, 'square', 0.04);
}

/** The game's end: a slow, warm closing chord. */
export function soundOver() {
  tone(392, 0.25, 'triangle', 0.12);
  tone(523.25, 0.25, 'triangle', 0.12, 0.16);
  tone(659.25, 0.4, 'triangle', 0.12, 0.32);
}

/** Toggle sound on or off; returns the new muted state. */
export function toggleMuted() {
  muted = !muted;
  return muted;
}

/** Whether sound is muted right now. */
export function isMuted() {
  return muted;
}
