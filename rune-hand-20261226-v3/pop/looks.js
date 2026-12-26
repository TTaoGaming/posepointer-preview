// The pictures: balloons and sky are drawn here from simple shapes of our own.
// A look changes pictures, colors, scraps and sounds. It never changes a size, a path, a time or a score: those live in game.js.
const { sin, cos, PI, min, max, hypot, floor, abs, round } = Math, TAU = PI * 2;
export const clamp = (v, a = 0, b = 1) => max(a, min(b, v)), mix = (a, b, t) => a + (b - a) * t;
export const canvasOf = (w, h) => Object.assign(document.createElement('canvas'), { width: max(1, round(w)), height: max(1, round(h)) });
export const light = (hex, t) => { const n = parseInt(hex.slice(1), 16), a = [n >> 16, n >> 8 & 255, n & 255].map(v => round(t > 0 ? mix(v, 255, t) : v * (1 + t))); return `rgb(${a})`; };
export const faded = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
const dice = (s = 7) => () => (s = (s * 16807) % 2147483647) / 2147483647;
let L, C; // the look and the color set in use
export const use = (look, colors) => { L = look; C = colors; memo.clear(); };
const memo = new Map(); export const keep = (k, make) => memo.get(k) || (memo.set(k, make()), memo.get(k));

// ---------- shapes: 100 units from the middle to the edge, y down ----------
const ring = (n, f) => { const p = new Path2D(); for (let i = 0; i < n; i++) p[i ? 'lineTo' : 'moveTo'](...f(i / n * TAU, i)); p.closePath(); return p; };
const soft = (points, k) => { const p = new Path2D(), n = points.length, at = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t)]; points.forEach((q, i) => { const a = at(q, points[(i + n - 1) % n], k), b = at(q, points[(i + 1) % n], k); p[i ? 'lineTo' : 'moveTo'](...a); p.quadraticCurveTo(...q, ...b); }); p.closePath(); return p; };
const starAt = (n, out, inn, k, off = -PI / 2) => soft(Array.from({ length: n * 2 }, (_, i) => { const a = off + i / n * PI, r = i % 2 ? inn : out; return [r * cos(a), r * sin(a)]; }), k);
const HEART = 'M0 92C-34 60-98 18-98-34C-98-74-66-92-42-92C-20-92-6-80 0-62C6-80 20-92 42-92C66-92 98-74 98-34C98 18 34 60 0 92Z';
const petals = (n, d, r) => { const p = new Path2D(); for (let i = 0; i < n; i++) { const a = i / n * TAU - PI / 2; p.moveTo(d * cos(a) + r, d * sin(a)); p.arc(d * cos(a), d * sin(a), r, 0, TAU); } return p; };
const hoop = (R, r) => { const p = new Path2D(); p.arc(0, 0, R, 0, TAU); p.moveTo(r, 0); p.arc(0, 0, r, 0, TAU, true); return p; };
const SHAPE = {
  balloon: { round: () => [new Path2D('M0 94C-42 82-86 32-86-16C-86-66-48-98 0-98C48-98 86-66 86-16C86 32 42 82 0 94Z')], heart: () => [new Path2D(HEART)], star: () => [starAt(5, 108, 60, .42)], flower: () => [petals(6, 58, 38)], ring: () => [hoop(94, 40)],
    long: () => [new Path2D('M0 100C-26 94-40 60-37 26C-35 4-44-14-44-46C-44-82-24-100 0-100C24-100 44-82 44-46C44-14 35 4 37 26C40 60 26 94 0 100Z')] },
  paper: { heart: () => [new Path2D(HEART)], star: () => [starAt(5, 106, 52, .12)], flower: () => [petals(6, 58, 40), ring(24, a => [27 * cos(a), 27 * sin(a)])],
    fish: () => [new Path2D('M-18-46C0-78 26-84 44-78C40-58 36-46 26-36Z'), new Path2D('M46 0L96-50C104-54 108-48 104-40C94-14 94 14 104 40C108 48 104 54 96 50Z'), new Path2D('M-100 4C-78-46-26-62 18-44C40-34 56-16 64 0C56 16 40 36 18 46C-26 62-78 48-100 4Z')],
    bird: () => [new Path2D('M-104-14C-104-20-98-22-92-22L-68-30C-58-56-22-56-6-32C24-14 60-14 98-40C106-44 110-38 106-28C92 16 52 58 0 58C-44 58-68 28-70 2Z'), new Path2D('M-26-4C-20-52 16-90 62-102C70-104 74-98 73-90C68-44 46 4 8 24C-12 32-28 18-26-4Z')],
    boat: () => [new Path2D('M-5-90C-2-98 2-98 5-90L56 22L-56 22Z'), new Path2D('M-100 12L-52 26L52 26L100 12C106 11 108 16 105 21L72 70C69 74 66 76 61 76L-61 76C-66 76-69 74-72 70L-105 21C-108 16-106 11-100 12Z')] } };
