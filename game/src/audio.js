// Sound, synthesized with WebAudio: no audio files. A click blip, a pickup
// chime, a low tide swell, a high tide rush, and a win arpeggio.

let ctx = null;
let muted = false;

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.08, when = 0) {
  const c = ac();
  if (!c || muted) return;
  const t = c.currentTime + when;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export const sfx = {
  click() { tone(660, 0.07, 'triangle', 0.05); },
  pickup() { tone(523, 0.12, 'sine', 0.07); tone(784, 0.18, 'sine', 0.07, 0.09); },
  clock() { tone(392, 0.15, 'triangle', 0.06); tone(392, 0.15, 'triangle', 0.06, 0.18); },
  tideHigh() { tone(110, 0.9, 'sine', 0.09); tone(165, 0.9, 'sine', 0.05, 0.1); },
  tideLow() { tone(165, 0.8, 'sine', 0.07); tone(110, 0.8, 'sine', 0.05, 0.1); },
  unlock() { tone(330, 0.1, 'square', 0.04); tone(494, 0.16, 'square', 0.04, 0.1); },
  splash() { tone(220, 0.5, 'sine', 0.06); tone(330, 0.4, 'sine', 0.05, 0.12); },
  win() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, 'sine', 0.08, i * 0.14));
  },
  toggleMute() { muted = !muted; return muted; },
  isMuted() { return muted; },
};
