// Balloon pop: move a hand, a finger or a mouse across the things in the air to cut them.
// A plain web page: it reads ordinary pointer events and presses, whether or not a button is down.
// The rules live here. What things look and sound like is chosen in looks.json and drawn in looks.js.
import * as snd from './sound.js';
import { clamp, mix, canvasOf, light, faded, keep, use, picture, reach, ground } from './looks.js';
const $ = id => document.getElementById(id), cv = $('c'), g = cv.getContext('2d', { alpha: false });
const { sin, cos, PI, min, max, hypot, atan2, random, floor, abs } = Math, TAU = PI * 2;
const rnd = (a, b) => a + random() * (b - a), pick = a => a[floor(random() * a.length)], some = ([a, b]) => floor(rnd(a, b + 1));
const pop = t => { t = clamp(t) - 1; return 1 + 2.7 * t * t * t + 1.7 * t * t; }, ease = t => 1 - (1 - clamp(t)) ** 3;
const ask = new URLSearchParams(location.search); // ?look= ?colors= ?seed= are for the checks
let seed = +ask.get('seed') || 0; const chance = () => seed ? (seed = (seed * 16807) % 2147483647) / 2147483647 : random(), between = (a, b) => a + chance() * (b - a); // the round's own luck, apart from the pictures' luck

// Eight things to cut, the same in every look. r = share of screen height from the middle to the edge
const THINGS = [{ r: .1325, size: 2 }, { r: .1145, size: 2 }, { r: .095, size: 1 }, { r: .0925, size: 1 }, { r: .1, size: 1 }, { r: .0875, size: 0 }, { r: .08, size: 0 }, { r: .0775, size: 0 }], BAD = { r: .0744, size: 1, bad: true };
// fruit pictures: h = share of screen height the whole fruit takes, tall = the fruit's height in its picture's own units
const FRUIT = { melon: { h: .265, juice: '#F0344B', tall: 2 }, melonbig: { h: .42, juice: '#F0344B', tall: 2 }, pineapple: { h: .3, juice: '#ffcf33', tall: 2.75 }, orange: { h: .19, juice: '#FF8A1F', tall: 2 }, apple: { h: .185, juice: '#ffe9a8', tall: 1.9 }, dragon: { h: .2, juice: '#FF3D8B', tall: 2.3 },
  lemon: { h: .175, juice: '#FFD43A', tall: 2.4 }, kiwi: { h: .16, juice: '#9ddc3c', tall: 2.2 }, plum: { h: .155, juice: '#c05be0', tall: 2 }, urchin: { h: .235, juice: '#4b2a78', tall: 3 } };
let W = 1, H = 1, U = 1, full = 1, scale = 1, q = 1, slower = false, bg, now = 0, state = 'load', since = 0, set, sheets, pics = {}, lookId, colorId, L, C;
let things = [], halves = [], bits = [], fx = [], stains = [], rest = [], words = [], score = 0, shown = 0, best = 0, left = 60, wave = 0, shake = 0, zoom = 0, lost = 0, back = 0, away = false, over = null, pressed = null; const heat = {};
const saved = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch {} return null; };
best = +saved('pop-best') || 0;

// ---------- pictures ----------
function size() {
  W = innerWidth; H = innerHeight; U = min(H, W * .92); full = min(devicePixelRatio || 1, 1600 / W, 900 / H, 1.6); use(L, C);
  sharp(); bg = ground(L.ground[colorId], W * full, H * full); layout(); ready();
}
function sharp() { scale = full * q; cv.width = Math.round(W * scale); cv.height = Math.round(H * scale); g.imageSmoothingQuality = 'medium'; } // cheap, so a slow machine can drop a step without a stop
function ready() { // every picture is made before the round, so none is made during it
  if (L.art === 'fruit') { for (const [n] of [...L.items, L.start, ...(C.outline ? [[L.bad]] : [])]) for (const p in sheets[n].parts) if (C.outline) edge(n, p); if (C.rim) for (const n of L.dark) edge(n, 'w'); for (const [n] of L.items) { drop(FRUIT[n].juice); if (C.stains) for (let k = 0; k < 3; k++) stainPic(FRUIT[n].juice, k); } }
  else { THINGS.forEach((t, i) => { art(L.items[i], t.r); if (L.art === 'paper') art(L.items[i], t.r, true); }); art([L.bad], BAD.r * 1.12); art(L.items[2], .19); if (L.art === 'paper') art(L.items[2], .19, true), art(L.start, .21, true); art(L.start, .21); for (const b of L.buttons) art(b, .135); for (const m of L.medals) art(m, .078); }
  glow('#ff2418', 1); glow('#ff5a30', 1); glow(C.blade[1], .7); glow('#ffe7a8', .8); glow('#ffd58a', .55); shade(); for (let i = 0; i < 10; i++) text(String(i), 0, -9 * H, U * .11, C.words, { align: 'left' });
}
const art = ([kind, col], r, behind) => picture(kind, col, r * U * full, H * full, behind);
const drop = col => keep('d' + col, () => { const c = canvasOf(64, 64), x = c.getContext('2d'), r = x.createRadialGradient(24, 22, 2, 32, 32, 30); r.addColorStop(0, light(col, .55)); r.addColorStop(.45, col); r.addColorStop(1, light(col, -.35)); x.fillStyle = r; x.beginPath(); x.arc(32, 32, 30, 0, TAU); x.fill(); x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.ellipse(22, 19, 7, 4.5, -.6, 0, TAU); x.fill(); x.fillStyle = 'rgba(255,255,255,.28)'; x.beginPath(); x.arc(41, 45, 5, 0, TAU); x.fill(); return c; });
const stainPic = (col, k) => keep('s' + col + k, () => { const c = canvasOf(320, 380), x = c.getContext('2d'); let s = 31 + k * 977; const R = (a, b) => a + (b - a) * ((s = (s * 16807) % 2147483647) / 2147483647); x.fillStyle = col; const dot = (a, b, r) => { x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); };
  const arms = Array.from({ length: 11 }, (_, i) => [i / 11 * TAU + R(-.2, .2), R(.1, 1) ** 1.6, R(.1, .19)]), P = []; for (let i = 0; i < 180; i++) { const a = i / 180 * TAU; let r = 58 + 9 * sin(a * 3 + k); for (const [b, l, w] of arms) { let d = abs(a - b); d = min(d, TAU - d); r += (18 + 62 * l) * Math.exp(-((d / w) ** 2)); } P.push([160 + r * cos(a), 150 + r * sin(a)]); }
  x.beginPath(); P.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...p)); x.fill(); for (const [a, l] of arms) { const d = 84 + 62 * l; dot(160 + d * cos(a), 150 + d * sin(a), 6 + 7 * l); if (l > .4) dot(160 + (d + 21) * cos(a + .05), 150 + (d + 21) * sin(a + .05), 3.5); } for (let i = 0; i < 9; i++) { const a = R(0, TAU), d = R(105, 150); dot(160 + d * cos(a), 150 + d * sin(a), R(2, 6)); }
  for (const [px, l, w] of [[128, 95, 8], [168, 140, 10], [199, 66, 7]]) { x.beginPath(); x.moveTo(px - w * 2.4, 178); x.quadraticCurveTo(px - w / 2, 192, px - w / 2, 214); x.lineTo(px - w / 2, 170 + l); x.lineTo(px + w / 2, 170 + l); x.lineTo(px + w / 2, 214); x.quadraticCurveTo(px + w / 2, 192, px + w * 2.4, 178); x.fill(); dot(px, 170 + l, w * .85); }
  x.globalCompositeOperation = 'source-atop'; let r = x.createRadialGradient(150, 135, 10, 160, 150, 95); r.addColorStop(0, 'rgba(0,16,20,.38)'); r.addColorStop(.75, 'rgba(0,16,20,.12)'); r.addColorStop(1, 'rgba(255,255,255,.22)'); x.fillStyle = r; x.fillRect(0, 0, 320, 380); return c; });
