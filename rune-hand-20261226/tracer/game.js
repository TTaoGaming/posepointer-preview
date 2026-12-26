import * as A from './art.js';
import { makeSound } from './sound.js';
import { store } from './store.js';
import { placeBeside, extent } from './beside.js';
const J = await (await fetch('game.json')).json();
await Promise.race([document.fonts.load('700 40px Fredoka'), new Promise(r => setTimeout(r, 1500))]).catch(() => {});
const { colours: C, sizes: Z, tolerance: T, speeds: V, words: W0 } = J, TAU = A.TAU, $ = id => document.getElementById(id);
const sound = makeSound(J.sounds), view = $('view'), g = view.getContext('2d', { alpha: false });
const q = new URLSearchParams(location.search), calmQ = matchMedia('(prefers-reduced-motion: reduce)');
let calm = calmQ.matches; calmQ.addEventListener?.('change', e => { calm = e.matches; });
// ---------- presets: every number and colour they change is in game.json ----------
const KINDS = ['look', 'path', 'size', 'letters'], chosen = store.get('presets', {});
for (const k of KINDS) if (!J.presets[k][chosen[k]]) chosen[k] = Object.keys(J.presets[k])[0];
let ORDER = J.order;
function applyPresets() {
  const p = k => J.presets[k][chosen[k]];
  Object.assign(C, p('look').colours); Object.assign(T, p('path').tolerance); J.sounds.strayHz = p('path').strayHz; Object.assign(Z, p('size').sizes); ORDER = p('letters').order;
}
applyPresets();
let left = q.get('hand') ? q.get('hand') === 'left' : store.get('left', false), done = new Set(store.get('done', []));
let W = 0, H = 0, R = 1, state = '', since = 0, now = performance.now(), S = null, art = {}, page = 0, streak = [], old = null, oldAt = 0;
const ptr = { x: 0, y: 0, at: -1e9, seen: false }, bits = [];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = t => 1 - (1 - clamp(t)) ** 3, smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const spring = t => t >= 1 ? 1 : 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2;
const pop = age => calm ? 1 : age < 0 ? 0 : age < .45 ? 1.22 * ease(age / .45) : 1.22 - .22 * smooth((age - .45) / .55);

// ---------- pictures that depend on the screen size ----------
// On an upright screen the width limits the letter, so sizes follow it instead of the height.
const baseH = () => Math.min(H, W * 1.15), upright = () => H > W;
function prepare() {
  W = innerWidth; H = innerHeight; R = Math.min(2, devicePixelRatio || 1); A.setScale(R);
  view.width = Math.ceil(W * R); view.height = Math.ceil(H * R);
  const w = Z.stroke * baseH() * Z.letterHeight / (1 + Z.stroke), pw = w * 1.04 * Z.puck;
  art = { w, grounds: {}, garden: A.gardenBeds(w, C), pucks: [null, A.car(pw), A.bee(pw * 1.08), null], blobs: C.paints.map(p => A.blob(pw * .98, p[0])),
    star: A.fullStar(w * Z.star, C.goHere), empty: A.emptyStar(w * Z.star, C.cream), hudFull: A.fullStar(26, C.goHere), hudEmpty: A.emptyStar(26, C.cream),
    ring: A.ring(w * .95, C.goHere), arrow: A.arrow(w * .36, C.goHere), hand: A.hand(w * .8, C.cream, '#ff8a3c'), sheep: A.sheep(Math.min(H * .25, W * .145)),
    bits: [null, A.bits(C, 1), A.bits(C, 2), null], paintBits: C.paints.map(p => A.bits(C, 3, p)) };
  for (const p of [art.pucks[1], art.pucks[2], ...art.blobs]) p.R = extent(p, R);
  titleArt = null;
}
const groundOf = k => art.grounds[k] ??= A.ground(W, H, { road: C.grounds[0], garden: C.grounds[1], paint: C.grounds[2], tray: C.tray, title: C.title, rest: C.rest }[k], k, C, left);
const KIND = ['', 'road', 'garden', 'paint'];

// ---------- one letter, one pass ----------
function strokesOf(ch) { return J.letters[ch].strokes.map(s => ({ dot: !!s.dot, pts: s.cross && left ? [...s.points].reverse() : s.points })); }
function anchor(paths, cx, cy, top, w) { let b = null, m = 1e9; for (const p of paths) for (const [x, y] of p) { const d = Math.abs(y - top - w * .5); if (Math.abs(x - cx) < w * .25 && y < cy + w && d < m) { m = d; b = [x, y]; } } if (b) return b; for (const p of paths) for (const [x, y] of p) { const d = Math.abs(x - cx) * 1.4 + Math.abs(y - cy); if (d < m) { m = d; b = [x, y]; } } return b; }
function setScene(ch, pass) {
  const raw = strokesOf(ch), xs = raw.flatMap(s => s.pts.map(p => p[0])), ys = raw.flatMap(s => s.pts.map(p => p[1]));
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), small = y0 >= 50 && y1 <= 100;
  const w = art.w, maxW = upright() ? W - w * 2.4 : W - 2 * (W * .08 + 76 + w * .75), k = Math.min(((upright() ? H * .8 : H) * Z.letterHeight * (small ? .93 : 1) - w) / (y1 - y0), (maxW - w) / Math.max(1, x1 - x0));
  const cx = W / 2, cy = H * Z.centreY, map = p => [cx + (p[0] - (x0 + x1) / 2) * k, cy + (p[1] - (y0 + y1) / 2) * k];
  const paths = raw.map(s => A.even(s.pts.map(map), 3)), lens = paths.map(A.len), tall = (y1 - y0) * k;
  const pad = w * 1.3, rect = { x: Math.floor(cx - (x1 - x0) * k / 2 - pad), y: Math.floor(cy - tall / 2 - pad), w: Math.ceil((x1 - x0) * k + pad * 2), h: Math.ceil(tall + pad * 2) };
  const ci = J.order.indexOf(ch), hue = ci % C.paints.length;
  S = { ch, pass, w, k, paths, lens, rect, tall, cx, cy, base: cy + tall / 2, dot: raw.map(s => s.dot), i: 0, s: 0, shown: 0, on: false, stray: false, strayAt: 0, guide: pass < 3 || J.presets.path[chosen.path].guideLastPass ? 1 : 0, bee: null, beeKey: null, complete: false, hue,
    trace: paths.map((p, i) => raw[i].dot ? p : A.even(p, 8)), born: paths.map(() => now), finished: [], laidAt: 0, ghostAt: now + V.arriveMs + 150, idleAt: now, heading: 0, starFill: 0, flyAt: 0, poke: -1e9,
    lines: [[0, 1], [50, 0], [100, 1]].map(([v, solid]) => [cy + (v - (y0 + y1) / 2) * k, solid]).filter(l => l[0] > H * .05 && l[0] < H * .9) };
  S.groove = A.groove(rect, paths, w * 1.06, C.groove[pass - 1], ['felt', 'felt', 'paper'][pass - 1]);
  if (pass === 1) S.mats = [A.road(rect, paths, w, C)]; if (pass === 3) S.mats = paths.map((p, i) => A.paint(rect, p, w, C.paints[hue], i));
  if (pass === 2) S.plants = A.plant(paths, w, ci * 31 + 5);
  S.stars = paths.map((p, i) => { const L = lens[i], a = p[0], b = p[p.length - 1]; return S.dot[i] ? null : at(p, Math.hypot(a[0] - b[0], a[1] - b[1]) < w * 1.5 ? 1 - w * 1.45 / L : 1); });
  S.puck = pass === 3 ? art.blobs[hue] : art.pucks[pass]; S.heading = dirAt(0, 0);
  S.face = anchor(paths, cx, cy - tall * .27, cy - tall / 2, w); hook();
}
function at(p, f) { const t = clamp(f) * (p.length - 1), i = Math.min(p.length - 2, t | 0), u = t - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * u, p[i][1] + (p[i + 1][1] - p[i][1]) * u]; }
function dirAt(i, s) { const p = S.paths[i], L = S.lens[i], a = at(p, (s - 4) / L), b = at(p, (s + 12) / L); return S.dot[i] ? 0 : Math.atan2(b[1] - a[1], b[0] - a[0]); }
function hook() { window.__trace = S && { letter: S.ch, pass: S.pass, strokes: S.trace, stroke: Math.min(S.i, S.paths.length - 1), progress: S.complete ? 1 : S.s / S.lens[S.i], done: S.complete }; }

