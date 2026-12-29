/** Events on `window`: a letter was typed, sound has just become possible, and the opening screen is leaving. */
export const typedKey = "typed-key";
export const soundReady = "sound-ready";
export const introDone = "intro-done";

/** Pentatonic, so any order of notes sounds pleasant. */
const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];

/** Volume that jumps up and fades out, connected to the speakers. */
function fade(context: AudioContext, volume: number, seconds: number, attack: number, start: number) {
  const gain = context.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  gain.connect(context.destination);
  return gain;
}

function tone(context: AudioContext, type: OscillatorType, from: number, to: number, seconds: number, volume: number, delay = 0) {
  const start = context.currentTime + delay;
  const oscillator = context.createOscillator();
  oscillator.type = type;
  oscillator.frequency.value = from;
  if (to !== from) {
    oscillator.frequency.setValueAtTime(from, start);
    oscillator.frequency.exponentialRampToValueAtTime(to, start + seconds);
  }
  oscillator.connect(fade(context, volume, seconds, 0.008, start));
  oscillator.start(start);
  oscillator.stop(start + seconds);
}

export const tick = (context: AudioContext) => tone(context, "triangle", 660, 660, 0.07, 0.05);

export function note(context: AudioContext, step: number, volume = 0.07, delay = 0) {
  const frequency = scale[step % scale.length];
  tone(context, "triangle", frequency, frequency, 0.28, volume, delay);
}

/** A button being pressed. */
export const pop = (context: AudioContext) => tone(context, "sine", 880, 420, 0.1, 0.16);

/** Something landing. */
export const thud = (context: AudioContext) => tone(context, "sine", 210, 75, 0.2, 0.16);

/** Filtered noise that sweeps from one pitch to another. */
function hiss(context: AudioContext, from: number, to: number, seconds: number, volume: number, attack: number) {
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * seconds), context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  const start = context.currentTime;
  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.Q.value = 1.2;
  filter.frequency.setValueAtTime(from, start);
  filter.frequency.exponentialRampToValueAtTime(to, start + seconds);
  source.connect(filter).connect(fade(context, volume, seconds, attack, start));
  source.start(start);
}

/** Air passing by. */
export const whoosh = (context: AudioContext) => hiss(context, 350, 1500, 0.45, 0.06, 0.16);

/** A keyboard key: a sharp click with a short, dull knock. No two sound quite the same, and the space bar is deeper. */
export function keyPress(context: AudioContext, space: boolean) {
  const pitch = (space ? 0.6 : 1) * (0.88 + Math.random() * 0.24);
  hiss(context, 3400 * pitch, 1900 * pitch, 0.04, 0.3, 0.002);
  tone(context, "sine", 260 * pitch, 130 * pitch, 0.05, 0.09);
}
