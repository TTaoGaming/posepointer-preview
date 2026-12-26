// Every sound is made here from maths. Nothing is recorded, so there is nothing to license.
let ac, out, music, whooshGain, whooshTone, humGain, noise, started = false, duckUntil = 0;
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const note = n => 261.63 * 2 ** (n / 12);
const vary = (v, by) => v * (1 + (Math.random() * 2 - 1) * by);

export function wake() {
  if (!ac) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = new AC();
    const squeeze = ac.createDynamicsCompressor(); squeeze.threshold.value = -14; squeeze.connect(ac.destination);
    out = ac.createGain(); out.gain.value = .8; out.connect(squeeze);
    music = ac.createGain(); music.gain.value = 0; music.connect(out);
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const wind = ac.createBufferSource(); wind.buffer = noise; wind.loop = true;
    whooshTone = ac.createBiquadFilter(); whooshTone.type = 'bandpass'; whooshTone.Q.value = 1.1; whooshTone.frequency.value = 500;
    whooshGain = ac.createGain(); whooshGain.gain.value = 0; wind.connect(whooshTone).connect(whooshGain).connect(out); wind.start();
    const hum = ac.createOscillator(), wob = ac.createOscillator(), wg = ac.createGain(); hum.type = 'triangle'; hum.frequency.value = 74; wob.frequency.value = 5; wg.gain.value = 5;
    wob.connect(wg).connect(hum.frequency); humGain = ac.createGain(); humGain.gain.value = 0; hum.connect(humGain).connect(out); hum.start(); wob.start();
  }
  if (ac.state === 'suspended') ac.resume().catch(() => {});
}
const live = () => ac && ac.state === 'running';
function burst(t, { type = 'lowpass', from, to, q = 1, peak, len, attack = .002, at = 0 }) {
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = noise; f.type = type; f.Q.value = q; t += at;
  f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(.0008, t + len);
  s.connect(f).connect(g).connect(out); s.start(t, Math.random() * 1.4, len + .05);
}
function tone(t, { f, to = f, type = 'sine', peak, len, attack = .003, dest = out }) {
  const o = ac.createOscillator(), g = ac.createGain(); o.type = type;
  o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(.0006, t + len);
  o.connect(g).connect(dest); o.start(t); o.stop(t + len + .03);
}
const bar = (t, f, peak, dest) => { tone(t, { f, peak, len: .55, dest }); tone(t, { f: f * 3.93, peak: peak * .32, len: .13, dest }); tone(t, { f: f * 9.4, peak: peak * .1, len: .04, dest }); };