// ---------- following the pointer ----------
// Travel that does not go along the stroke adds up and is forgotten with time (tolerance.scribble*, in screen heights).
// A shaky or slow hand never fills it. A scribbling hand does, and then the stroke waits until the hand calms down.
let waste = 0, wasteAt = 0;
function scribbling(moved) { waste = Math.min(T.scribbleMost * H, waste + moved); return waste > T.scribble * H; }
function follow(x, y, dx = 0, dy = 0) {
  if (state !== 'trace' || S.complete) return;
  const p = S.paths[S.i], L = S.lens[S.i], n = p.length - 1, tol = Math.max(T.line * S.tall, 60);
  if (!S.on) {
    const wild = scribbling(Math.hypot(dx, dy)); dx = dy = 0;
    if (Math.hypot(x - p[0][0], y - p[0][1]) > T.start * S.tall || wild && S.dot[S.i]) return;
    S.on = true; S.idleAt = now; sound.pluck(); burst(p[0][0], p[0][1], 6);
    if (S.dot[S.i]) { S.s = L; return strokeDone(); }
  }
  const i0 = Math.floor(S.s / L * n), i1 = Math.min(n, Math.ceil((S.s + T.reach * S.tall) / L * n)); let best = -1, cost = 1e9, near = 1e9;
  for (let i = i0; i <= i1; i++) { const d = Math.hypot(x - p[i][0], y - p[i][1]), c = d + (i - i0) / n * L * .15; if (d < near) near = d; if (d <= tol && c < cost) { cost = c; best = i; } }
  if (best < 0) { scribbling(Math.hypot(dx, dy)); if (!S.stray) { S.stray = true; S.strayAt = now; } return; }
  S.stray = false; S.idleAt = now;
  const s = best / n * L, way = dirAt(S.i, s), wild = scribbling(Math.hypot(dx, dy) - dx * Math.cos(way) - dy * Math.sin(way)); if (s <= S.s || wild) return;
  const step = Math.max(J.sounds.everyFraction * L, S.w * .28); S.s = s;
  if (s - S.laidAt > step) { S.laidAt = s; sound.lay(s / L, S.pass); const e = at(p, s / L); burst(e[0], e[1], S.pass === 2 ? 1 : 2); }
  if (s >= L - Math.max(T.end * S.tall, 14)) { S.s = L; strokeDone(); }
}
function strokeDone() {
  const i = S.i, e = S.stars[i] || S.paths[i][0]; S.finished[i] = now; burst(e[0], e[1], 12); S.stray = false;
  if (S.pass === 3) S.guideOff = true;
  if (i + 1 < S.paths.length) { S.i++; S.s = S.shown = S.laidAt = 0; S.on = false; S.born[S.i] = now + 180; S.ghostAt = S.pass < 3 ? now + 550 : now + V.ghostRepeatMs; S.idleAt = now; S.heading = dirAt(S.i, 0); sound.stroke(); hook(); return; }
  S.complete = true; hook(); sound.stroke(); S.flyAt = now; S.flyFrom = e;
  go(S.pass < 3 ? 'passdone' : 'reward');
}
let lastX = 0, lastY = 0;
function onPointer(e) {
  const list = e.getCoalescedEvents?.() || []; now = Math.max(now, performance.now());
  waste = Math.max(0, waste - (now - wasteAt) / 1000 * T.scribbleForget * H); wasteAt = now;
  for (const c of list.length ? list : [e]) {
    const x = c.clientX, y = c.clientY, fresh = now - ptr.at > 400, d = Math.hypot(x - lastX, y - lastY), jump = !S || d > S.tall * .6;
    const n = fresh || jump ? 1 : Math.max(1, Math.ceil(d / 12)), k = fresh || jump ? 0 : 1 / n; for (let i = 1; i <= n; i++) follow(lastX + (x - lastX) * i / n, lastY + (y - lastY) * i / n, (x - lastX) * k, (y - lastY) * k);
    lastX = x; lastY = y;
  }
  ptr.x = lastX; ptr.y = lastY; ptr.at = now; ptr.seen = true;
  if (S) hook();
  if (state === 'reward' && now - S.poke > 700 && now - since > 700 && S.paths.some(p => p.some(a => Math.hypot(a[0] - ptr.x, a[1] - ptr.y) < S.w * .7))) { S.poke = now; sound.giggle(); burst(ptr.x, ptr.y, 10); }
}
for (const n of ['pointermove', 'pointerdown']) addEventListener(n, onPointer);
addEventListener('pointerdown', () => sound.wake()); addEventListener('click', () => sound.wake()); addEventListener('contextmenu', e => e.preventDefault());