// folds: which side of a crease is darker, as a corner list for each part of the shape
const FOLD = { star: Array.from({ length: 5 }, (_, i) => { const a = -PI / 2 + i / 5 * TAU, b = a + PI / 5; return [[0, 0], [130 * cos(a), 130 * sin(a)], [130 * cos(b), 130 * sin(b)]]; }), heart: [[[0, -120], [120, -120], [120, 120], [0, 120]]], fish: [[[-120, 4], [70, 0], [110, 0], [110, 90], [-120, 90]], [[-58, -70], [-44, 0], [-58, 70], [-120, 70], [-120, -70]]],
  bird: [[[-74, 8], [104, -26], [104, 80], [-74, 80]], [[-24, 4], [70, -98], [90, -40], [20, 40]]], boat: [[[0, -110], [80, -110], [80, 24], [0, 24]], [[-110, 10], [-52, 24], [0, 80], [-110, 80]], [[52, 24], [110, 10], [110, 80], [0, 80]]], flower: Array.from({ length: 6 }, (_, i) => { const a = -PI / 2 + i / 6 * TAU, b = a + PI / 6; return [[0, 0], [130 * cos(a), 130 * sin(a)], [130 * cos(b), 130 * sin(b)]]; }) };
const grain = () => keep('grain', () => { const c = canvasOf(256, 256), x = c.getContext('2d'), R = dice(91), d = x.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = R(); d.data[i] = d.data[i + 1] = d.data[i + 2] = v > .5 ? 255 : 0; d.data[i + 3] = abs(v - .5) * 34; } x.putImageData(d, 0, 0);
  for (let i = 0; i < 260; i++) { x.strokeStyle = R() > .5 ? 'rgba(255,255,255,.13)' : 'rgba(0,0,0,.10)'; x.lineWidth = .5 + R() * .7; const a = R() * 256, b = R() * 256, t = R() * TAU, l = 6 + R() * 16; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + cos(t) * l, b + sin(t) * l, a + cos(t + .6) * l * 1.6, b + sin(t + .6) * l * 1.6); x.stroke(); } return c; });