export function whoosh(speed) {
  if (!live()) return;
  const k = Math.min(1, Math.max(0, (speed - .7) / 4)), t = ac.currentTime;
  whooshGain.gain.setTargetAtTime(k * .16, t, .03); whooshTone.frequency.setTargetAtTime(420 + k * 1500, t, .04);
}
export function hum(on, level = 1) { if (live()) humGain.gain.setTargetAtTime(on ? .09 * level : 0, ac.currentTime, .12); }
// kind = what the look is made of; size 0 small, 1 medium, 2 large; chain = things already cut in this swipe; level = loudness
export function cut(kind, size, chain, level = 1) {
  if (!live()) return;
  const t = ac.currentTime, p = vary([1.45, 1.1, .8][size], .06), v = 1 + Math.floor(Math.random() * 3) * .12, q = level;
  if (kind === 'pup') { // a soft round pop, never a bang
    tone(t, { f: 420 * p, to: 130 * p, peak: .62 * q, len: .09, attack: .006 }); tone(t, { f: 210 * p, to: 85, peak: .3 * q, len: .12, attack: .008 }); burst(t, { from: 1500 * p, to: 260, q: .8, peak: .3 * q, len: .08, attack: .006 });
  } else if (kind === 'snip') { // two blades meeting, then paper rustling
    for (const at of [0, .038]) burst(t, { type: 'bandpass', from: 5200 * p * v, to: 3600, q: 2.4, peak: .62 * q, len: .03, at }); burst(t, { type: 'highpass', from: 2300 * v, to: 3400, q: .5, peak: .17 * q, len: .2, at: .045, attack: .03 }); burst(t, { type: 'bandpass', from: 900 * p, to: 1500, q: 1.4, peak: .2 * q, len: .13, at: .06, attack: .02 });
  } else {
    burst(t, { type: 'highpass', from: 5200 * p, to: 2400, peak: .34 * q, len: .05 });
    burst(t, { from: 2600 * p * v, to: 240, q: 5, peak: .85 * q, len: .17, at: .006 });
    burst(t, { type: 'bandpass', from: 900 * p, to: 320 * v, q: 7, peak: .7 * q, len: .24, at: .035 });
    tone(t, { f: 210 * p, to: 62, peak: .5 * q, len: .13 });
  }
  bar(t + .01, note(PENTA[Math.min(chain, 10)] + 12), .2 * q, out);
}
export function combo(n, level = 1) {
  if (!live()) return;
  const t = ac.currentTime; duckUntil = t + 1.1;
  if (loud) { music.gain.setTargetAtTime(loud * .63, t, .03); music.gain.setTargetAtTime(loud, t + .9, .2); }
  [0, 4, 7, 12, n > 4 ? 16 : 12].forEach((k, i) => bar(t + .05 + i * .035, note(k + 12), .24 * level, out));
}
export function urchin(level = 1) {
  if (!live()) return;
  const t = ac.currentTime; tone(t, { f: 150, to: 38, type: 'triangle', peak: .8 * level, len: .42 }); burst(t, { from: 900, to: 90, q: 2, peak: .7 * level, len: .38 });
}
export function clack() {
  if (!live()) return;
  const t = ac.currentTime; tone(t, { f: 820, to: 560, type: 'triangle', peak: .5, len: .06 }); tone(t, { f: 310, to: 220, peak: .5, len: .09 }); burst(t, { type: 'bandpass', from: 2100, to: 1400, q: 3, peak: .3, len: .03 });
}
export const count = (last, level = 1) => live() && bar(ac.currentTime, note(last ? 24 : 12), .4 * level, out);
export const tick = (level = 1) => live() && tone(ac.currentTime, { f: 1250, to: 1100, type: 'triangle', peak: .16 * level, len: .04 });
export const tally = (k, level = 1) => live() && bar(ac.currentTime, note(PENTA[Math.min(10, k)]), .16 * level, out);

// Marimba and hand drum, 100 beats a minute, sixteen half-beats
const TUNE = [0, null, 7, 4, null, 9, 7, null, 2, null, 7, 9, 12, null, 7, 4], BASS = [0, , , 0, , , -5, , -3, , , -3, , , -5, ,], BEAT = 60 / 100 / 2;
let nextAt = 0, step = 0, loud = 0;
export function musicOn(level) {
  loud = level; if (!ac) return;
  music.gain.setTargetAtTime(level, ac.currentTime, .3);
  if (started) return; started = true;
  setInterval(() => {
    if (!live() || document.hidden) return;
    if (nextAt < ac.currentTime) nextAt = ac.currentTime + .06;
    while (nextAt < ac.currentTime + .25) {
      const i = step % 16, turn = Math.floor(step / 32) % 2 ? 5 : 0, a = TUNE[i], b = BASS[i], t = nextAt + (i % 2 ? .018 : 0);
      if (a !== null) bar(t, note(a + turn), .15, music);
      if (b !== undefined) tone(t, { f: note(b + turn - 24), peak: .42, len: .4, dest: music });
      if (i % 4 === 0) tone(t, { f: 118, to: 58, peak: .4, len: .16, dest: music });
      if (i % 4 === 2 || i === 15) tone(t, { f: 340, to: 230, type: 'triangle', peak: .12, len: .07, dest: music });
      step++; nextAt += BEAT;
    }
  }, 60);
}