// ---------- loose bits of the material ----------
function burst(x, y, n, far = 1) {
  if (calm) return; const set = S.pass === 3 ? art.paintBits[S.hue] : art.bits[S.pass];
  for (let i = 0; i < n && bits.length < 150; i++) { const a = Math.random() * TAU, v = (60 + Math.random() * 190) * far; bits.push({ x: x + Math.cos(a) * S.w * .35, y: y + Math.sin(a) * S.w * .35, vx: Math.cos(a) * v, vy: Math.sin(a) * v, a: Math.random() * TAU, va: (Math.random() - .5) * 9, l: set[Math.random() * set.length | 0], at: now, life: (far > 1 ? 1900 : 650) + Math.random() * 400, z: .6 + Math.random() * .6 }); }
}
function drawBits(dt) {
  for (let i = bits.length - 1; i >= 0; i--) { const b = bits[i], t = (now - b.at) / b.life; if (t >= 1) { bits.splice(i, 1); continue; } const f = Math.exp(-3.4 * dt); b.vx *= f; b.vy *= f; b.va *= f; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt; const z = b.z * Math.min(1, t * 9) * (t > .7 ? (1 - t) / .3 : 1); g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.scale(z, z); A.put(g, b.l, -17, -17); g.restore(); }
}

// ---------- flow ----------
function go(s) {
  state = s; since = now; bits.length = s === 'passdone' || s === 'reward' ? bits.length : 0;
  $('title').hidden = s !== 'title'; $('tray').hidden = s !== 'tray'; $('rest').hidden = s !== 'rest';
  smallButton();
  if (s === 'title') { S = null; hook(); titleButtons(); }
  if (s === 'tray') { S = null; hook(); trayButtons(); }
  if (s === 'rest') restButtons();
  if (s === 'passdone') sound.chord();
  if (s === 'reward') { sound.tune(); done.add(S.ch); store.set('done', [...done]); streak.push(S.ch); burst(S.cx, S.cy, 56, 4.2); S.act = J.order.indexOf(S.ch) % 5; }
}
function open(ch, pass = 1, wipe = true) {
  if (wipe && view.width) { old = document.createElement('canvas'); old.width = view.width; old.height = view.height; old.getContext('2d').drawImage(view, 0, 0); }
  now = performance.now(); setScene(ch, pass); groundOf(KIND[pass]); now = performance.now(); oldAt = now; S.ghostAt = now + V.arriveMs + (pass === 3 ? V.ghostRepeatMs : 250); S.idleAt = now; S.born = S.born.map(() => now + 120);
  ptr.at = Math.max(ptr.at, now); go('trace'); sound.thump();
}
const nextOf = ch => ORDER[(ORDER.indexOf(ch) + 1) % ORDER.length];
function tick() {
  const t = now - since;
  if (state === 'passdone' && t > V.passDoneMs) open(S.ch, S.pass + 1);
  else if (state === 'reward' && t > V.rewardMs) { if (streak.length >= J.lettersBeforeRest) { restArt = null; go('rest'); } else open(nextOf(S.ch)); }
  else if (state === 'rest' && t > V.restMs) more();
  if (state !== 'trace') return;
  const speed = 1 - Math.exp(-tickDt * 30); S.shown += (S.s - S.shown) * speed; if (S.s - S.shown < .5) S.shown = S.s;
  if (S.stray && now - S.strayAt > 110) { if (!S.told) { S.told = true; sound.stray(); } if (S.pass === 3) S.guideOn = S.i; } else if (!S.stray) S.told = false;
  if (S.pass === 3) { const want = J.presets.path[chosen.path].guideLastPass ? 1 : S.guideOn === S.i ? .8 : 0; S.guide += clamp(want - S.guide, -tickDt * 1000 / V.guideFadeMs, tickDt * 1000 / V.guideFadeMs); }
  if (now - S.idleAt > V.ghostRepeatMs && now > S.ghostAt + V.ghostMs + 400 && now - S.ghostAt > V.ghostRepeatMs) { S.ghostAt = now; sound.tick(); }
}
function more() { const c = nextOf(streak[streak.length - 1]); streak = []; open(c); }

// ---------- drawing ----------
let tickDt = .016;
function frame(ts) {
  if (gone) return;
  const n = performance.now(); tickDt = Math.min(.05, (n - now) / 1000 || .016); now = n; tick();
  if (state === 'title') drawTitle(); else if (state === 'tray') A.put(g, groundOf('tray')); else if (state === 'rest') drawRest(); else if (S) drawLetter();
  if (old) { const f = (now - oldAt) / 520; if (f >= 1) old = null; else if (calm) { g.globalAlpha = 1 - smooth(f); g.drawImage(old, 0, 0, W, H); g.globalAlpha = 1; } else { const r = smooth(f) * Math.hypot(W, H) * .56; g.save(); g.beginPath(); g.rect(0, 0, W, H); g.arc(W / 2, H / 2, r, 0, TAU, true); g.clip(); g.drawImage(old, 0, 0, W, H); g.restore(); g.lineWidth = 16; g.strokeStyle = 'rgba(255,241,214,.85)'; g.beginPath(); g.arc(W / 2, H / 2, r, 0, TAU); g.stroke(); } }
  requestAnimationFrame(frame);
}
const blink = (o = 0) => { const t = (now / 1000 + o) % 4.3; return t < .13 ? .1 : 1; };
function pathNow(c, only = -1, i = S.i, s = S.shown) { S.paths.forEach((p, k) => { if (only >= 0 && k !== only) return; if (k < i || S.finished[k]) A.line(c, p); else if (k === i && S.on && s > .5) { const n = Math.max(1, Math.round(s / S.lens[k] * (p.length - 1))); A.line(c, p.slice(0, n + 1)); } }); }
function section(k, a, b) { const p = S.paths[k], n = p.length - 1, L = S.lens[k]; return p.slice(Math.max(0, Math.floor(a / L * n)), Math.min(n, Math.ceil(b / L * n)) + 1); }

