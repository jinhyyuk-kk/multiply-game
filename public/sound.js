import { soundOn } from './store.js';
let ctx;
const TUNES = { tap: [[520, 0, 0.05]], right: [[660, 0, 0.12], [880, 0.12, 0.22]], wrong: [[392, 0, 0.16], [440, 0.16, 0.2]], done: [[523, 0, 0.13], [659, 0.13, 0.13], [784, 0.26, 0.13], [1047, 0.39, 0.35]] };

export function play(name) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!soundOn() || !Audio) return;
  ctx ??= new Audio();
  if (ctx.state === 'suspended') ctx.resume();
  for (const [freq, at, length] of TUNES[name]) {
    const osc = ctx.createOscillator(), gain = ctx.createGain(), t = ctx.currentTime + at;
    osc.type = 'triangle';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.16, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + length + 0.02);
  }
}