const shade = () => keep('shade', () => { const c = canvasOf(128, 128), x = c.getContext('2d'), z = C.glow ? '2,12,15' : '90,60,20', k = C.glow ? 1 : .6, r = x.createRadialGradient(64, 64, 8, 64, 64, 63); r.addColorStop(0, `rgba(${z},${.62 * k})`); r.addColorStop(.55, `rgba(${z},${.42 * k})`); r.addColorStop(1, `rgba(${z},0)`); x.fillStyle = r; x.fillRect(0, 0, 128, 128); return c; });
const glow = (col, k = 1) => keep('g' + col + k, () => { const c = canvasOf(128, 128), x = c.getContext('2d'), r = x.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, faded(col, k)); r.addColorStop(.5, faded(col, k * .45)); r.addColorStop(1, faded(col, 0)); x.fillStyle = r; x.fillRect(0, 0, 128, 128); return c; });
function shine(col, k, x, y, r) { if (!C.glow) return; g.globalCompositeOperation = 'lighter'; g.drawImage(glow(col, k), x - r, y - r, r * 2, r * 2); g.globalCompositeOperation = 'source-over'; }
// The outline of a fruit's every turning picture, at half size: all round for the day and calm sets, a thin lit rim for dark fruit at night
const EDGE = 1.3, edge = (name, part) => keep('e' + name + part, () => { const s = sheets[name], p = s.parts[part], n = Math.ceil(pics[name + part].width / p.cols * EDGE / 2), c = canvasOf(p.cols * n, Math.ceil(p.n / p.cols) * n), x = c.getContext('2d'), d = s.ext * 2 * FRUIT[name].h * U / FRUIT[name].tall, k = n / (d * EDGE), P = pics[name + part], z = P.width / p.cols;
  const lay = (col, w, dirs) => { const t = canvasOf(c.width, c.height), y = t.getContext('2d'); for (let i = 0; i < p.n; i++) for (const a of dirs) { const X = i % p.cols * n, Y = floor(i / p.cols) * n, m = (n - n / EDGE) / 2; y.drawImage(P, i % p.cols * z, floor(i / p.cols) * z, z, z, X + m + w * H * k * cos(a), Y + m + w * H * k * sin(a), n / EDGE, n / EDGE); } y.globalCompositeOperation = 'source-in'; y.fillStyle = col; y.fillRect(0, 0, t.width, t.height); x.drawImage(t, 0, 0); };
  const all = Array.from({ length: 14 }, (_, i) => i / 14 * TAU); if (C.outline) { const [col, w, inner, iw = 0] = C.outline, bad = name === L.bad; lay(bad ? C.danger : col, w + iw, all); if (inner) lay(inner, bad ? w * .75 : iw, all); if (bad && inner) lay(C.danger, iw * 1.5, all); } else lay(C.rim, .006, [PI * 1.25, PI * 1.1, PI * 1.4]); return c; });
// turn runs from 0 to 1 through the turning pictures. Two neighbours are mixed, so the turn never steps. unit = how big one picture unit is on screen
function sprite(name, part, turn, x, y, unit, angle = 0, alpha = 1) {
  const s = sheets[name], p = s.parts[part], P = pics[name + part], z = P.width / p.cols, t = clamp(turn) * (p.n - 1), i = min(p.n - 1, floor(t)), f = t - i, d = s.ext * 2 * unit, rim = C.outline || C.rim && part === 'w' && L.dark.includes(name) ? edge(name, part) : 0;
  g.save(); const a = g.globalAlpha * alpha; g.translate(x, y); if (angle) g.rotate(angle); g.globalAlpha = a;
  const cell = (S, n, i, d) => g.drawImage(S, i % p.cols * n, floor(i / p.cols) * n, n, n, -d / 2, -d / 2, d, d);
  if (rim) cell(rim, rim.width / p.cols, Math.round(t), d * EDGE); cell(P, z, i, d); if (f > .04 && i < p.n - 1) { g.globalAlpha = a * f; cell(P, z, i + 1, d); } g.restore();
}
function stamp(pic, x, y, r, angle = 0, alpha = 1, sx = 1, sy = 1) { const d = r * reach; g.save(); g.globalAlpha *= alpha; g.translate(x, y); if (angle) g.rotate(angle); if (sx !== 1 || sy !== 1) g.scale(sx, sy); g.drawImage(pic, -d, -d, d * 2, d * 2); g.restore(); }
function shadow(x, y, r, high) { if (L.art !== 'fruit' || C.scraps > 1) return; const k = 1 - .35 * high, d = r * (.32 + .5 * high), a = g.globalAlpha; g.globalAlpha = a * (.95 - .35 * high); g.drawImage(shade(), x + d - r * 1.25 * k, y + d - r * 1.15 * k, r * 2.5 * k, r * 2.3 * k); g.globalAlpha = a; }
function text(s, x, y, h, col, { align = 'center', tilt = 0, k = 1, a = 1, edge = C.wordEdge } = {}) { // each word is drawn once and then reused
  if (a <= 0) return; const px = h / .72, pic = keep('t' + s + h.toFixed(1) + col + edge, () => { // letters fill about 72% of the font size
    const m = canvasOf(1, 1).getContext('2d'); m.font = `${px}px Lilita, sans-serif`; const w = m.measureText(s).width, c = canvasOf((w + h * .5) * full, h * 1.7 * full), z = c.getContext('2d'); z.scale(full, full); z.translate(h * .25, h * .85); z.font = m.font; z.lineJoin = 'round'; z.lineWidth = h * .2; z.strokeStyle = edge; if (C.glow) z.strokeText(s, 0, h / 2 + h * .05); z.strokeText(s, 0, h / 2);
    if (C.glow || col === '#ffffff' && C.spin) { const f = z.createLinearGradient(0, -h / 2, 0, h / 2); f.addColorStop(0, '#fff'); f.addColorStop(.42, col); f.addColorStop(1, light(col, -.12)); z.fillStyle = f; } else z.fillStyle = col; z.fillText(s, 0, h / 2); c.w = w; return c; });
  g.save(); g.globalAlpha *= a; g.translate(x, y); if (tilt) g.rotate(tilt); if (k !== 1) g.scale(k, k); g.drawImage(pic, -h * .25 - (align === 'center' ? pic.w / 2 : align === 'right' ? pic.w : 0), -h * .85, pic.width / full, pic.height / full); g.restore();
}
function palm(x, y, h, tilt = 0, a = 1) { // a drawn open hand
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(tilt); g.scale(h / 200, h / 200); const p = new Path2D(); p.roundRect(-46, -12, 96, 104, 40);
  for (const [fx1, fy, r, l] of [[-33, 6, -.17, 92], [-8, 0, -.04, 106], [17, 2, .09, 98], [40, 14, .24, 76]]) { const f = new Path2D(); f.roundRect(-12, -l, 24, l + 22, 12); p.addPath(f, new DOMMatrix().translate(fx1, fy).rotate(r * 180 / PI)); }
  const t = new Path2D(); t.roundRect(-13, -72, 26, 96, 13); p.addPath(t, new DOMMatrix().translate(-34, 62).rotate(-52));
  g.lineJoin = 'round'; g.lineWidth = 15; g.strokeStyle = C.outline && C.spin ? C.outline[0] : '#0a2025'; g.stroke(p); g.fillStyle = '#fff4dc'; g.fill(p); g.restore();
}