function drawLetter() {
  const t = now - since, won = state === 'reward', w = S.w, intro = calm ? 1 : clamp((now - oldAt) / V.arriveMs);
  A.put(g, groundOf(KIND[S.pass]));
  // school lines, sewn on the ground
  g.lineCap = 'round'; for (const [y, solid] of S.lines) { g.setLineDash(solid ? [20, 13] : [3, 19]); g.lineWidth = 5; const a = S.rect.x - 36, b = S.rect.x + S.rect.w + 36; for (const [d, c] of [[2, 'rgba(30,0,20,.22)'], [0, S.pass === 3 ? 'rgba(74,150,205,.5)' : 'rgba(255,236,205,.36)']]) { g.strokeStyle = c; g.beginPath(); g.moveTo(Math.max(a, W * .15), y + d); g.lineTo(Math.min(b, W * .85), y + d); g.stroke(); } } g.setLineDash([]);
  if (won) { garland(t); drawBits(tickDt); }
  g.save(); pose(t, won, intro);
  if (S.guide > .01) { g.globalAlpha = S.guide; A.put(g, S.groove); g.globalAlpha = 1; }
  if (state === 'trace') chevrons();
  material(won ? t : 0); if (won) face(t); g.restore();
  if (state === 'trace') marks(intro);
  if (!won) drawBits(tickDt); hud();
  const joy = won || state === 'passdone' ? 1 : clamp(1 - (now - Math.max(0, ...S.finished.filter(Boolean))) / 700), hop = calm ? 0 : won || state === 'passdone' ? Math.abs(Math.sin(t / 170)) * (won && t > 2100 ? 0 : 1) : Math.sin(clamp(joy) * Math.PI);
  const tip = S.on || !ptr.seen || missing() ? puckAt() : [ptr.x, ptr.y], look = won ? S.face : S.stray ? [ptr.x, ptr.y] : tip;
  A.drawSheep(g, art.sheep, left ? W * .915 : W * .092, H * .80 + (calm ? 0 : Math.sin(now / 900) * 2), look, { hop, joy: calm ? (joy > 0 ? .8 : 0) : joy, tilt: S.stray && !calm ? .16 : calm ? 0 : Math.sin(now / 1300) * .03, open: blink(1), t: now / 1000 });
}
function pose(t, won, intro) {
  let x = 0, y = 0, r = 0, sx = 1, sy = 1; const B = S.base;
  if (intro < 1) { const k = spring(intro); sx = 1.14 - .14 * k; sy = .86 + .14 * k; y = -46 * (1 - ease(intro * 1.4)); }
  if (!calm) {
    if (state === 'passdone') { const e = Math.exp(-t / 420); r = Math.sin(t / 62) * .05 * e; sy = 1 + Math.sin(t / 75) * .05 * e; sx = 2 - sy; }
    if (won) { const f = clamp(t / 420), go = clamp((t - 420) / 1700), e = Math.sin(go * Math.PI), s = Math.sin;
      sx = 1 + s(f * Math.PI) * .10; sy = 1 - s(f * Math.PI) * .12;
      if (S.act === 0) { y = -Math.abs(s(go * TAU * 1.5)) * 42; sy += (Math.abs(s(go * TAU * 1.5)) - .5) * .08 * e; sx = 2 - sy; }
      if (S.act === 1) { r = s(go * TAU * 2) * .13 * e; x = s(go * TAU) * 26 * e; }
      if (S.act === 2) { sx *= 1 - .16 * s(go * TAU * 1.5) * e; sy *= 1 + .08 * s(go * TAU * 1.5) * e; }
      if (S.act === 3) { x = s(go * TAU) * 60; r = -s(go * TAU) * .1; y = -Math.abs(s(go * TAU * 2)) * 24; }
      if (S.act === 4) { const u = smooth(go); y = -s(u * Math.PI) * 40; r = u * TAU; }
      const p = (now - S.poke) / 600; if (p < 1) { const d = s(p * Math.PI * 4) * (1 - p); sy += d * .1; sx -= d * .1; }
    }
  }
  const spinY = won && S.act === 4 ? S.cy : B; g.translate(S.cx + x, spinY + y); g.rotate(r); g.scale(sx, sy); g.translate(-S.cx, -spinY);
}
function material(t) {
  g.lineCap = g.lineJoin = 'round'; const w = S.w;
  if (S.pass === 2) { for (const it of S.plants) { let k; const f = S.finished[it.k]; if (f) k = 1; else if (it.k === S.i && S.on && it.s <= S.shown + 1) k = 1; else { it.at = 0; continue; } it.at ||= now + (it.leaf ? 0 : 60); k = pop((now - it.at) / V.popMs); if (f && !calm) { const d = (now - f) / V.strokeDoneMs * S.lens[it.k] * 1.15 - it.s; if (Math.abs(d) < w * 1.6 && now - f < 900) k *= 1 + .22 * Math.cos(d / w / 1.6 * Math.PI / 2); } if (k > .01) A.drawPlant(g, art.garden, it, k); } return; }
  const moving = state === 'trace' && S.on && S.s < S.lens[S.i];
  if (moving && !calm && S.shown > 6) { g.strokeStyle = S.mats[0].base; g.lineWidth = w * (1.0 + .18 * clamp((S.s - S.shown) / 6 + .35)); g.beginPath(); A.line(g, section(S.i, Math.max(0, S.shown - w * .35), S.shown)); g.stroke(); }
  if (!S.finished.length && !(S.on && S.shown > .5)) return;
  S.mats.forEach((m, k) => { const one = S.mats.length > 1 ? k : S.pass === 3 ? 0 : -1; if (one > S.i) return; A.shade(g, w * .95, c => pathNow(c, one), w * (S.pass === 3 ? .075 : .045)); A.reveal(g, m, c => pathNow(c, one)); });
  if (!calm) S.finished.forEach((f, k) => { const u = (now - f) / V.strokeDoneMs / 1.6; if (u < 1) { const a = u * (S.lens[k] + w) - w * .5, p = section(k, clamp(a - w * .5, 0, S.lens[k]), clamp(a + w * .5, 0, S.lens[k])); g.save(); g.globalAlpha = .36 * Math.sin(u * Math.PI); g.strokeStyle = S.pass === 1 ? C.stitch : '#fff'; for (const z of [.95, .6]) { g.lineWidth = w * z; g.globalAlpha *= .6; g.beginPath(); A.line(g, p); g.stroke(); } g.restore(); } });
}
function chevrons() { // small stitched arrows in the groove, on the stroke to do now
  if (S.dot[S.i]) return; const a = (now < S.born[S.i] ? 0 : clamp((now - S.born[S.i]) / 300)) * (S.pass < 3 ? .8 : S.guide), p = S.paths[S.i], L = S.lens[S.i], gap = S.w * 1.02, n = Math.floor((L - S.w * 1.2) / gap); if (a < .02) return;
  g.save(); g.globalAlpha = a; g.lineWidth = S.w * .1; g.lineCap = 'round';
  for (let i = 1; i <= n; i++) { const s = S.w * .5 + i * gap; if (s < S.shown + S.w * (S.on ? .9 : .95) || s > L - S.w * .85 || s > S.shown + gap * 7) continue; const turn = dirAt(S.i, s - S.w * .6) - dirAt(S.i, s + S.w * .6); if (Math.cos(turn) < .3) continue; g.globalAlpha = a * clamp((S.shown + gap * 7 - s) / gap / 2); const [x, y] = at(p, s / L), d = dirAt(S.i, s), r = S.w * .16; for (const [o, c] of [[2, 'rgba(255,255,255,.35)'], [0, C.chevron[S.pass - 1]]]) { g.strokeStyle = c; g.save(); g.translate(x, y + o); g.rotate(d); g.beginPath(); g.moveTo(-r * .6, -r * 1.15); g.lineTo(r * .6, 0); g.lineTo(-r * .6, r * 1.15); g.stroke(); g.restore(); } }
  g.restore();
}
const missing = () => state === 'trace' && now - Math.max(ptr.at, since) > V.handMissingMs;
const puckAt = () => S.complete ? S.paths.at(-1).at(-1) : at(S.paths[S.i], S.shown / S.lens[S.i]);
let handA = 0;
function marks(intro) {
  const w = S.w, i = S.i, born = clamp((now - S.born[i]) / 260), b = pop(born), star = S.stars[i], breathe = calm ? 0 : Math.sin(now / 330), rest = missing();
  S.finished.forEach((f, k) => { const e = S.stars[k], u = (now - f) / 750; if (e && u < 1) { const z = calm ? 1 : u < .5 ? pop(u * 2) : 1 - smooth((u - .5) * 2); g.save(); g.globalAlpha = calm ? 1 - smooth(u) : 1; g.translate(e[0], e[1]); g.scale(z, z); A.put(g, art.star, -art.star.w / 2, -art.star.h / 2); g.restore(); } });
  if (star && b > 0) { const z = b * (1 + (S.on ? .05 * breathe : 0)); g.save(); g.translate(star[0], star[1]); g.scale(z, z); A.put(g, art.empty, -art.empty.w / 2, -art.empty.h / 2); g.restore(); }
  if (b <= 0) return;
  const [x, y] = puckAt(), bee = placeBee(x, y), want = dirAt(i, S.on ? Math.min(S.shown, S.lens[i] - 14) : 0); let d = want - S.heading; d = Math.atan2(Math.sin(d), Math.cos(d)); S.heading += d * (1 - Math.exp(-tickDt * 18));
  const back = S.on && S.stray && now - S.strayAt > 150;
  if (!S.on || back) { const z = b * (1 + .07 * breathe); g.save(); g.translate(x, y); g.scale(z, z); A.put(g, art.ring, -art.ring.w / 2, -art.ring.h / 2); g.restore();
    if (!S.dot[i] && !back) { const o = w * (1.72 + .12 * breathe), dx = Math.cos(want), dy = Math.sin(want), p = at(S.paths[i], o / S.lens[i]); g.save(); g.translate(...(S.lens[i] > w * 3 ? p : [x + dx * o, y + dy * o])); g.rotate(want); g.scale(b, b); A.put(g, art.arrow, -art.arrow.w / 2, -art.arrow.h / 2); g.restore(); } }
  // the ghost shows the way once
  const gt = (now - S.ghostAt) / V.ghostMs, from = S.shown / S.lens[i]; let tip = null;
  if (gt > 0 && gt < 1.25 && (!S.on || now - S.idleAt > 900) && !S.dot[i]) { const f = from + (1 - from) * smooth(gt), e = at(S.paths[i], f), fade = Math.min(1, gt * 8) * (gt > 1 ? 1 - (gt - 1) * 4 : 1); tip = e; g.save(); g.globalAlpha = .8 * fade; g.fillStyle = C.chevron[S.pass - 1]; g.beginPath(); g.arc(e[0], e[1], w * .14, 0, TAU); g.fill(); g.restore(); }
  const wait = S.stray && !calm ? Math.sin(now / 90) * .05 * Math.exp(-(now - S.strayAt) / 500) : 0;
  if (bee) puck(bee[0], bee[1], S.heading + wait, Math.min(1, b), S.stray || (!S.on && ptr.seen) ? [ptr.x, ptr.y] : [x + Math.cos(want) * 300, y + Math.sin(want) * 300], rest && S.on ? .1 : blink());
  handA += clamp((rest ? 1 : 0) - handA, -tickDt * 6, tickDt * 3);
  if (handA > .02) { const e = tip || [x, y], m = left ? -1 : 1, bob = calm || tip ? 0 : Math.sin(now / 420) * 7; g.save(); g.globalAlpha = handA * .96; g.translate(e[0] + m * w * .36, e[1] + w * .98 + bob); g.scale(m, 1); g.rotate(-.18); A.put(g, art.hand, -art.hand.w / 2, -art.hand.h / 2); g.restore(); }
}
// The next tenth of the road: from the spot being traced, forward, into the next strokes if this one is nearly done.
function nextTenth() {
  let need = .1 * S.lens.reduce((a, b) => a + b, 0); const out = [];
  for (let k = S.i, from = S.shown; k < S.paths.length && need > 0; k++, from = 0) { const L = S.lens[k], to = Math.min(L, from + need); for (let s = from; s < to; s += 4) out.push(at(S.paths[k], L ? s / L : 0)); out.push(at(S.paths[k], L ? to / L : 0)); need -= Math.max(1, to - from); }
  return out;
}
function placeBee(x, y) {
  const i = S.i, L = S.lens[i], p = placeBeside({ x, y, dir: dirAt(i, Math.min(S.shown, L - 14)), ahead: nextTenth(), clear: S.puck.R + S.w * .56 + 3, back: s => S.shown >= s ? at(S.paths[i], (S.shown - s) / L) : null, W, H, edge: S.puck.R * .7, key: S.beeKey, from: S.bee, step: 1 - Math.exp(-tickDt * 14) });
  S.beeKey = p && p.key; return S.bee = p && p.at;
}
function puck(x, y, a, z, look, open) {
  const p = S.puck, l = p.l; g.save(); g.translate(x, y); g.rotate(a); g.scale(z, z); A.put(g, l, -l.w / 2, -l.h / 2);
  if (p.wing) { const f = calm ? .2 : Math.sin(now / 38) * .3; for (const k of [-1, 1]) { g.save(); g.scale(1, k); g.rotate(.5 + f); A.put(g, p.wing, -p.wing.w / 2 - 2, -p.wing.h * .98); g.restore(); } }
  let lx = 200, ly = 0; if (look) { const dx = look[0] - x, dy = look[1] - y; lx = dx * Math.cos(-a) - dy * Math.sin(-a); ly = dx * Math.sin(-a) + dy * Math.cos(-a); }
  for (const [ex, ey] of p.eyes) A.eye(g, ex, ey, p.r, lx, ly, open); g.restore();
}
function face(t) {
  const [x, y] = S.face, r = S.w * .5 * pop(clamp((t - 120) / 320)), T0 = [ptr.seen ? ptr.x : W * .1, ptr.seen ? ptr.y : H * .8]; if (r < 1) return;
  for (const k of [-1, 1]) A.eye(g, x + k * r * 1.02, y, r, T0[0], T0[1], t > 1500 && t < 1630 ? .1 : 1);
  g.save(); g.translate(x, y + r * 1.02); g.lineWidth = r * .2; g.strokeStyle = '#33182a'; g.fillStyle = '#ff7d8c'; g.beginPath(); g.arc(0, 0, r * .62, .1, Math.PI - .1); g.closePath(); g.fillStyle = '#6b1a35'; g.fill(); g.stroke(); g.fillStyle = '#ff8b98'; g.beginPath(); g.ellipse(0, r * .42, r * .32, r * .16, 0, 0, TAU); g.fill(); g.restore();
}
function garland(t) { // flowers, stars and buttons spring up round the letter
  const n = 18, rx = Math.min(S.rect.w / 2 + 62, W * .42 - 135), ry = S.rect.h / 2 - 4, f = art.garden.f;
  for (let i = 0; i < n; i++) { const k = pop(clamp((t - 250 - i * 45) / 340)); if (k <= 0) continue; const a = -Math.PI / 2 + i / n * TAU, e = 1 + .06 * (i & 1 ? 1 : -1), c = Math.cos(a), s = Math.sin(a), sq = (Math.abs(c) ** 3.2 + Math.abs(s) ** 3.2) ** (-1 / 3.2), l = i % 3 === 0 ? art.star : f[i % 4][i & 1]; g.save(); g.translate(S.cx + c * sq * rx * e, S.cy + s * sq * ry * (1 + .02 * (i & 1 ? 1 : -1))); g.rotate(calm ? 0 : Math.sin(now / 500 + i) * .16); g.scale(k * 1.05, k * 1.05); A.put(g, l, -l.w / 2, -l.h / 2); g.restore(); }
}
function hud() {
  const x = W * .92 - 38, y0 = H * .082 + 38, u = clamp((now - S.flyAt) / 620), flying = S.complete && u < 1, have = S.pass - 1 + (S.complete && !flying ? 1 : 0);
  for (let i = 0; i < 3; i++) { const l = i < have ? art.hudFull : art.hudEmpty, z = S.complete && i === S.pass - 1 && !flying ? pop(clamp((now - S.flyAt - 620) / 300)) : 1; g.save(); g.translate(x, y0 + i * 70); g.scale(z, z); if (l === art.hudFull || z === 1) A.put(g, l, -l.w / 2, -l.h / 2); g.restore(); }
  if (flying) { const f = smooth(u), e = S.flyFrom, tx = x, ty = y0 + (S.pass - 1) * 70, z = (1.25 + Math.sin(u * Math.PI) * .5) * (1 - f) + f * 26 / (S.w * Z.star); g.save(); g.translate(e[0] + (tx - e[0]) * f, e[1] + (ty - e[1]) * f - (calm ? 0 : Math.sin(u * Math.PI) * 70)); g.rotate(calm ? 0 : f * TAU); g.scale(z, z); A.put(g, art.star, -art.star.w / 2, -art.star.h / 2); g.restore(); }
}

