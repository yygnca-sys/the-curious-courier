// Tiny WebAudio synth: chimes, thuds and a win arpeggio. No audio files.
let ctx = null;
let muted = false;

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensureCtx();
  if (!ac || muted) return;
  const osc = ac.createOscillator(), g = ac.createGain();
  osc.type = type; osc.frequency.value = freq;
  g.gain.setValueAtTime(0, ac.currentTime + at);
  g.gain.linearRampToValueAtTime(gain, ac.currentTime + at + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(ac.currentTime + at); osc.stop(ac.currentTime + at + dur + 0.05);
}
export const sfx = {
  get muted() { return muted; },
  toggle() { muted = !muted; return muted; },
  find(combo = 1) {
    const base = 660 * Math.pow(1.059, Math.min(combo - 1, 8));
    tone(base, 0, 0.22, 'sine', 0.18);
    tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
    tone(base * 2, 0.14, 0.38, 'triangle', 0.12);
  },
  miss() { tone(150, 0, 0.22, 'sawtooth', 0.06); tone(110, 0.05, 0.26, 'sawtooth', 0.05); },
  hint() { tone(1180, 0, 0.35, 'sine', 0.1); tone(1560, 0.12, 0.4, 'sine', 0.08); },
  win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.5, 'triangle', 0.16)); },
  click() { tone(880, 0, 0.08, 'triangle', 0.07); },
};