// One picture of a balloon or a paper shape. r = its radius in picture dots, H = screen height in the same dots.
const ROOM = 2; // half a picture is this many radii, so strings, spikes and outlines fit
function outlined(x, parts, u, H) { // u = dots in one shape unit
  x.lineJoin = 'round'; if (!C.outline) return; const [col, w, inner, iw = 0] = C.outline;
  for (const p of parts) { x.strokeStyle = col; x.lineWidth = 2 * (w + iw) * H / u; x.stroke(p); } if (inner) for (const p of parts) { x.strokeStyle = inner; x.lineWidth = 2 * iw * H / u; x.stroke(p); }
}
function balloon(x, kind, col, u, H) {
  const parts = SHAPE.balloon[kind](), flat = !C.spin, base = { ring: 94, flower: 92, star: 78, heart: 88 }[kind] || 96, knot = new Path2D(`M0 ${base - 6}L-10 ${base + 11}Q0 ${base + 6} 10 ${base + 11}Z`);
  x.lineCap = 'round'; const s = new Path2D(`M0 ${base + 8}c-9 9 8 16 0 25s-7 13 1 20`); if (C.outline) { x.strokeStyle = C.outline[0]; x.lineWidth = max(4, C.outline[1] * H / u); x.stroke(s); } else { x.strokeStyle = 'rgba(255,246,216,.85)'; x.lineWidth = 2.6; x.stroke(s); }
  outlined(x, [knot, ...parts], u, H); x.fillStyle = light(col, -.25); x.fill(knot);
  for (const p of parts) { x.save(); x.clip(p, 'evenodd'); if (flat) { x.fillStyle = col; x.fillRect(-130, -130, 260, 260); } else {
      
      let r = x.createRadialGradient(-26, -34, 8, 0, 0, 104); r.addColorStop(0, light(col, .34)); r.addColorStop(.38, col); r.addColorStop(.8, light(col, -.24)); r.addColorStop(1, light(col, -.46)); x.fillStyle = r; x.fillRect(-130, -130, 260, 260);
      if (kind === 'ring') { x.lineWidth = 19; x.strokeStyle = light(col, .3); x.globalAlpha = .55; x.beginPath(); x.arc(0, 0, 70, PI * .85, PI * 1.75); x.stroke(); x.globalAlpha = .5; x.lineWidth = 14; x.strokeStyle = light(col, -.42); x.beginPath(); x.arc(0, 0, 47, PI * .9, PI * 1.9); x.stroke(); x.beginPath(); x.arc(0, 0, 88, -.2, PI * .7); x.stroke(); x.globalAlpha = 1; }
      if (kind === 'flower' || kind === 'star') { const n = kind === 'star' ? 5 : 6; for (let i = 0; i < n; i++) { const a = -PI / 2 + i / n * TAU, d = kind === 'star' ? 56 : 58, R = kind === 'star' ? 46 : 40; r = x.createRadialGradient(d * cos(a) - 12, d * sin(a) - 14, 2, d * cos(a), d * sin(a), R); r.addColorStop(0, light(col, .42)); r.addColorStop(.6, faded(col, .5)); r.addColorStop(1, faded(col, 0)); x.fillStyle = r; x.fillRect(-130, -130, 260, 260); const b = a + PI / n; r = x.createLinearGradient(0, 0, 70 * cos(b), 70 * sin(b)); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(0,0,0,.34)'); x.strokeStyle = r; x.lineWidth = 6; x.beginPath(); x.moveTo(14 * cos(b), 14 * sin(b)); x.lineTo(72 * cos(b), 72 * sin(b)); x.stroke(); } }
      x.globalCompositeOperation = 'screen'; r = x.createRadialGradient(30, 52, 4, 26, 44, 66); r.addColorStop(0, faded(C.glow ? '#5fd0d8' : '#ffffff', .34)); r.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = r; x.fillRect(-130, -130, 260, 260); x.globalCompositeOperation = 'source-over'; }
    x.restore(); }
  if (kind === 'flower') { const y = C.paint.yellow, r = x.createRadialGradient(-8, -9, 1, 0, 0, 27); r.addColorStop(0, light(y, flat ? 0 : .5)); r.addColorStop(.7, y); r.addColorStop(1, light(y, flat ? 0 : -.3)); x.beginPath(); x.arc(0, 0, 26, 0, TAU); if (C.outline) { x.strokeStyle = C.outline[2] || C.outline[0]; x.lineWidth = C.outline[1] * H / u; x.stroke(); } x.fillStyle = r; x.fill(); }
  if (!flat) { const [wx, wy, k] = { round: [-40, -52, 1], heart: [-52, -50, .9], long: [-16, -62, .72], star: [-12, -54, .66], flower: [-12, -72, .6], ring: [-60, -46, .56] }[kind]; x.save(); x.translate(wx, wy); x.rotate(-.42); x.scale(k, k); x.fillStyle = 'rgba(255,255,255,.86)'; for (const [a, b] of [[-15, -19], [1.5, -19], [-15, 1.5], [1.5, 1.5]]) { x.beginPath(); x.roundRect(a, b, 13.5, 17.5, [a < 0 && b < 0 ? 8 : 2, a > 0 && b < 0 ? 8 : 2, a > 0 && b > 0 ? 8 : 2, a < 0 && b > 0 ? 8 : 2]); x.fill(); } x.restore(); }
}
function paper(x, kind, col, u, H, back) {
  const parts = SHAPE.paper[kind](), edge = light(col, .72), folds = FOLD[kind];
  if (C.glow) { x.save(); x.shadowColor = 'rgba(0,10,14,.5)'; x.shadowBlur = 9 * u; x.shadowOffsetX = 5 * u; x.shadowOffsetY = 7 * u; x.fillStyle = col; for (const p of parts) x.fill(p); x.restore(); }
  outlined(x, parts, u, H); const face = back ? light(col, C.spin ? .78 : -.35) : col;
  parts.forEach((p, i) => { const middle = kind === 'flower' && i === 1; x.save(); x.fillStyle = middle && !back ? C.paint.yellow : face; x.fill(p); x.clip(p); if (C.spin || back) { if (!middle) for (const f of folds) { x.beginPath(); f.forEach((q, k) => x[k ? 'lineTo' : 'moveTo'](...q)); x.closePath(); x.fillStyle = back ? 'rgba(60,40,20,.10)' : 'rgba(8,10,40,.24)'; x.fill(); x.strokeStyle = 'rgba(255,255,255,.34)'; x.lineWidth = 1.4; x.stroke(); }
      const r = x.createLinearGradient(-80, -100, 80, 100); r.addColorStop(0, 'rgba(255,255,255,.26)'); r.addColorStop(.5, 'rgba(255,255,255,0)'); r.addColorStop(1, 'rgba(0,0,0,.14)'); x.fillStyle = r; x.fillRect(-130, -130, 260, 260); x.globalAlpha = .9; x.drawImage(grain(), -130, -130, 260, 260); x.globalAlpha = 1; }
    x.restore(); x.strokeStyle = edge; x.lineWidth = .0045 * H / u; if (C.spin) x.stroke(p); });
  if (!back && (kind === 'fish' || kind === 'bird')) { const [a, b, r] = kind === 'fish' ? [-66, -6, 7.5] : [-46, -26, 6.5]; x.fillStyle = '#fffdf2'; x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); x.fillStyle = '#142026'; x.beginPath(); x.arc(a - 1, b, r * .55, 0, TAU); x.fill(); }
}
function spiky(x, kind, u, H) { // the one to leave alone: the only spiky outline in any look
  const calm = !C.spin, k = calm ? 1.25 : 1, D = C.danger; x.lineJoin = 'miter'; x.miterLimit = 6;
  const double = p => { x.lineJoin = 'round'; for (const [col, w] of [[D, .02], ['#07090C', .013], [D, .007]]) { x.strokeStyle = col; x.lineWidth = 2 * w * H / u; x.stroke(p); } };
  if (kind === 'burst' || kind === 'urchin') { const n = kind === 'urchin' ? 22 : 14, deep = kind === 'urchin' ? 66 : 44, p = ring(n * 2, (a, i) => { const r = (i % 2 ? deep : 116 + 12 * (i % 4 ? -1 : 1)) * k; return [r * cos(a - .1), r * sin(a - .1)]; }), body = calm ? '#07090C' : C.glow ? '#15131f' : '#10324A';
    if (calm) double(p); else { x.fillStyle = D; x.beginPath(); x.arc(0, 0, 90, 0, TAU); x.fill(); x.save(); x.beginPath(); x.arc(0, 0, 90, 0, TAU); x.clip(); x.drawImage(grain(), -130, -130, 260, 260); x.restore(); x.strokeStyle = light(D, .5); x.lineWidth = 2; x.stroke(); x.strokeStyle = C.outline ? '#ffffff' : light(D, .25); x.lineWidth = .008 * H / u; x.stroke(p); }
    x.fillStyle = body; x.fill(p); x.save(); x.clip(p); for (let i = 0; i < n; i++) { const a = i / n * TAU - .1; x.fillStyle = 'rgba(255,255,255,.13)'; x.beginPath(); x.moveTo(0, 0); x.lineTo(170 * cos(a), 170 * sin(a)); x.lineTo(170 * cos(a + PI / n), 170 * sin(a + PI / n)); x.fill(); } if (!calm) x.drawImage(grain(), -130, -130, 260, 260); x.restore(); return; }
  // cactus: a round body with ribs and long needles, in a clay pot
  const body = new Path2D(); body.ellipse(0, -14, 66, 62, 0, 0, TAU); const pot = new Path2D('M-46 40L46 40L36 98C35 102 32 104 28 104L-28 104C-32 104-35 102-36 98Z'), lip = new Path2D(); lip.roundRect(-54, 32, 108, 20, 5);
  const spikes = new Path2D(); for (let i = 0; i < 17; i++) { const a = PI * .83 + i / 16 * PI * 1.34, c = cos(a), s = sin(a), R = 112 * k; spikes.moveTo(60 * c - 9 * s, -14 + 56 * s + 9 * c); spikes.lineTo(R * c, -14 + R * s); spikes.lineTo(60 * c + 9 * s, -14 + 56 * s - 9 * c); spikes.closePath(); }
  const all = [spikes, body, pot, lip]; if (calm) { x.lineJoin = 'round'; for (const [col, w] of [[D, .02], ['#07090C', .013], [D, .007]]) for (const p of all) { x.strokeStyle = col; x.lineWidth = 2 * w * H / u; x.stroke(p); } } else for (const p of all) { x.strokeStyle = D; x.lineWidth = 2 * .008 * H / u; x.stroke(p); }
  x.fillStyle = calm ? '#07090C' : '#fff3d0'; x.fill(spikes); let r = x.createRadialGradient(-22, -40, 6, 0, -14, 74); r.addColorStop(0, '#5fbf6a'); r.addColorStop(.6, '#23743c'); r.addColorStop(1, '#0c3d22'); x.fillStyle = calm ? '#07090C' : r; x.fill(body);
  if (!calm) { x.save(); x.clip(body); x.lineWidth = 5; for (const d of [-.95, -.6, -.2, .2, .6, .95]) { x.strokeStyle = 'rgba(4,40,20,.5)'; x.beginPath(); x.ellipse(0, -14, abs(d) * 66, 64, 0, d < 0 ? PI / 2 : -PI / 2, d < 0 ? PI * 1.5 : PI / 2); x.stroke(); } x.strokeStyle = '#fff3d0'; x.lineWidth = 2.4; for (let i = 0; i < 26; i++) { const a = i * 2.4, q = 8 + i * 2; x.beginPath(); x.moveTo(q * cos(a) - 4, -14 + q * sin(a) - 4); x.lineTo(q * cos(a) + 4, -14 + q * sin(a) + 4); x.moveTo(q * cos(a) + 4, -14 + q * sin(a) - 4); x.lineTo(q * cos(a) - 4, -14 + q * sin(a) + 4); x.stroke(); } x.restore(); }
  r = x.createLinearGradient(-50, 0, 50, 0); r.addColorStop(0, '#d9743c'); r.addColorStop(.35, '#c25a28'); r.addColorStop(1, '#74300f'); if (calm) { x.strokeStyle = D; x.lineWidth = 6; for (const d of [22, 44]) { x.beginPath(); x.ellipse(0, -14, d, 60, 0, 0, TAU); x.stroke(); } } x.fillStyle = calm ? D : r; x.fill(pot); x.fill(lip); if (!calm) { x.fillStyle = 'rgba(0,0,0,.22)'; x.fillRect(-46, 52, 92, 5); }
}
// size key keeps big and small copies apart; every copy is drawn before a round starts
export function picture(kind, col, r, H, back = false) {
  return keep(`${kind}|${col}|${round(r)}|${back}`, () => { const n = Math.ceil(r * ROOM) * 2, c = canvasOf(n, n), x = c.getContext('2d'), u = r / 100; x.translate(n / 2, n / 2); x.scale(u, u); if (kind === 'cactus' || kind === 'burst' || kind === 'urchin') spiky(x, kind, u, H); else if (L.art === 'balloon') balloon(x, kind, C.paint[col], u, H); else paper(x, kind, C.paint[col], u, H, back); return c; });
}
export const reach = ROOM;

// ---------- the ground ----------
export function ground(kind, w, h) {
  const c = canvasOf(w, h), x = c.getContext('2d'), m = max(w, h), R = dice(), [a, b, lit] = C.ground, night = C.glow; let r;
  if (kind === 'flat') { x.fillStyle = a; x.fillRect(0, 0, w, h); return c; }
  if (kind === 'counter' || kind === 'sand') { // seen from above; painted leaves in the corners, one light upper left
    r = x.createLinearGradient(0, 0, w, h); for (const [t, q] of kind === 'counter' ? [[0, '#173F45'], [.55, '#123439'], [1, '#0E2A30']] : [[0, '#FCF1D8'], [.5, '#F6E7C6'], [1, '#EBD5A8']]) r.addColorStop(t, q); x.fillStyle = r; x.fillRect(0, 0, w, h); const ink = kind === 'counter' ? ['rgba(70,146,130,.20)', 'rgba(110,190,160,.07)', 'rgba(214,190,120,.20)', 'rgba(214,190,120,.09)'] : ['rgba(150,118,60,.20)', 'rgba(150,118,60,.05)', 'rgba(140,104,50,.10)', 'rgba(140,104,50,.07)'];
    for (const [cx, cy, a0, n, l0] of [[.02, 1.02, -.2, 7, .5], [1.02, .98, -1.15, 7, .56], [.98, -.04, 2.6, 6, .4], [.4, 1.08, .1, 5, .34]]) for (let i = 0; i < n; i++) { x.save(); x.translate(cx * w, cy * h); x.rotate(a0 + i / n * 1.5 + R() * .12); const l = m * l0 * (.65 + R() * .4), e = l * .13; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(e, -l * .25, e * .8, -l * .75, 0, -l); x.bezierCurveTo(-e * .8, -l * .75, -e, -l * .25, 0, 0);
      r = x.createLinearGradient(-e, 0, e, -l); r.addColorStop(0, ink[0]); r.addColorStop(1, ink[1]); x.fillStyle = r; x.fill(); x.lineWidth = m * .0011; x.strokeStyle = ink[2]; x.stroke(); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -l * .96); for (let k = 1; k < 9; k++) for (const s of [-1, 1]) { x.moveTo(0, -l * k / 10); x.quadraticCurveTo(s * e * .4, -l * (k / 10 + .05), s * e * .62, -l * (k / 10 + .1)); } x.strokeStyle = ink[3]; x.stroke(); x.restore(); }
    for (let i = 0; i < 1500; i++) { x.fillStyle = `rgba(${R() > .5 ? (night ? '190,235,220' : '255,255,255') : (night ? '0,14,18' : '120,84,30')},${R() * (night ? .045 : .09)})`; x.fillRect(R() * w, R() * h, R() * m * .05, 1); }
  } else if (kind === 'sky') { r = x.createLinearGradient(0, 0, 0, h); for (const [t, q] of night ? [[0, '#0E2A30'], [.55, '#1B474C'], [1, '#2B5F5C']] : [[0, a], [1, b]]) r.addColorStop(t, q); x.fillStyle = r; x.fillRect(0, 0, w, h);
    if (night) for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(255,240,205,${.12 + R() * .4})`; x.beginPath(); x.arc(R() * w, R() * h * .6, m * (.0004 + R() * .0009), 0, TAU); x.fill(); }
    for (const [cx, cy, s, q] of [[.16, .9, 1.1, 0], [.56, .97, 1.4, 1], [.9, .86, 1, 2]]) { x.fillStyle = night ? ['#28585a', '#326764', '#2c5f5e'][q] : ['#ffffff', '#f4fbfd', '#ffffff'][q]; x.beginPath(); for (const [dx, dy, e] of [[-.13, .02, .05], [-.06, -.02, .075], [.03, -.045, .09], [.11, -.005, .065], [.17, .025, .04]]) { x.moveTo(w * cx + m * dx * s + m * e * s, h * cy + m * dy * s); x.arc(w * cx + m * dx * s, h * cy + m * dy * s, m * e * s, 0, TAU); } x.fill(); x.fillRect(w * cx - m * .13 * s, h * cy + m * .02 * s, m * .3 * s, h); }
  } else { // a sheet of thick colored paper with torn layers at its edges
    const S = night ? ['#1b474c', '#153a40', '#10313a', '#0c2830'] : ['#F6E7C6', '#F0CF9A', '#EDB98A', '#E2A07E']; x.fillStyle = S[0]; x.fillRect(0, 0, w, h);
    const torn = (q, base, amp, seed, flip) => { const Z = dice(seed), P = []; let v = 0; for (let i = 0; i <= 90; i++) { v = v * .7 + (Z() - .5) * .6; P.push([i / 90 * w, base * h + amp * h * sin(i / 90 * 5 + seed) + v * h * .018]); } for (const [d, col, blur] of [[-.008, night ? '#7fb0a4' : '#fffaf0', 1], [0, q, 0]]) { x.save(); if (blur) { x.shadowColor = night ? 'rgba(0,8,12,.65)' : 'rgba(110,70,30,.42)'; x.shadowBlur = h * .024; x.shadowOffsetY = flip ? h * .008 : -h * .006; } x.fillStyle = col; x.beginPath(); x.moveTo(-9, flip ? -9 : h + 9); P.forEach((p, i) => x.lineTo(p[0], p[1] + (flip ? -1 : 1) * d * h + (blur ? 0 : Z() * h * .003))); x.lineTo(w + 9, flip ? -9 : h + 9); x.fill(); x.restore(); } };
    torn(S[1], .86, .03, 21); torn(S[2], .925, .022, 47); torn(S[1], .055, .018, 83, true); torn(S[3], .012, .012, 29, true);
    x.globalAlpha = night ? .55 : .8; for (let i = 0; i < w; i += 512) for (let j = 0; j < h; j += 512) x.drawImage(grain(), i, j, 512, 512); x.globalAlpha = 1; }
  if (night) { x.globalCompositeOperation = 'screen'; r = x.createRadialGradient(w * .27, h * .2, 0, w * .27, h * .2, m * .62); const k = kind === 'counter' ? 1 : .5; for (const [t, q] of [[0, `rgba(255,196,92,${.86 * k})`], [.13, `rgba(240,160,58,${.6 * k})`], [.36, `rgba(150,128,58,${.4 * k})`], [.65, `rgba(52,92,78,${.3 * k})`], [1, 'rgba(0,0,0,0)']]) r.addColorStop(t, q); x.fillStyle = r; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over'; r = x.createRadialGradient(w * .45, h * .42, m * .28, w * .5, h * .5, m * .72); r.addColorStop(0, 'rgba(8,22,25,0)'); r.addColorStop(1, `rgba(8,22,25,${.88 * (kind === 'counter' ? 1 : .6)})`); x.fillStyle = r; x.fillRect(0, 0, w, h); }
  return c;
}