// ---------- words made of craft letters (title and rest) ----------
let titleArt = null, restArt = null;
function wordArt(text, maxW, maxH, baseY, mats) {
  const gap = 9, info = [...text].map(ch => { const st = strokesOf(ch).map(s => s.pts), xs = st.flat().map(p => p[0]); return { ch, st, a: Math.min(...xs), b: Math.max(...xs) }; });
  const th = 17.5, total = info.reduce((s, i) => s + i.b - i.a + th + gap, -gap), k = Math.min(maxW / total, maxH / 116), w = th * k; let x = (W - total * k) / 2; const out = [];
  info.forEach((it, n) => {
    const ox = x + w / 2 - it.a * k, oy = baseY - w / 2 - 100 * k, paths = it.st.map(s => A.even(s.map(p => [ox + p[0] * k, oy + p[1] * k]), 3)), ys = paths.flat().map(p => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), pad = w * 1.3;
    const rect = { x: Math.floor(x - pad), y: Math.floor(y0 - pad), w: Math.ceil((it.b - it.a) * k + w + pad * 2), h: Math.ceil(y1 - y0 + pad * 2) }, l = A.layer(rect.w, rect.h, rect.x, rect.y), m = mats[n % mats.length];
    const lay = (r, ps) => { l.g.save(); l.g.translate(-rect.x, -rect.y); A.shade(l.g, w, c => ps.forEach(p => A.line(c, p)), w * .09); A.put(l.g, r.top); l.g.restore(); };
    if (m === 'road') lay(A.road(rect, paths, w * 1.04, C), paths);
    else if (m === 'garden') { const beds = A.gardenBeds(w, C); l.g.translate(-rect.x, -rect.y); for (const p of A.plant(paths, w, n * 7 + 3)) A.drawPlant(l.g, beds, p, 1); }
    else paths.forEach((p, i) => lay(A.paint(rect, p, w * 1.04, C.paints[m], i), [p]));
    const mid = (y0 + y1) / 2; out.push({ l, m, w, cx: rect.x + rect.w / 2, base: y1 + w / 2, top: y0 - w / 2, face: anchor(paths, rect.x + rect.w / 2, y0 + (y1 - y0) * .1, y0, w), poke: -1e9, box: rect }); x += (it.b - it.a + th + gap) * k;
  });
  return out;
}
function drawWord(word, eyes) {
  word.forEach((o, i) => { if (ptr.seen && now - ptr.at < 100 && now - o.poke > 900 && ptr.x > o.box.x + o.w && ptr.x < o.box.x + o.box.w - o.w && ptr.y > o.top && ptr.y < o.base) { o.poke = now; sound.giggle(); }
    const enter = calm ? 1 : clamp((now - since - i * 70) / 520), sp = spring(enter), p = (now - o.poke) / 700, j = p < 1 && !calm ? Math.sin(p * Math.PI) : 0, sway = calm ? 0 : Math.sin(now / 700 + i * 1.1);
    g.save(); g.translate(o.cx, o.base - j * 34 - (1 - sp) * 220); g.rotate(sway * .018 + j * .12 * (i & 1 ? 1 : -1)); g.scale(1 + .012 * sway, 1 - .012 * sway); g.translate(-o.cx, -o.base); if (enter > 0) { A.put(g, o.l);
      if (eyes(i)) { const r = o.w * .44, [x, y] = o.face, L = ptr.seen ? [ptr.x, ptr.y] : [W / 2, H * .7]; for (const k of [-1, 1]) A.eye(g, x + k * r * 1.02, y, r, L[0], L[1], blink(i * .7)); } } g.restore(); });
}
function drawTitle() {
  if (!titleArt) { const base = upright() ? .34 : .485, y = H * .925, pts = []; for (let x = -90; x <= W + 90; x += 12) pts.push([x, y + Math.sin(x / W * TAU * 1.5) * H * .012]); const w = H * .085, rect = { x: -100, y: Math.floor(y - w * 1.6), w: W + 200, h: Math.ceil(w * 3.2) }, r = A.road(rect, [A.even(pts, 4)], w, C);
    titleArt = { word: wordArt(J.title, W * (upright() ? .9 : .76), H * (upright() ? .2 : .37), H * base, ['garden', 0, 'road', 2, 3, 'garden', 1, 'road']), r, pts: A.even(pts, 4), car: A.car(w * .86), sheep: A.sheep(Math.min(H * .185, W * .104)) }; }
  const a = titleArt; A.put(g, groundOf('title')); A.shade(g, H * .078, c => A.line(c, a.pts), 5); A.put(g, a.r.top);
  const f = calm ? .62 : (now / 11000 + .12) % 1, p = at(a.pts, f), p2 = at(a.pts, f + .004), keep = S; S = { puck: a.car }; puck(p[0], p[1], Math.atan2(p2[1] - p[1], p2[0] - p[0]), 1, ptr.seen ? [ptr.x, ptr.y] : null, blink()); S = keep;
  drawWord(a.word, i => [3, 4, 6].includes(i));
  const e = a.word[1], hop = calm ? 0 : Math.max(0, Math.sin(now / 1500)) ** 12, drop = calm ? 1 : spring(clamp((now - since - 650) / 500));
  if (now - since > 650 || calm) A.drawSheep(g, a.sheep, e.cx, e.top - a.sheep.h * .27 - (1 - drop) * 160, ptr.seen ? [ptr.x, ptr.y] : p, { hop: hop, joy: hop, tilt: calm ? 0 : Math.sin(now / 1100) * .05, open: blink(2), t: now / 1000 });
}
function drawRest() {
  A.put(g, groundOf('rest')); restArt ||= wordArt(streak.join(''), W * .66, H * .27, H * .575, [0, 'garden', 1, 'road', 3]); drawWord(restArt, () => true);
  A.drawSheep(g, art.sheep, left ? W * .9 : W * .10, H * .8, [W / 2, H * .4], { hop: 0, joy: 0, tilt: .06, open: (now / 1000) % 5 < 3 ? 1 : .1, t: now / 1000 });
}