// ---------- hands, fingers and mouse ----------
// The trail travels from the last reading to the new one in the time between them (70 ms at most), so it moves on every screen
// picture, on the fingertip PosePointer draws. Things are cut along the trail as it is drawn, so the split, the score and the
// sound come when the eye sees the blade arrive. Whether a hand is cutting or resting is still decided on the raw readings.
const blades = new Map(), GLIDE = 70;
function moved(e) {
  const t = performance.now(), b = blades.get(e.pointerId) || { pts: [], speed: 0, chain: 0, cutAt: 0, type: e.pointerType, trail: [], at: 0, rate: 0, wall: t, id: e.pointerId };
  const p = { x: e.clientX, y: e.clientY, t }, last = b.pts.at(-1); if (e.detail === 1 && !b.held) { b.rate = Infinity; b.wall = min(b.wall, t - 1); glide(b, t); } b.held = e.detail === 1; b.mouse = e.isTrusted && e.pointerType === 'mouse'; // PosePointer tells the last place again while the camera has lost the hand: the swing stays open, but nothing is cut there, and what was swung before that finishes at once, so nothing that flies in later meets it
  if (last && t - last.t < 260 && t > last.t) {
    const d = hypot(p.x - last.x, p.y - last.y) / H, dt = max(.008, (t - last.t) / 1000); b.speed = mix(b.speed, d / dt, .75);
    const from = b.pts.find(o => t - o.t < 140) || last, far = hypot(p.x - from.x, p.y - from.y) / H; // a tremble goes nowhere; a slow arm across the screen in 3 seconds still cuts
    p.cuts = !b.held && (!!L.touch || b.speed > .4 && far > .045); p.ends = !p.cuts && !b.held && b.speed < .28;
    const gap = clamp(t - last.t, 8, GLIDE), k = min(1, gap / (last.gap || gap), hypot(p.x - last.x, p.y - last.y) / (hypot(last.dx, last.dy) || 1)); p.gap = gap; p.dx = p.x - last.x; p.dy = p.y - last.y; p.sx = (last.dx || 0) * k; p.sy = (last.dy || 0) * k; glide(b, t); // first catch up to this moment, as PosePointer's drawn hand does, so the trail stays on the fingertip; the curve leaves in the direction it arrived
    b.pts.push(p); b.rate = (b.pts.length - 1 - b.at) / gap;
  } else { b.pts = [{ ...p, dx: 0, dy: 0 }]; b.speed = 0; b.trail = []; b.at = 0; b.rate = 0; b.wall = t; endSwipe(b); }
  b.seen = t; while (b.pts.length > 40) { b.pts.shift(); b.at--; } blades.set(e.pointerId, b);
  away = false; if (lost && !back) { if (now - lost < BLINK) lost = 0; else back = now; }
}
function along(b, u) { const i = clamp(Math.ceil(u), 0, b.pts.length - 1), c = b.pts[i]; if (!i || u >= i) return [c.x, c.y]; const a = b.pts[i - 1], t = u - i + 1, t2 = t * t, t3 = t2 * t, h = (p, m, q, n) => (2 * t3 - 3 * t2 + 1) * p + (t3 - 2 * t2 + t) * m + (3 * t2 - 2 * t3) * q + (t3 - t2) * n; return [h(a.x, c.sx, c.x, c.dx), h(a.y, c.sy, c.y, c.dy)]; }
function glide(b, t) { const ms = t - b.wall; if (!(ms > 0)) return; b.wall = t; const end = b.pts.length - 1, to = b.mouse ? end : min(end, max(0, b.at) + b.rate * ms), n = Math.ceil(clamp((to - b.at) * 9, 1, 14)); for (let i = 1; i <= n; i++) { const u = mix(b.at, to, i / n), [x, y] = along(b, u), a = b.trail.at(-1) || b.pts[0], p = b.pts[Math.ceil(u - 1e-6)] || {}; if (p.cuts && b.at < end) slice(b, a, { x, y }, u >= end); else if (p.ends) endSwipe(b); b.trail.push({ x, y, t: t - ms * (1 - i / n) }); } b.at = to; while (b.trail.length > 1 && t - b.trail[0].t > (L.trail || 150)) b.trail.shift(); }
const resting = (b, t) => !b.held && !b.mouse && t - b.seen < 400; // a hand that lies still pops what flies into it, only while it is really there. PosePointer tells a hand's place again and again; a real mouse that stopped says nothing, so it pops only what it moves over, and its trail arrives at once
const BLINK = .4; // tracking that drops out for a moment: the round only slows, and nothing is said
function gone(e, left) { const b = blades.get(e.pointerId); if (b) { glide(b, b.wall + 999); endSwipe(b); } // a finger that lifts early still finishes its cut
  blades.delete(e.pointerId); if (left && ![...blades.values()].some(o => performance.now() - o.seen < 3000) && !away) { away = true; back = 0; if (state === 'play') lost ||= now; } } // gone again before the round went on: the one-second wait starts over. Gone during 3-2-1: the round waits as it opens
addEventListener('pointermove', moved); addEventListener('pointerdown', e => { snd.wake(); blades.delete(e.pointerId); moved(e); });
addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') gone(e, false); }); addEventListener('pointercancel', e => gone(e, true));
document.documentElement.addEventListener('pointerleave', e => gone(e, e.pointerType !== 'touch'));
function endSwipe(b) { b.chain = 0; }
function slice(b, a, c, stops) {
  if (state !== 'play' || lost || b.type !== 'touch' && performance.now() - b.seen > 400) return; // a mouse left lying pops nothing
  const dx = c.x - a.x, dy = c.y - a.y, len = dx * dx + dy * dy || 1, hits = []; if (len > 4 || b.way === undefined) b.way = atan2(dy, dx);
  for (const f of things) if (!f.cut) { const t = clamp(((f.x - a.x) * dx + (f.y - a.y) * dy) / len), d = hypot(a.x + dx * t - f.x, a.y + dy * t - f.y); if (d < f.r * (f.bad ? .8 : L.touch ? 1.08 : t < 1 || stops ? 1.3 : .9) && f.y < H * .84) hits.push([t, f]); }
  hits.sort((x, y) => x[0] - y[0]); for (const [, f] of hits) hit(b, f, b.way, min(3, b.speed));
}
function hit(b, f, angle, speed) {
  f.cut = true; if (f.seen) target(f, 'hit', { pointer: b.id }); const leftward = abs(angle) > PI / 2; if (angle > PI / 2) angle -= PI; if (angle < -PI / 2) angle += PI;
  if (f.bad) { score = max(0, score - 10); snd.urchin(C.cutLevel); shake = C.shake ? .2 : 0; endSwipe(b); spoil(f); words.push({ s: '-10', x: f.x, y: max(f.y, H * .3), h: .1, c: C.danger, t: now, life: 1.1 }); return; }
  if (now - b.cutAt > .5) b.chain = 0; b.cutAt = now; b.chain++; score++; snd.cut(L.cut, THINGS[f.i].size, b.chain - 1, C.cutLevel);
  if (b.chain >= 3) { score += b.chain; snd.combo(b.chain, C.cutLevel * (C.music ? 1 : .5)); zoom = C.shake ? 1 : 0; words = words.filter(w => w.b !== b && w.s !== '-10'); words.push({ s: b.chain + ' IN ONE!', x: clamp(f.x, W * .28, W * .72), y: clamp(f.y - f.r * 1.5, H * .34, H * .7), h: .11, c: C.words, t: now + .02, life: 1.3, tilt: C.shake ? -.105 : 0, b }); }
  if (b.chain < 3) words.push({ s: '+1', x: f.x + f.r * .9, y: f.y - f.r * .7, h: .065, c: C.plain, t: now, life: .75, b });
  burstAt(f, L.items[f.i], angle, speed, leftward);
}
const budget = n => C.scraps > 1 ? min(n, C.scraps) : n;
function scrap(k, f, a, v, o) { bits.push({ k, x: f.x + (o.dx || 0), y: f.y + (o.dy || 0), vx: cos(a) * v * U + f.vx * .3, vy: sin(a) * v * U, a: rnd(0, TAU), va: rnd(-9, 9), flip: rnd(0, TAU), t: now, life: 1, ...o }); if (bits.length > 170) bits.shift(); }
const spare = []; // paper halves are cut once, along the real swipe, into canvases that are used again and again
function halfPic(thing, r, s, cut) {
  return [false, true].map(back => { const P = art(thing, r / U, back), n = P.width, c = spare.pop() || canvasOf(1, 1), x = c.getContext('2d'); if (c.width !== n) c.width = c.height = n; else { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, n, n); }
    x.save(); x.translate(n / 2, n / 2); x.rotate(cut); x.beginPath(); x.rect(-n, s > 0 ? -n : 0, n * 2, n); x.clip(); x.rotate(-cut); x.drawImage(P, -n / 2, -n / 2); x.rotate(cut); x.globalCompositeOperation = 'source-atop'; x.lineWidth = (C.outline && !C.spin ? .028 : .012) * H * full; x.strokeStyle = C.spin ? '#fffaf0' : C.outline[0]; x.beginPath(); x.moveTo(-n, 0); x.lineTo(n, 0); x.stroke(); x.restore(); return c; });
}
function burstAt(f, thing, angle, speed, back = random() < .5) { // everything that happens to one cut thing. Nothing else on screen stops for it
  const n = { x: sin(angle), y: -cos(angle) }, c = { x: cos(angle), y: sin(angle) }, v = U * .24, B = L.burst, kind = thing[0], col = L.art === 'fruit' ? FRUIT[kind].juice : C.paint[thing[1]], way = back ? PI : 0;
  if (L.art !== 'balloon') for (const s of [1, -1]) halves.push({ thing, part: s > 0 ? 'a' : 'b', s, cut: angle - (f.tilt || 0), x: f.x + n.x * s * f.r * .06, y: f.y + n.y * s * f.r * .06, vx: f.vx * .5 + n.x * s * v * rnd(.8, 1.15) + c.x * v * .35, vy: f.vy * .35 + n.y * s * v - v * .45, pics: L.art === 'paper' ? halfPic(thing, f.r, s, angle - (f.tilt || 0)) : 0, a: L.art === 'fruit' ? (C.spin ? angle : angle * .6) : f.tilt || 0, va: C.spin ? s * rnd(.3, 1.1) : 0, age: 0, spin: rnd(.85, 1.15), sway: rnd(0, TAU), unit: f.unit, r: f.r });
  else { fx.push({ k: 'tear', thing, x: f.x, y: f.y, r: f.r, a: angle, tilt: f.tilt || 0, t: now });
    const m = budget(some(B.rubber)); for (let i = 0; i < m; i++) { const s = i % 2 ? 1 : -1, e = rnd(-.8, .8), a = atan2(n.y * s, n.x * s) + e * .9; scrap('rubber', f, a, rnd(.75, 1.35), { dx: c.x * e * f.r * .7 + n.x * s * f.r * .35, dy: c.y * e * f.r * .7 + n.y * s * f.r * .35, c: col, r: f.r * rnd(.3, .48), life: rnd(.95, 1.35), curl: rnd(.6, 1.1) * pick([-1, 1]), light: true }); }
    const d = C.scraps > 1 ? 0 : some(B.dots); for (let i = 0; i < d; i++) scrap('dot', f, angle + way + (i % 3 ? rnd(-.8, .8) : rnd(0, TAU)), rnd(.35, 1.2), { c: pick(Object.values(C.paint)), r: U * rnd(.008, .013), life: rnd(.8, 1.3), light: true }); if (B.string && C.scraps === 1) scrap('string', f, PI / 2, .1, { dy: f.r * 1.05, r: f.r * .42, life: .9, va: 0, a: 0 }); }
  fx.push({ k: 'ring', x: f.x, y: f.y, r: f.r, c: col, t: now, rays: B.rays && C.rays ? Array.from({ length: B.rays }, (_, i) => [i / B.rays * TAU + rnd(-.2, .2), rnd(2.4, 3.5), rnd(.13, .2)]) : [] });
  if (B.blobs) { const m = budget(some(B.blobs)); for (let i = 0; i < m; i++) { const fat = i < 5; scrap('drop', f, i % 5 || m < 9 ? angle + way + rnd(-.6, .6) : rnd(0, TAU), rnd(.55, 1.45) * (.8 + speed * .3) * .75, { r: U * (fat ? rnd(.021, .025) : rnd(.012, .018)), p: drop(col), life: rnd(.7, 1.05), up: .22 }); } }
  if (B.bits) { const m = budget(some(B.bits)); for (let i = 0; i < m; i++) scrap(i % 2 ? 'corner' : 'strip', f, angle + way + (i % 4 ? rnd(-.7, .7) : rnd(0, TAU)), rnd(.4, 1.25), { c: i % 3 ? col : light(col, .7), r: U * rnd(.012, .021), life: C.scraps > 1 ? .8 : 9, light: true, lands: C.scraps === 1 }); }
  if (B.stain && C.stains) { stains.push({ p: stainPic(col, floor(random() * 3)), x: f.x + f.r * .2, y: f.y + f.r * .2, s: f.r * rnd(3.4, 4.2), a: rnd(-.35, .35), t: now }); if (stains.length > 10) stains.shift(); }
}
function spoil(f) { // the spiky one was touched
  const kind = L.bad, m = budget(kind === 'urchin' ? 16 : 14); fx.push({ k: kind, x: f.x, y: f.y, r: f.r, tilt: f.tilt, t: now, c: { urchin: '#1c0f30', cactus: '#5a3a22', burst: '#6d7378' }[kind] });
  for (let i = 0; i < m; i++) kind === 'urchin' ? scrap('drop', f, rnd(0, TAU), rnd(.5, 1.1), { r: U * rnd(.012, .018), p: drop('#4b2a78'), up: .22 }) : kind === 'cactus' ? scrap(i % 3 ? 'needle' : 'corner', f, i / m * TAU, rnd(.7, 1.2), { r: U * (i % 3 ? .03 : .02), c: i % 3 ? '#fff3d0' : '#c25a28', life: .9 }) : scrap('needle', f, i / m * TAU, rnd(.2, .5), { r: U * .035, c: C.glow ? '#3a3648' : C.outline[0], life: .8, light: true });
}

