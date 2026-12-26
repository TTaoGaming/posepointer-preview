// Soft mallets, felt ticks and a light echo, all made live.
import { store } from './store.js';
export function makeSound(cfg) {
  let ac, out, echo, noise, on = cfg.on, lastStray = 0;
  on = store.get('sound', on);
  function wake() {
    if (!on) return;
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ac = new AC();
      const squeeze = ac.createDynamicsCompressor();
      out = ac.createGain(); out.gain.value = cfg.volume; out.connect(squeeze); squeeze.connect(ac.destination);
      echo = ac.createDelay(1); echo.delayTime.value = cfg.echo;
      const back = ac.createGain(), soft = ac.createBiquadFilter(), wet = ac.createGain();
      back.gain.value = .26; wet.gain.value = .22; soft.frequency.value = 1700;
      echo.connect(soft); soft.connect(back); back.connect(echo); soft.connect(wet); wet.connect(out);
      noise = ac.createBuffer(1, ac.sampleRate * .3, ac.sampleRate);
      const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === 'suspended') ac.resume().catch(() => {});
  }
  const ready = () => on && ac && ac.state === 'running';
  function tone(f, at, vol, len, type = 'sine', bend) {
    const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (bend) o.frequency.exponentialRampToValueAtTime(bend, t + len * .7);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g); g.connect(out); g.connect(echo); o.start(t); o.stop(t + len + .02);
  }
  function mallet(f, at = 0, vol = .3, len = .5) { tone(f, at, vol, len); tone(f * 4, at, vol * .22, .09); tone(f * 2.01, at, vol * .12, len * .5); }
  function brush(at, freq, vol, len) {
    const t = ac.currentTime + at, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noise; b.type = 'bandpass'; b.frequency.value = freq; b.Q.value = .8;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    s.connect(b); b.connect(g); g.connect(out); s.start(t, Math.random() * .1); s.stop(t + len);
  }
  const say = fn => (...a) => { if (ready()) fn(...a); };
  const texture = [[520, .16, .07], [2600, .07, .05], [900, .12, .11]];
  return {
    wake, get on() { return on; },
    close() { if (ac) { ac.close().catch(() => {}); ac = null; } },
    toggle() { on = !on; store.set('sound', on); if (on) wake(); else if (ac) ac.suspend(); return on; },
    thump: say(() => { tone(150, 0, .4, .24, 'sine', 62); brush(0, 300, .2, .1); }),
    tick: say(() => brush(0, 1800, .1, .04)),
    pluck: say(() => { mallet(cfg.scaleHz[3], 0, .3, .35); mallet(cfg.scaleHz[5], .05, .2, .35); }),
    lay: say((p, pass) => { const s = cfg.scaleHz, x = texture[pass - 1]; mallet(s[Math.min(s.length - 1, Math.floor(p * s.length))], 0, .15, .32); brush(0, ...x); }),
    stray: say(() => { const n = performance.now(); if (n - lastStray < 1400) return; lastStray = n; tone(cfg.strayHz, 0, .2, .55); tone(cfg.strayHz * 1.5, .02, .05, .4); }),
    stroke: say(() => { mallet(cfg.scaleHz[4], 0, .3, .4); mallet(cfg.scaleHz[6], .11, .32, .6); }),
    chord: say(() => cfg.chordHz.forEach((f, i) => mallet(f, i * .06, .22, 1))),
    tune: say(() => { cfg.tuneHz.forEach((f, i) => mallet(f, i * .15, .3, .6)); cfg.chordHz.forEach(f => mallet(f * 2, .82, .13, 1.2)); }),
    giggle: say(() => { mallet(cfg.scaleHz[5], 0, .22, .2); mallet(cfg.scaleHz[7], .08, .22, .25); }),
    press: say(() => { tone(300, 0, .25, .12, 'sine', 180); brush(0, 700, .12, .05); mallet(cfg.scaleHz[4], .03, .18, .3); })
  };
}