// ---------- buttons ----------
const press = (el, fn) => { el.onclick = () => { sound.wake(); sound.press(); fn(); }; };
function smallButton() {
  const b = $('b-small'), home = state === 'title'; b.classList.toggle('home', home); b.setAttribute('aria-label', home ? (sound.on ? 'Sound on' : 'Sound off') : 'Back');
  if (home) b.setAttribute('aria-pressed', sound.on); else b.removeAttribute('aria-pressed');
  A.slab(b, home ? (sound.on ? '#ff8a3c' : '#8c7f95') : state === 'tray' ? '#0c8a8f' : '#ff8a3c', (c, w, h) => A.icon(c, home ? (sound.on ? 'loud' : 'quiet') : 'back', w / 2, h / 2, 20, C.cream), { r: 36, stitch: false });
  b.onclick = () => { if (state === 'title') { sound.toggle(); sound.press(); smallButton(); return; } sound.press(); if (state === 'tray') go('title'); else if (state === 'rest') { streak = []; go('title'); } else { page = Math.max(0, pages.findIndex(p => p.includes(S.ch))); go('tray'); } };
}
const say = (el, t) => { el.querySelector('span').textContent = t; };
function miniLetters(c, text, x, y, h, col, w, hh) { let ox = x; const k = h / 100; const paths = []; for (const ch of text) { const st = strokesOf(ch); for (const s of st) paths.push(A.even(s.pts.map(p => [ox + p[0] * k, y + p[1] * k]), 3)); ox += (J.letters[ch].width + 12) * k; } A.clayLine(c, paths, h * .165, col, w, hh); }
const wide = (text, h) => [...text].reduce((s, ch) => s + (J.letters[ch].width + 12) * h / 100, -18 * h / 100);
function titleButtons() {
  say($('b-play'), W0.play); say($('b-letters'), W0.letters); say($('b-hand'), left ? W0.left : W0.right);
  A.slab($('b-play'), '#e2432f', (c, w, h) => A.icon(c, 'play', w * .25, h * .5, h * .27, C.cream), { r: 56 });
  A.slab($('b-letters'), '#0c8a8f', (c, w, h) => { const z = h * .32, t = 'Abc'; miniLetters(c, t, (w - wide(t, z)) / 2, h * .17, z, C.cream, w, h); });
  A.slab($('b-hand'), '#8a3a8c', (c, w, h) => { const l = A.hand(h * .215, C.cream, '#ff8a3c'); c.save(); c.translate(w / 2, h * .345); c.scale(left ? -1 : 1, 1); A.put(c, l, -l.w / 2, -l.h / 2); c.restore(); });
  $('b-hand').setAttribute('aria-label', left ? W0.left : W0.right);
}
press($('b-play'), () => { streak = []; open(ORDER.includes(J.start) ? J.start : ORDER[0]); }); press($('b-letters'), () => { page = 0; go('tray'); });
press($('b-hand'), () => { left = !left; store.set('left', left); for (const k of KIND) delete art.grounds[k]; titleButtons(); });
press($('b-rest'), () => { streak = []; go('title'); }); press($('b-more'), more);
function restButtons() { $('rest').querySelector('p').textContent = W0.five; say($('b-rest'), W0.rest); say($('b-more'), W0.more); A.slab($('b-rest'), '#8a3a8c', (c, w, h) => A.icon(c, 'moon', w / 2, h * .37, h * .2, C.cream)); A.slab($('b-more'), '#e2432f', (c, w, h) => A.icon(c, 'next', w / 2, h * .37, h * .2, C.cream)); }
let pages = [];
function makePages() { pages = []; for (const re of [/[A-Z]/g, /[a-z]/g, /[0-9]/g]) { const set = ORDER.match(re) || []; for (let i = 0; i < set.length; i += 10) pages.push(set.slice(i, i + 10).join('')); } }
makePages();
function trayButtons() {
  const tray = $('tray'); tray.replaceChildren(); page = (page + pages.length) % pages.length; const list = pages[page], bw = W * .185, bh = H * .205, gx = (W * .84 - bw * 4) / 3, y0 = H * .86 - bh * 3 - H * .018 * 2 - 2, cell = (n) => [W * .08 + (n % 4) * (bw + gx), y0 + (n / 4 | 0) * (bh + H * .018)];
  const add = (n, label, colour, draw, fn, o) => { const b = document.createElement('button'), [x, y] = cell(n); b.setAttribute('aria-label', label); b.style.left = x + 'px'; b.style.top = y + 'px'; tray.append(b); A.slab(b, colour, draw, o); press(b, fn); };
  [...list].forEach((ch, i) => { const n = i < 8 ? i : i + 1; add(n, ch, C.tiles[(i + page) % C.tiles.length], (c, w, h) => { const L = J.letters[ch].strokes.flatMap(s => s.points), xs = L.map(p => p[0]), ys = L.map(p => p[1]), low = Math.max(...ys) > 104, z = Math.min(h * (low ? .50 : .62), w * .62 * 100 / Math.max(40, Math.max(...xs) - Math.min(...xs))), k = z / 100; miniLetters(c, ch, w / 2 - (Math.min(...xs) + Math.max(...xs)) / 2 * k, h * (low ? .13 : .19), z, C.cream, w, h); if (done.has(ch)) { const s = A.fullStar(15, C.goHere); A.put(c, s, w - 58, h - 58); } }, () => open(ch)); });
  add(8, 'Before', '#fff3da', (c, w, h) => A.icon(c, 'back', w / 2, h / 2, h * .24, '#ff8a3c'), () => { page--; trayButtons(); }, { texA: .35, thread: 'rgba(255,138,60,.7)' });
  add(11, 'More', '#fff3da', (c, w, h) => A.icon(c, 'next', w / 2, h / 2, h * .24, '#ff8a3c'), () => { page++; trayButtons(); }, { texA: .35, thread: 'rgba(255,138,60,.7)' });
}