// ---------- what a movement report needs ----------
// One plain message to the page around the game for each thing that appears, is touched or gets away. Nothing here knows about hands. Alone, the game says nothing.
let serial = 0; const tell = m => { if (parent !== window) try { parent.postMessage({ at: performance.timeOrigin + performance.now(), ...m }, location.origin); } catch {} };
const target = (f, what, more) => tell({ type: 'game-target', id: f.id, what, x: +(f.x / W).toFixed(4), y: +(f.y / H).toFixed(4), r: +(f.r / H).toFixed(4), ...(f.bad && { avoid: true }), ...more });

// ---------- the round ----------
function toss(i, { x, high, slow = 1, delay = 0 } = {}) {
  const T = i < 0 ? BAD : THINGS[i], r = T.r * U, G = H * 1.02 * slow, top = H * (high ?? between(.25, .55)), from = H + r * 1.7, vy = -Math.sqrt(2 * G * (from - top));
  const x0 = x ?? between(.15, .85) * W, air = -vy / G * 2, x1 = clamp(x0 + (x0 < W / 2 ? 1 : -1) * between(0, .24) * W, W * .14, W * .86), s = pick([-1, 1]);
  const name = i < 0 ? L.bad : L.items[i][0], F = FRUIT[name]; things.push({ id: ++serial, i, bad: i < 0, name, x: x0, y: from, x0, y0: from, v0: vy, vx: (x1 - x0) / air, vy, G, r, age: 0, t: now + delay, unit: F ? F.h * U / F.tall : r, turn: .5, s, turns: rnd(.75, .95) * s, air, tilt: 0, lean: rnd(.25, .5) * pick([-1, 1]), sway: rnd(0, TAU) });
}
const lane = (i, n) => W * (.17 + .66 * (i + .5) / n + between(-.03, .03));
function waves(t) { // t = seconds since the round began
  if (now < wave) return; const up = things.filter(f => !f.cut).length;
  if (t < 5) { if (!up) toss(floor(chance() * 2), { x: W * [.38, .5, .62][floor(chance() * 3)], high: .34, slow: .62 }); wave = now + .35; return; }
  const [n, gap] = t < 18 ? [2 + floor(chance() * 2), 1.75] : t < 33 ? [4, 1.8] : t < 41 ? [7, 2.05] : t < 49 ? [3, 1.8] : [6, 1.7];
  const k = min(n, 7 - up); if (k <= 0) { wave = now + .2; return; } if (t > 58.6) return;
  const spots = Array.from({ length: k }, (_, i) => [chance(), i]).sort((a, b) => a[0] - b[0]).map(a => a[1]), bad = t > 9 && chance() < .42 ? floor(chance() * k) : -1; let large = 0;
  spots.forEach((s, j) => { let i = j === bad ? -1 : floor(chance() * 8); if ((i === 0 || i === 1) && ++large > 2) i = 2; toss(i, { x: lane(s, k), delay: j * (n > 5 ? .07 : .13), high: between(.2, .36) }); }); wave = now + gap;
}
function go(s) { state = s; since = now; over = null; pressed = null; lost = 0; back = 0; layout(); }
const tune = k => snd.musicOn(k * C.music);
function begin() { snd.wake(); tune(.32); things = []; halves = halves.filter(h => h.age < 1); rest = []; score = shown = 0; left = 60; wave = 0; go('count'); }
function finish() { snd.hum(false); tell({ type: 'game-round', what: 'end', score }); if (score > best) { best = score; saved('pop-best', best); } things = []; go('result'); }

const B = { play: { on: 'title', x: .5, y: .53, w: .42 }, look: { on: 'title', x: .13, y: .8, w: .2 }, colors: { on: 'title', x: .87, y: .8, w: .2 }, again: { on: 'result', x: .19, y: .7, w: .27 }, home: { on: 'result', x: .81, y: .7, w: .27 } };
function layout() { for (const k in B) { const b = B[k], e = $(k), d = U * b.w; e.hidden = b.on !== state; b.cx = W * b.x; b.cy = H * b.y; b.d = d; Object.assign(e.style, { left: b.cx + 'px', top: b.cy + 'px', width: d + 'px', height: d + 'px' }); } }
const next = (list, id) => { const k = Object.keys(list); return k[(k.indexOf(id) + 1) % k.length]; };
for (const k in B) { const e = $(k);
  e.addEventListener('pointerenter', () => { over = k; }); e.addEventListener('pointerleave', () => { if (over === k) over = null; });
  e.addEventListener('click', () => { if (now - since < .6 || pressed) return; snd.wake(); snd.clack(); const at = B[k];
    if (k === 'look' || k === 'colors') { wear(k === 'look' ? next(set.looks, lookId) : lookId, k === 'colors' ? next(set.colors, colorId) : colorId, true); return; }
    pressed = k; if (k === 'play') { const f = { x: at.cx, y: at.cy, vx: 0, vy: -U * .1, unit: at.d / 2, r: at.d / 2 }; snd.cut(L.cut, 2, 0, C.cutLevel); burstAt(f, L.start, -.32, 1.5); begin(); }
    else setTimeout(() => k === 'again' ? begin() : go('title'), 160); }); }