// ---------- start ----------
function relayout() {
  const was = state, k = S; prepare(); now = performance.now(); old = null; restArt = null;
  if (was === 'title' || was === 'tray' || was === 'rest') go(was);
  else if (k) { setScene(k.ch, k.pass); if (was === 'trace') { for (let i = 0; i < k.i; i++) S.finished[i] = now - 2000; S.i = k.i; S.s = S.shown = S.laidAt = k.s / k.lens[k.i] * S.lens[k.i]; S.on = k.on; S.heading = dirAt(S.i, S.s); hook(); go('trace'); } else open(k.ch, k.pass, false); }
}
let sizeTimer; addEventListener('resize', () => { clearTimeout(sizeTimer); sizeTimer = setTimeout(relayout, 150); });

// ---------- PosePointer's shared Menu (the app works without it) ----------
function choose(kind, id) {
  chosen[kind] = id; store.set('presets', chosen); applyPresets(); makePages(); page = 0; titleArt = null;
  relayout();
}
const cycle = (kind, name) => { const ids = Object.keys(J.presets[kind]), next = ids[(ids.indexOf(chosen[kind]) + 1) % ids.length]; return { label: name + ': ' + J.presets[kind][chosen[kind]].label, run: () => choose(kind, next) }; };
const inLetter = () => S && (state === 'trace' || state === 'passdone' || state === 'reward');
window.posePointerPage = {
  get actions() {
    return [
      { label: 'Letters', run: () => { page = 0; go('tray'); } },
      ...(inLetter() ? [{ label: 'Start this letter again', run: () => open(S.ch, 1) }] : []),
      { label: 'Sound', on: () => sound.on, run: () => { sound.toggle(); if (state === 'title') smallButton(); } },
      ...Object.entries(J.presets.look).map(([id, l]) => ({ label: l.label, on: () => chosen.look === id, run: () => choose('look', id) })),
      cycle('path', 'Path'), cycle('size', 'Size'), cycle('letters', 'Set'),
    ];
  },
  leave: () => inLetter() && !S.complete && (S.pass > 1 || S.i > 0 || S.s > 0) ? `Your letter ${S.ch} is only partly traced.` : '',
};
// Leaving the page stops the drawing and the sound.
let gone = false; addEventListener('pagehide', () => { gone = true; sound.close(); });
addEventListener('pageshow', e => { if (e.persisted && gone) { gone = false; now = performance.now(); requestAnimationFrame(frame); } });
prepare();
const want = q.get('letter'), pass = clamp(parseInt(q.get('pass')) || 1, 1, 3);
if (want && J.letters[want]) open(want, pass, false); else go('title');
requestAnimationFrame(frame);