async function wear(look, colors, keepIt) { // put on a look and a color set
  pressed = 'wear'; if (set.looks[look].art === 'fruit' && !sheets) await loadFruit(); lookId = look; colorId = colors; L = set.looks[look]; C = { ...set.colors[colors] }; if (keepIt) { saved('pop-look', look); saved('pop-colors', colors); }
  halves = []; bits = []; fx = []; stains = []; rest = []; words = []; document.body.style.background = C.ground[1]; size(); pressed = null; if (state === 'title') since = max(since, now - 1.2); heat.look = heat.colors = 0; tune(state === 'title' ? .32 : .5); $('look').setAttribute('aria-label', 'Look: ' + L.label); $('colors').setAttribute('aria-label', 'Colors: ' + C.label);
}

// ---------- one picture ----------
let prev = 0, cost = [], countShown = 0, ticked = 0;
function frame(ms) {
  requestAnimationFrame(frame); const raw = min(.05, (ms - prev) / 1000 || 0); prev = ms; const w0 = performance.now(); let dt = raw; now += raw;
  if (lost) { const t = now - raw - lost; dt *= clamp(1 - t / .5) * (back ? 0 : 1); if (dt === 0 || back) { // everything waits: shift the clocks of what is on screen
      const hold = raw - dt; for (const a of [things, bits, fx, stains, words]) for (const o of a) o.t += hold; wave += hold; } if (back && now - back > 1) { lost = 0; back = 0; } }
  update(dt, raw); draw(); g.setTransform(1, 0, 0, 1, 0, 0);
  cost.push(performance.now() - w0); if (cost.length >= 120) { const m = cost.sort((a, b) => a - b)[60]; cost = []; api.cost = m; if (m > 9 && q > .6) { q *= .75; sharp(); } }
}
function update(dt, raw) {
  let sp = 0; const t = performance.now(); for (const [id, b] of blades) { glide(b, t); if (t - b.seen > 90) b.speed *= .8; sp = max(sp, b.speed); if (b.speed < .2) endSwipe(b); if (t - b.seen > 6000 && b.type === 'touch') blades.delete(id); } snd.whoosh(lost ? 0 : sp * C.cutLevel);
  shake = max(0, shake - raw); zoom = max(0, zoom - raw * 3); for (const k in B) heat[k] = clamp((heat[k] || 0) + (over === k ? raw / .65 : -raw * 3));
  for (const f of things) if (now >= f.t) { const a = f.age += dt, k = a / f.air; f.x = f.x0 + f.vx * a; f.y = f.y0 + f.v0 * a + f.G * a * a / 2; f.vy = f.v0 + f.G * a; if (C.spin) { f.turn = .5 + f.turns * (k - .5); f.tilt = f.lean * (L.art === 'fruit' ? (k - .5) * 1.6 : sin(f.sway + a * 2.1)); } } // the path is worked out from the time in the air, so uneven pictures never bend it
  if (L.touch) for (const b of blades.values()) { const p = b.trail.at(-1); if (p && resting(b, t)) { slice(b, p, p, true); if (C.scraps === 1 && b.speed > .3 && !lost && now - (b.shed || 0) > .035) { b.shed = now; bits.push({ k: 'dot', x: p.x + rnd(-.012, .012) * U, y: p.y + rnd(-.012, .012) * U, vx: rnd(-.05, .05) * U, vy: rnd(-.05, .02) * U, a: 0, va: 0, flip: rnd(0, TAU), t: now, life: rnd(.5, .8), c: pick(Object.values(C.paint)), r: U * rnd(.005, .01), light: true }); } } } // a balloon pops on touch, even one that drifts into a resting hand
  for (const f of things) if (state === 'play' && !f.seen && !f.cut && f.y - f.r < H) { f.seen = true; target(f, 'shown'); }
  things = things.filter(f => { if (f.cut) return false; if (!(f.vy > 0 && f.y > H + f.r * 1.8)) return true; if (f.seen) target(f, 'missed'); return false; });
  for (const h of halves) { const s = dt * clamp(.12 + h.age / .1); h.age += dt; if (L.art === 'paper') { h.vy = min(h.vy + U * 1.25 * s, U * .62); h.vx *= 1 - 1.1 * s; h.x += (h.vx + (C.spin ? sin(h.sway + h.age * 4.6) * U * .17 * clamp(h.age * 2) : 0)) * s; h.y += h.vy * s; h.a += (h.va * .5 + (C.spin ? cos(h.sway + h.age * 4.6) * .9 : 0)) * s; } else { h.vy += U * 1.55 * s; h.x += h.vx * s; h.y += h.vy * s; h.a += h.va * s; } } halves = halves.filter(h => { if (h.y < H + h.r * 2.2) return true; if (h.pics) spare.push(...h.pics); return false; });
  for (const b of bits) { if (b.up) { b.vy -= U * b.up; b.up = 0; } if (b.light) { b.vx *= Math.exp(-3.4 * dt); b.vy += (U * .3 - b.vy) * (1 - Math.exp(-3.4 * dt)); b.x += (b.vx + sin(b.flip + (now - b.t) * 6) * U * .05) * dt; } else { b.vy += U * 1.9 * dt; b.vx *= 1 - 1.2 * dt; b.x += b.vx * dt; } b.y += b.vy * dt; if (C.spin) b.a += b.va * dt * (b.light ? .5 : 1);
    if (b.lands && b.y > H * (.955 + .03 * sin(b.flip))) { b.t = -99; rest.push({ ...b, squash: .55 }); if (rest.length > (L.burst.rest || 0)) rest.shift(); } } bits = bits.filter(b => now - b.t < b.life && b.y < H * 1.05);
  fx = fx.filter(e => now - e.t < .6); stains = stains.filter(s => now - s.t < 4); words = words.filter(w => now - w.t < w.life);
  if (state === 'count') { const n = floor((now - since - .45) / .8); if (n !== countShown && n >= 0 && n < 3) snd.count(n === 2, C.cutLevel); countShown = n; if (n >= 3) { go('play'); if (away) lost = now; tell({ type: 'game-round', what: 'start', score: 0 }); wave = now + .15; tune(.5); } }
  if (state === 'play' && !lost) { left -= dt; waves(60 - left); snd.hum(things.some(f => f.bad && now > f.t), C.cutLevel); if (left < 10 && Math.ceil(left) !== ticked) { ticked = Math.ceil(left); if (left > 0) snd.tick(C.cutLevel); } if (left <= 0 && !things.length && !halves.length || left < -1.6) finish(); }
  if (state === 'result') { const k = clamp((now - since - .5) / 1.3), v = Math.round(score * ease(k)); if (v !== shown) { shown = v; snd.tally(floor(k * 10), C.cutLevel); } }
  else shown = score;
}
// For the eye only: the trail that pops things, one point every 10 ms, with its corners rounded. The tip and the tail stay where they are.
function flowing(T) {
  const end = T.at(-1); if (T.length < 4) return T; let Q = [end]; for (let i = T.length - 1, t = end.t - 10; i > 0; i--) for (; t >= T[i - 1].t; t -= 10) { const a = T[i - 1], c = T[i], k = (t - a.t) / (c.t - a.t || 1); Q.unshift({ x: mix(a.x, c.x, k), y: mix(a.y, c.y, k), t }); }
  for (let pass = 0; pass < 2; pass++) Q = Q.map((q, i) => { const n = min(11, i, Q.length - 1 - i); let x = 0, y = 0; for (let j = i - n; j <= i + n; j++) { x += Q[j].x; y += Q[j].y; } return { x: x / (2 * n + 1), y: y / (2 * n + 1), t: q.t }; });
  return Q;
}
function ribbon(b) {
  if (blades.size > 1 && performance.now() - b.seen > 3000) return; // a mouse left lying on the page while a hand plays
  const Q = L.touch ? flowing(b.trail) : b.trail, tip = Q.at(-1); if (!tip) return; const life = L.trail || 150, quick = L.touch ? clamp(b.speed / .25) : clamp((b.speed - .25) / .6), [core, rim, out] = C.blade; shine(rim, .7, tip.x, tip.y, U * (.075 + .03 * quick));
  if (Q.length > 2 && quick > .05) { const t = performance.now(), shape = (wide, fill) => { const L = [], R = []; for (let i = 0; i < Q.length; i++) { const a = Q[max(0, i - 2)], c = Q[min(Q.length - 1, i + 2)], l = hypot(c.x - a.x, c.y - a.y) || 1, w = wide * clamp(1 - (t - Q[i].t) / life) ** (L.touch ? 1.25 : .8) * U * .5; L.push([Q[i].x - (c.y - a.y) / l * w, Q[i].y + (c.x - a.x) / l * w]); R.push([Q[i].x + (c.y - a.y) / l * w, Q[i].y - (c.x - a.x) / l * w]); }
      g.fillStyle = fill; g.beginPath(); L.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); R.reverse().forEach(p => g.lineTo(...p)); g.closePath(); g.fill(); g.beginPath(); g.arc(tip.x, tip.y, wide * U * .5 * clamp(1 - (t - tip.t) / life) ** .8, 0, TAU); g.fill(); };
    g.globalAlpha = quick; if (C.glow) { shape(.11, faded(rim, .15)); shape(.08, faded(rim, .25)); } if (out) shape(.076, out); shape(.06, rim); shape(.042, core); g.globalAlpha = 1; }
  const dot = (r, col) => { g.fillStyle = col; g.beginPath(); g.arc(tip.x, tip.y, U * r, 0, TAU); g.fill(); }; if (out) dot(.024, out); dot(.018, rim); dot(.012, core);
}
function drawBad(x, y, r, tilt) { // the pulse is part of the warning; the calm set keeps it steady
  const k = C.pulse ? .75 + .25 * sin(now * 5) : 1; if (C.glow) { const s = r * (2.05 + .1 * k), a = g.globalAlpha; g.globalAlpha = a * k; shine('#ff2418', 1, x, y, s); shine('#ff5a30', 1, x, y, s); g.globalAlpha = a; }
  if (L.art === 'fruit' && C.spin) { if (C.scraps === 1) { g.lineWidth = U * .006; g.strokeStyle = faded(C.danger, k); g.beginPath(); g.arc(x, y, r * 1.52, 0, TAU); g.stroke(); } sprite('urchin', 'w', .5 + tilt, x, y, FRUIT.urchin.h * U / 3, tilt); } else stamp(art([L.bad], BAD.r * 1.12), x, y, r * 1.12, tilt);
}
function drawThing(thing, x, y, r, { turn = .5, tilt = 0, alpha = 1, unit, part = 'w' } = {}) { if (L.art === 'fruit') sprite(thing[0], part, turn, x, y, unit ?? r, tilt, alpha); else stamp(art(thing, r / U), x, y, r, tilt, alpha, L.art === 'paper' && C.spin ? cos((turn - .5) * 1.7) : 1); }
function drawHalf(h) {
  if (L.art === 'fruit') { shadow(h.x, h.y, h.r * .8, .3); sprite(h.thing[0], h.part, C.spin ? h.age / .95 * h.spin : .3, h.x, h.y, h.unit, h.a); return; }
  const turn = C.spin ? h.age * 3.1 * h.spin : 0, face = cos(turn), d = h.r * reach, back = face < 0; g.save(); g.translate(h.x, h.y); g.rotate(h.a + h.cut); g.scale(1, max(.06, abs(face))); // a paper half turns over along its cut edge
  g.rotate(-h.cut); g.drawImage(h.pics[+back], -d, -d, d * 2, d * 2); g.restore();
}
function drawBit(b) {
  const t = (now - b.t) / b.life; g.save(); g.translate(b.x, b.y);
  if (b.k === 'drop') { const r = b.r * (1 - t ** 4), s = 1 + min(.22, hypot(b.vx, b.vy) / U * .16); g.rotate(atan2(b.vy, b.vx)); g.drawImage(b.p, -r * s, -r / s, r * 2 * s, r * 2 / s); g.restore(); return; }
  g.rotate(b.a); g.globalAlpha = b.lands ? 1 : clamp((1 - t) * 4); const flip = C.spin && !b.squash ? cos(b.flip + (now - b.t) * 8) : .7, line = C.outline;
  if (b.k === 'rubber') { const r = b.r * (1 - .2 * t), c = b.curl * (.55 + .45 * sin(b.flip + (now - b.t) * (C.spin ? 7 : 0))), w = r * .95; g.beginPath(); g.moveTo(-r, r * c * .7); g.quadraticCurveTo(-r * .2, -r * c * .75, r * 1.05, r * c * .45); g.lineTo(r * .62, r * c * .3 + w * .34); g.lineTo(r * .42, r * c * .12 + w * .3); g.lineTo(r * .16, r * c * .16 + w * .55); g.quadraticCurveTo(-r * .3, w * .3, -r, r * c * .7); g.closePath(); g.lineJoin = 'round'; if (line) { g.strokeStyle = line[0]; g.lineWidth = 1.5 * line[1] * H; g.stroke(); } g.fillStyle = b.c; g.fill(); if (C.spin) { g.lineWidth = r * .13; g.strokeStyle = light(b.c, .45); g.beginPath(); g.moveTo(-r * .7, r * c * .34); g.quadraticCurveTo(-r * .1, -r * c * .38, r * .72, r * c * .26); g.stroke(); } } // a torn scrap of rubber, curling and uncurling
  else if (b.k === 'string') { g.strokeStyle = line ? line[0] : 'rgba(255,246,216,.9)'; g.lineWidth = U * .004; g.beginPath(); for (let i = 0; i <= 10; i++) { const y = i / 10 * b.r * 1.6, x = sin(i * .9 + t * 9) * b.r * .16 * (1 - t * .4); g[i ? 'lineTo' : 'moveTo'](x, y); } g.stroke(); }
  else { g.scale(1, b.k === 'needle' ? 1 : max(.12, abs(flip))); g.beginPath(); const r = b.r; if (b.k === 'dot') g.arc(0, 0, r, 0, TAU); else if (b.k === 'corner') { g.moveTo(-r, r * .7); g.lineTo(r, r * .6); g.lineTo(r * .1, -r); g.closePath(); } else if (b.k === 'strip') g.rect(-r * 1.3, -r * .38, r * 2.6, r * .76); else { g.moveTo(-r, -r * .09); g.lineTo(r, 0); g.lineTo(-r, r * .09); g.closePath(); } if (line && b.k !== 'needle') { g.lineJoin = 'round'; g.strokeStyle = line[0]; g.lineWidth = U * .006; g.stroke(); } g.fillStyle = b.c; g.fill(); }
  g.restore();
}
function button(k, thing, label) {
  const b = B[k], down = pressed === k ? .94 : 1, up = over === k ? 1.04 : 1, inn = pop((now - since - (k === 'home' ? .35 : .25)) / .45), s = b.d / 2 * down * up * inn; if (inn <= 0) return;
  shadow(b.cx, b.cy, s, .25); if (over === k) shine('#ffe7a8', .8, b.cx, b.cy, s * 1.5); drawThing(thing, b.cx, b.cy, s, { part: thing[1], unit: s }); held(k, s * 1.14); text(label, b.cx, b.cy, U * .075 * down * up, '#ffffff', { k: inn, edge: '#10242c' });
}
const shellRing = window.parent !== window; // inside PosePointer the hand's own cursor shows the countdown
function held(k, r) { if (shellRing || !(heat[k] > .04)) return; const b = B[k]; g.lineCap = 'round'; for (const [w, col] of [[.02, C.wordEdge], [.011, C.words]]) { g.lineWidth = U * w; g.strokeStyle = col; g.beginPath(); g.arc(b.cx, b.cy, r, -PI / 2, -PI / 2 + TAU * heat[k]); g.stroke(); } } // how far the hold has come
function draw() {
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(bg, 0, 0, cv.width, cv.height); g.setTransform(scale, 0, 0, scale, 0, 0);
  if (shake > 0) g.translate(sin(now * 61) * W * .01 * shake / .2, cos(now * 47) * W * .006 * shake / .2); if (zoom > 0) { const z = 1 + .02 * zoom; g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-W / 2, -H / 2); }
  for (const b of rest) drawBit(b);
  for (const s of stains) { const t = now - s.t, k = pop(t / .16); g.save(); g.globalAlpha = .5 * clamp(1.6 - t / 2.5); g.translate(s.x, s.y); g.rotate(s.a); g.drawImage(s.p, -s.s / 2 * k, -s.s * .47 * k, s.s * k, s.s * 1.19 * k); g.restore(); }
  if (state === 'title') title();
  if (state === 'result') result();
  for (const f of things) if (now >= f.t) { shadow(f.x, f.y, f.r, clamp((H - f.y) / (H * .75))); if (f.bad) drawBad(f.x, f.y, f.r, f.tilt); else drawThing(L.items[f.i], f.x, f.y, f.r, f); }
  for (const e of fx) { const age = now - e.t; if (e.k === 'tear') { if (age < .035) { const d = e.r * reach; for (const s of [-1, 1]) { g.save(); g.translate(e.x - sin(e.a) * -s * e.r * .07, e.y + cos(e.a) * -s * e.r * .07); g.rotate(e.a); g.beginPath(); g.rect(-d, s > 0 ? -d : 0, d * 2, d); g.clip(); g.rotate(-e.a + e.tilt); g.drawImage(art(e.thing, e.r / U), -d, -d, d * 2, d * 2); g.restore(); } } continue; }
    if (e.k !== 'ring') { const k = age / .6; g.globalAlpha = .85 * (1 - k); g.fillStyle = e.c; const few = C.scraps > 1; if (few || L.art !== 'fruit') stamp2(e, k); if (!few) for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, d = e.r * (.4 + ease(k) * 1.1); g.beginPath(); g.arc(e.x + cos(a) * d, e.y + sin(a) * d, e.r * (.6 + (i % 3) * .13) * (1 - k * .4), 0, TAU); g.fill(); } g.globalAlpha = 1; continue; }
    const t = age / .26; if (t > 1) continue; g.save(); g.translate(e.x, e.y); if (C.glow) g.globalCompositeOperation = 'lighter';
    for (const [a, l, w] of e.rays) { const o = e.r * l * (.5 + .5 * ease(t * 1.6)), i = e.r * (.35 + .9 * t), z = e.r * w * (1 - t * .7), ray = g.createLinearGradient(i, 0, o, 0); if (o <= i) continue; ray.addColorStop(0, e.c); ray.addColorStop(.35, faded(e.c, .7)); ray.addColorStop(1, faded(e.c, 0)); g.save(); g.rotate(a); g.globalAlpha = 1 - t * t; g.fillStyle = ray; g.beginPath(); g.moveTo(i, -z); g.lineTo(o, 0); g.lineTo(i, z); g.fill(); g.restore(); }
    g.globalAlpha = .9 * (1 - t); g.lineWidth = U * .012 * (1 - t) + 1; g.strokeStyle = C.glow ? '#eaffff' : C.outline[0]; g.beginPath(); g.arc(0, 0, e.r * (.8 + ease(t)), 0, TAU); g.stroke(); g.restore(); }
  for (const h of halves) drawHalf(h);
  for (const b of bits) drawBit(b);
  if (!lost) for (const w of words) if (now >= w.t) { const t = (now - w.t) / w.life; text(w.s, w.x, w.y - U * .06 * ease(t), U * w.h, w.c, { k: pop(t * w.life / .22), a: clamp((1 - t) * 3.5), tilt: w.tilt || 0 }); }
  if (state === 'count') countdown();
  if (state === 'play') { text(String(score), max(W * .045, barTakes('right') + U * .03), H * .115, U * .11, C.words, { align: 'left' }); const s = max(0, Math.ceil(left)), hot = left < 10; text(`${floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, W * .955, H * .105, U * .09, hot && C.glow ? '#FFC21F' : C.plain, { align: 'right', k: hot && C.pulse ? 1 + .12 * (1 - abs(left % 1)) : 1 }); }
  if (!lost) for (const b of blades.values()) if (b.type !== 'mouse' || performance.now() - b.seen < 2500) ribbon(b); // a mouse left lying shows nothing
  if (lost && (back || now - lost > BLINK)) { const a = clamp((now - lost - BLINK) / .3); g.fillStyle = `rgba(4,14,17,${.55 * a})`; g.fillRect(-W, -H, W * 3, H * 3); g.globalAlpha = a; palm(W / 2 + sin(now * 2.2) * U * .03, H * .42, U * .36, sin(now * 2.2) * .1, a); text(back ? 'Ready' : 'Show your hand', W / 2, H * .72, U * .085, '#fff6d8', { a, edge: '#0a2025' }); g.globalAlpha = 1; }
}
function stamp2(e, k) { const s = 1 - ease(k) * .75; if (L.art === 'fruit' && C.spin) sprite('urchin', 'w', .5, e.x, e.y, FRUIT.urchin.h * U / 3 * s); else stamp(art([L.bad], BAD.r * 1.12), e.x, e.y, e.r * 1.12 * s, e.tilt); } // it crumples and goes
const barTakes = side => parseFloat(document.documentElement.style.getPropertyValue('--pp-bar-' + side)) || 0; // PosePointer says how much of the top left corner its Menu takes
function title() {
  const t = now - since; // things drifting softly behind
  if (C.scraps === 1) [[1, .12, .5, .11], [2, .3, .9, .08], [4, .9, .4, .1], [6, .245, .42, .07], [5, .7, .9, .08], [7, .775, .37, .07]].forEach(([n, x, y, k], i) => { const yy = H * y + sin(now * .7 + i * 1.7) * U * .02, xx = W * x, u = k * U; g.globalAlpha = .7; shadow(xx, yy, u, .3); const F = FRUIT[L.items[n][0]]; stay(L.items[n], xx, yy, u, F && k * 2.3 * U / F.tall, .5 + .4 * sin(now * .5 + i * 2), sin(now * .6 + i) * .16, n); g.globalAlpha = 1; });
  const word = L.title || set.name, P = C.paint, cols = [P.red, P.orange, P.yellow, P.green, P.pink, P.purple, P.blue], big = min(U * .19, W / word.length), wideAt = h => { g.font = `${h / .72}px Lilita, sans-serif`; return [...word].reduce((a, c) => a + g.measureText(c).width + h * .13, 0); }, from = barTakes('bottom') > H * .175 - big * .65 ? barTakes('right') + U * .02 : 0, room = W - from - U * .02, tight = from > 0 && (W - wideAt(big)) / 2 < from, h = tight ? min(big, big * room / wideAt(big)) : big, gap = h * .13; g.font = `${h / .72}px Lilita, sans-serif`; const wide = [...word].map(c => g.measureText(c).width + gap); let x = (tight ? from + room / 2 : W / 2) - (wide.reduce((a, c) => a + c) - gap) / 2;
  [...word].forEach((c, i) => { text(c, x + (wide[i] - gap) / 2, H * .175 + (C.spin ? sin(now * 1.6 + i * .7) * U * .007 : 0), h, cols[i % 7], { k: pop((t - i * .05) / .45), tilt: C.spin ? sin(i * 2.1) * .035 : 0 }); x += wide[i]; });
  const b = B.play, k = pop((t - .15) / .5), hot = heat.play, s = b.d / 2 * k, jx = C.shake ? sin(now * 55) * U * .004 * hot : 0, X = b.cx + jx, Y = b.cy; if (k <= 0) return;
  shadow(X, Y, s, .35); if (C.glow) shine('#ffd58a', .55, X, Y, s * (1.35 + .06 * sin(now * 3) + .12 * hot));
  if (L.art === 'fruit') { sprite('melonbig', 'w', C.spin ? .5 + .48 * sin(now * .55) : .5, X, Y, s);
    if (hot > .05) { g.save(); g.translate(X, Y - s * .12); g.rotate(-.2); const l = s * .98 * hot; g.fillStyle = '#ff2f4a'; g.beginPath(); g.ellipse(0, 0, l, U * .017 * hot, 0, 0, TAU); g.fill(); g.fillStyle = '#ffd0d0'; g.beginPath(); g.ellipse(0, -U * .001, l * .96, U * .0035 * hot, 0, 0, TAU); g.fill(); if (C.scraps === 1) for (let i = 0; i < 9; i++) { const px = (i / 8 - .5) * 1.7 * l, r = U * (.007 + .008 * ((i * 7) % 5) / 5) * hot; g.drawImage(drop('#F0344B'), px - r, U * .008 + r * .3 + ((now * .9 + i * .37) % 1) * U * .028 * hot, r * 2, r * 2.3); } g.restore(); } }
  else if (L.art === 'balloon') { const w = C.spin ? .012 * sin(now * 2.2) : 0, z = 1 + .08 * hot; stamp(art(L.start, .21), X, Y, s, w * 3, 1, z * (1 + w), z * (1 - w)); }
  else { const d = s * reach, fold = cos(1.05 * hot), pic = art(L.start, .21); for (const e of [-1, 1]) { g.save(); g.translate(X, Y); g.beginPath(); g.rect(e < 0 ? -d : 0, -d, d, d * 2); g.clip(); g.scale(e > 0 ? fold : 1, 1); g.drawImage(pic, -d, -d, d * 2, d * 2); g.restore(); } }
  text('PLAY', X, Y + s * (L.art === 'fruit' ? .36 : .06), U * .115, '#ffffff', { k: k * (C.spin ? 1 + .03 * sin(now * 3) : 1), edge: '#10242c' }); held('play', s * 1.16);
  if (B.look) small('look', t, (x, y, r) => icon(next(set.looks, lookId), x, y, r)); small('colors', t, (x, y, r) => { const N = set.colors[next(set.colors, colorId)]; g.fillStyle = N.ground[0]; g.fillRect(x - r, y - r, r * 2, r * 2); ['red', 'yellow', 'blue'].forEach((p, i) => { const a = -PI / 2 + i / 3 * TAU; g.beginPath(); g.arc(x + cos(a) * r * .46, y + sin(a) * r * .46, r * .3, 0, TAU); if (N.outline) { g.lineWidth = r * .12; g.strokeStyle = N.outline[0]; g.stroke(); } g.fillStyle = N.paint[p]; g.fill(); }); });
  const c = (now * .42) % 1, sw = c < .5 ? ease(c * 2) : 1 - ease(c * 2 - 1); palm(b.cx + s * 1.42 + sw * U * .17, b.cy + U * .05 - sin(sw * PI) * U * .03, U * .24, -.16 + sw * .24, .95 * clamp(t * 2 - .6));
}
function stay(thing, x, y, r, unit, turn, tilt, n) { if (L.art === 'fruit') sprite(thing[0], 'w', turn, x, y, unit, tilt); else stamp(art(thing, THINGS[n].r), x, y, r, tilt); }
function small(k, t, inside) { const b = B[k], s = b.d * .42 * pop((t - .5) / .4) * (over === k ? 1.05 : 1); if (s <= 0) return; g.save(); g.beginPath(); g.arc(b.cx, b.cy, s, 0, TAU); g.save(); g.clip(); g.fillStyle = C.glow ? '#235156' : C.scraps > 1 ? '#07090C' : '#ffffff'; g.fillRect(b.cx - s, b.cy - s, s * 2, s * 2); inside(b.cx, b.cy, s); g.restore(); g.beginPath(); g.arc(b.cx, b.cy, s, 0, TAU); g.lineWidth = U * .009; g.strokeStyle = C.glow ? '#FFE7A8' : C.outline[0]; g.stroke(); g.restore(); held(k, s * 1.2); }
function icon(id, x, y, r) { // a plain picture of another look
  g.save(); g.translate(x, y); g.scale(r / 100, r / 100); g.lineJoin = 'round'; const P = C.paint;
  if (id === 'fruit') { g.rotate(-.35); for (const [d, col] of [[70, '#2f8a3a'], [60, '#f6ffe0'], [53, '#F0344B']]) { g.fillStyle = col; g.beginPath(); g.arc(0, -22, d, 0, PI); g.fill(); } g.fillStyle = '#24110d'; for (const [a, b] of [[-26, -6], [0, 6], [26, -6], [-12, 14], [13, 16]]) { g.beginPath(); g.ellipse(a, b - 4, 4, 6, 0, 0, TAU); g.fill(); } }
  else if (id === 'balloons') { g.fillStyle = P.red; g.beginPath(); g.ellipse(0, -14, 42, 50, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(0, 32); g.lineTo(-8, 46); g.lineTo(8, 46); g.fill(); g.strokeStyle = C.outline ? C.outline[0] : '#fff6d8'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 46); g.quadraticCurveTo(-9, 58, 0, 74); g.stroke(); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(-16, -34, 8, 13, .5, 0, TAU); g.fill(); }
  else { g.fillStyle = P.yellow; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i / 5 * PI, d = i % 2 ? 32 : 66; g[i ? 'lineTo' : 'moveTo'](d * cos(a), d * sin(a) + 4); } g.closePath(); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.stroke(); g.beginPath(); g.moveTo(-70, 40); g.lineTo(70, -36); g.setLineDash([11, 9]); g.lineWidth = 6; g.strokeStyle = C.outline ? C.outline[0] : '#0a2025'; g.stroke(); }
  g.restore();
}
function countdown() { const t = now - since - .45, i = floor(t / .8), u = t / .8 - i; if (t < 0 || i > 2) return; const r = U * .19, x = W / 2, y = H * .46, unit = r * (u < .72 ? pop(u / .25) : 1), thing = L.items[2];
  if (u < .72) { shadow(x, y, unit, .35); if (L.art === 'fruit') sprite(thing[0], 'w', .5 + .3 * sin(now * 1.5), x, y, unit); else stamp(art(thing, .19), x, y, unit); text(String(3 - i), x, y, U * .19, '#ffffff', { k: pop(u / .25), edge: '#10242c' }); }
  else if (countdown.done !== since + i) { countdown.done = since + i; burstAt({ x, y, vx: 0, vy: -U * .1, unit: r, r }, thing, rnd(-.6, .6), .9); snd.cut(L.cut, 1, i, C.cutLevel); } }
const medalAt = {};
function result() {
  const t = now - since; text(String(shown), W / 2, H * .21, U * .2, C.words, { k: pop(t / .4) * (1 + (shown !== score && C.pulse ? .04 * sin(now * 40) : 0)) });
  if (best) text(score >= best && score ? 'NEW BEST!' : 'BEST ' + best, W / 2, H * .385, U * .06, C.plain, { a: clamp((t - 1.9) * 3) });
  [[10, .1, .3], [25, .235, .2], [45, .765, .2], [70, .9, .3]].forEach(([need, x, y], i) => { const m = L.medals[i], F = FRUIT[m[0]], got = shown >= need, X = W * x, Y = H * y, r = U * .088; g.fillStyle = got ? '#ffc94a' : C.glow ? 'rgba(6,22,26,.55)' : C.scraps > 1 ? '#07090C' : 'rgba(255,255,255,.6)'; if (got && C.scraps > 1) g.fillStyle = '#07090C'; g.beginPath(); g.arc(X, Y, r * 1.18, 0, TAU); g.fill(); g.lineWidth = U * .008; g.strokeStyle = C.glow ? (got ? '#fff0b8' : 'rgba(125,190,185,.35)') : got ? C.outline[0] : faded(C.outline[0], .4); g.stroke();
    if (got) { const k = pop((now - (medalAt[i] ??= now)) / .4); if (F) sprite(m[0], 'a', .53, X, Y, r * .88 * k * 2 / F.tall * (m[0] === 'dragon' ? 1.05 : 1)); else stamp(art(m, .078), X, Y, r * .82 * k); } else { delete medalAt[i]; if (F) sprite(m[0], 'w', .5, X, Y, r * .82 * 2 / F.tall, 0, .22); else stamp(art(m, .078), X, Y, r * .82, 0, .22); } });
  button('again', L.buttons[0], 'AGAIN'); button('home', L.buttons[1], 'HOME');
}
window.posePointerPage = { fullScreen: true }; // the picture fills the screen and PosePointer's bar floats over it; nothing is cut or pressed down there
const api = window.__pop = { get state() { return state; }, get score() { return score; }, get left() { return left; }, get lost() { return !!lost; }, get fruit() { return things.filter(f => !f.cut && now >= f.t).map(f => ({ name: f.bad ? 'urchin' : f.name, x: f.x, y: f.y, r: f.r })); }, get over() { return over; }, cost: 0, get quality() { return q; }, get look() { return [lookId, colorId]; }, tip: () => { const t = [...blades.values()][0]?.trail.at(-1); return t ? [t.x, t.y] : [0, 0]; } };

async function loadFruit() { const s = await (await fetch('fruit.json')).json(); await Promise.all(Object.entries(s).flatMap(([n, o]) => Object.keys(o.parts).map(async p => { const i = new Image; i.src = `fruit/${n.replace(/big$/, '')}-${n.endsWith('big') ? 'big' : ''}${p}.webp`; await i.decode(); pics[n + p] = window.createImageBitmap ? await createImageBitmap(i) : i; }))); sheets = s; }
(async () => {
  [set] = await Promise.all([fetch('looks.json').then(r => r.json()), document.fonts.load('40px Lilita')]);
  const has = (list, ...ids) => ids.find(i => i && list[i]), ease = matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(prefers-contrast: more)').matches;
  if (Object.keys(set.looks).length === 1) delete B.look; // nothing to change to
  await wear(has(set.looks, ask.get('look'), saved('pop-look'), set.start.look), has(set.colors, ask.get('colors'), saved('pop-colors'), ease && 'calm', set.start.colors));
  addEventListener('resize', size); go('title'); requestAnimationFrame(t => { prev = t; frame(t); });
})();
