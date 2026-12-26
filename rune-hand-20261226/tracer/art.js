// Felt, clay, wood, earth and paint. Everything is painted once to its own canvas, then only moved.
export const TAU = Math.PI * 2;
let R = 1; // device pixels per CSS pixel
export const setScale = r => { R = r; };
export function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function layer(w, h, x = 0, y = 0) {
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w * R)); c.height = Math.max(1, Math.ceil(h * R));
  const g = c.getContext('2d'); g.scale(R, R); g.lineCap = g.lineJoin = 'round';
  return { c, g, x, y, w, h };
}
export const put = (g, l, x = l.x, y = l.y) => g.drawImage(l.c, x, y, l.c.width / R, l.c.height / R);
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const mix = (a, b, t) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => (v + (q[i] - v) * t + .5 | 0).toString(16).padStart(2, '0')).join(''); };
export const light = (c, t) => mix(c, '#fff4d8', t), dark = (c, t) => mix(c, '#1a0a14', t);
export const alpha = (c, a) => `rgba(${rgb(c)},${a})`;

// ---------- texture ----------
let fibre, grain;
function textures() {
  const r = rng(7), S = 512;
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'); g.lineCap = 'round'; return [c, g]; };
  const [f, g] = mk();
  for (let i = 0; i < 260; i++) { const x = r() * S, y = r() * S, z = 16 + r() * 46; for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { if (x + ox < -z || x + ox > S + z || y + oy < -z || y + oy > S + z) continue; const c = i & 1 ? '255,240,215' : '20,0,10', q = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, z); q.addColorStop(0, `rgba(${c},.026)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x + ox - z, y + oy - z, z * 2, z * 2); } }
  for (let i = 0; i < 15000; i++) {
    const x = r() * S, y = r() * S, a = r() * TAU, l = 1.5 + r() * 4.5, b = (r() - .5) * 4;
    g.strokeStyle = r() < .5 ? `rgba(255,240,215,${.03 + r() * .1})` : `rgba(20,0,10,${.03 + r() * .11})`; g.lineWidth = .7 + r() * .7;
    for (const ox of x < 24 ? [0, S] : x > S - 24 ? [0, -S] : [0]) for (const oy of y < 24 ? [0, S] : y > S - 24 ? [0, -S] : [0]) {
      g.beginPath(); g.moveTo(x + ox - Math.cos(a) * l, y + oy - Math.sin(a) * l); g.quadraticCurveTo(x + ox + b, y + oy - b, x + ox + Math.cos(a) * l, y + oy + Math.sin(a) * l); g.stroke();
    }
  }
  fibre = f;
  const [n, h] = mk();
  for (let i = 0; i < 6000; i++) { const s = .6 + r() * 2.2; h.fillStyle = r() < .45 ? `rgba(255,225,180,${r() * .16})` : `rgba(15,5,0,${r() * .3})`; h.beginPath(); h.arc(r() * S, r() * S, s, 0, TAU); h.fill(); }
  grain = n;
}
const pat = (g, t) => { const p = g.createPattern(t, 'repeat'); return p; };
function wash(l, tex, a = 1) { if (!fibre) textures(); const g = l.g; g.save(); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = a; g.fillStyle = pat(g, tex === 'grain' ? grain : fibre); g.fillRect(0, 0, l.w, l.h); g.restore(); }

// ---------- light: one lamp, top left ----------
function tint(mask, colour) { const t = layer(mask.w, mask.h); put(t.g, mask, 0, 0); t.g.globalCompositeOperation = 'source-in'; t.g.fillStyle = colour; t.g.fillRect(0, 0, t.w, t.h); t.g.globalCompositeOperation = 'source-over'; return t; }
function cast(g, src, dx, dy, blur, colour) { g.save(); g.shadowColor = colour; g.shadowBlur = blur * R; g.shadowOffsetX = (9000 + dx) * R; g.shadowOffsetY = dy * R; put(g, src, -9000, 0); g.restore(); }
function inside(dst, mask, dx, dy, blur, colour) {
  const inv = layer(mask.w, mask.h); inv.g.fillRect(0, 0, inv.w, inv.h); inv.g.globalCompositeOperation = 'destination-out'; put(inv.g, mask, 0, 0);
  const t = layer(mask.w, mask.h); cast(t.g, inv, dx, dy, blur, colour); t.g.globalCompositeOperation = 'destination-in'; put(t.g, mask, 0, 0); put(dst.g, t, 0, 0);
}
function shapeMask(w, h, draw) { const m = layer(w, h); m.g.fillStyle = m.g.strokeStyle = '#000'; draw(m.g); return m; }
// A thick piece of felt or clay cut to a shape, with its shadow already under it
export function piece(w, h, colour, draw, o = {}) {
  const m = shapeMask(w, h, draw), top = tint(m, colour), t = o.thick ?? 4, l = layer(w, h);
  if (o.tex !== 'none') wash(top, o.tex || 'fibre', o.texA ?? 1);
  if (o.paint) { top.g.save(); top.g.globalCompositeOperation = 'source-atop'; o.paint(top.g); top.g.restore(); }
  inside(top, m, t * .8, t * .8, t * .9, `rgba(255,248,225,${o.hi ?? .5})`); inside(top, m, -t * .9, -t, t * 1.4, `rgba(30,0,20,${o.lo ?? .4})`);
  if (o.shadow !== 0) { cast(l.g, m, t * 1.3, t * 1.8, t * 2.2, `rgba(20,0,15,${o.shadow ?? .42})`); cast(l.g, m, 1, 2, 2, 'rgba(20,0,15,.35)'); }
  put(l.g, top, 0, 0); return l;
}
export function line(g, pts, dx = 0, dy = 0) { pts.forEach((p, i) => i ? g.lineTo(p[0] + dx, p[1] + dy) : g.moveTo(p[0] + dx, p[1] + dy)); }
const strokeAll = (g, paths, w, style) => { g.lineWidth = w; if (style) g.strokeStyle = style; g.beginPath(); for (const p of paths) line(g, p); g.stroke(); };

// ---------- grounds ----------
export function ground(W, H, colour, kind, C, flip) {
  const l = layer(W, H), g = l.g; g.fillStyle = colour; g.fillRect(0, 0, W, H); wash(l, 'fibre', 1);
  let q = g.createRadialGradient(W * .32, H * .2, 0, W * .45, H * .45, W * .72);
  q.addColorStop(0, 'rgba(255,236,190,.26)'); q.addColorStop(.5, 'rgba(255,220,170,.05)'); q.addColorStop(.72, 'rgba(30,0,25,.10)'); q.addColorStop(1, 'rgba(25,0,25,.46)');
  if (kind === 'tray') { q = g.createRadialGradient(W * .3, H * .2, 0, W * .45, H * .45, W * .75); q.addColorStop(0, 'rgba(255,255,240,.4)'); q.addColorStop(1, 'rgba(140,80,30,.34)'); }
  g.fillStyle = q; g.fillRect(0, 0, W, H);
  const at = (s, x, y, a = 0, k = 1) => { if (flip && ['road', 'garden', 'paint'].includes(kind)) { x = W - x; if (x > W / 2 && y > H * .25 && y < H * .5) y += H * .17; else if (x < W * .3 && y < H * .11) { x -= W * .02; } } g.save(); g.translate(x, y); g.rotate(a); g.scale(k, k); put(g, s, -s.w / 2, -s.h / 2); g.restore(); };
  const u = Math.min(W / 1280, H / 720);
  if (kind === 'road') {
    const big = tree(66, '#3f9b57'), mid = tree(48, '#6bb04a'), sm = tree(36, '#2f8a63'), h = house(122);
    at(sm, W * .885, H * .60, 0, u); at(big, W * .955, H * .62, 0, u); at(h, W * .925, H * .87, .05, u); at(mid, W * .825, H * .90, 0, u);
    at(mid, W * .035, H * .42, 0, u); at(sm, W * .10, H * .33, 0, u); at(mid, W * .235, H * .93, 0, u * .9); at(sm, W * .04, H * .09, 0, u);
  }
  if (kind === 'garden') {
    const r = rng(5), st = [stone(40, '#b9b7ad'), stone(28, '#cfc6b4'), stone(20, '#93a3a3')], lf = C.leaves.map(c => leaf(46, c)), fl = C.flowers.map((c, i) => flower(34, c, i));
    const tuft = (x, y, k) => { for (let i = 0; i < 9; i++) at(lf[i % 3], x + Math.cos(i * .7) * 26 * k * u, y + Math.sin(i * .7) * 26 * k * u, i * .7, k * u); };
    tuft(W * .955, H * .63, 1.5); at(fl[0], W * .955, H * .625, .2, 1.35 * u); at(fl[1], W * .915, H * .70, .2, .9 * u);
    tuft(W * .90, H * .98, 1.6); at(fl[2], W * .90, H * .955, .5, 1.4 * u); at(fl[3], W * .965, H * .90, .1, 1.1 * u);
    tuft(W * .02, H * .42, 1.3); at(fl[3], W * .025, H * .41, .4, 1.2 * u); tuft(W * .29, H * 1.01, 1.1); at(fl[1], W * .285, H * .99, 0, u);
    at(st[0], W * .82, H * .93, .3, u); at(st[1], W * .775, H * .965, 1, u); at(st[2], W * .09, H * .36, 0, u); at(st[1], W * .31, H * .02, 0, u); at(st[2], W * .345, H * .03, 2, u);
  }
  if (kind === 'paint') {
    const pw = W * (H > W ? .97 : .70), ph = H * .93, px = (W - pw) / 2, py = H * .022, e = 60, r = rng(3);
    const paper = piece(pw + e * 2, ph + e * 2, C.paper, q => { // hand-cut sheet
      q.beginPath(); const N = 44, P = []; const box = [[e, e], [e + pw, e + 5], [e + pw - 6, e + ph], [e + 7, e + ph - 4]];
      for (let k = 0; k < 4; k++) for (let i = 0; i < N / 4; i++) { const a = box[k], b = box[(k + 1) % 4], t = i / (N / 4); P.push([a[0] + (b[0] - a[0]) * t + (r() - .5) * 5, a[1] + (b[1] - a[1]) * t + (r() - .5) * 5]); }
      line(q, P); q.closePath(); q.lineWidth = 16; q.fill(); q.stroke();
    }, { thick: 5, texA: .5, hi: .6, lo: .14 });
    put(g, paper, px - e, py - e);
    at(pot(58, C.paints[0][0]), W * .945, H * .62, 0, u); at(pot(50, C.paints[1][0]), W * .90, H * .80, 0, u); at(pot(54, C.paints[3][1]), W * .965, H * .955, 0, u);
    at(brush(250, C.paints[2][0]), W * .055, H * .42, -1.25, u); at(pot(44, C.goHere), W * .035, H * .06, 0, u);
  }
  if (kind === 'tray') {
    const b = [sewButton(30, '#e2432f'), sewButton(36, '#1f8fd6'), sewButton(26, '#0c8a8f'), sewButton(32, '#8a3a8c')];
    at(b[0], W * .035, H * .30, .3, u); at(b[1], W * .97, H * .22, 1, u); at(b[2], W * .955, H * .33, 0, u); at(b[3], W * .03, H * .80, .8, u); at(b[2], W * .055, H * .90, .8, u); at(b[0], W * .965, H * .93, 0, u); at(b[1], W * .5, H * .965, .2, u * .8);
  }
  if (kind === 'title' || kind === 'rest') {
    const b = [sewButton(38, '#e2432f'), sewButton(28, '#ff8a3c'), sewButton(32, '#fff1d6'), sewButton(24, '#8a3a8c')], t = tree(46, '#3f9b57'), fl = C.flowers.map((c, i) => flower(34, c, i));
    at(b[0], W * .035, H * .115, .3, u * .8); at(b[2], W * .03, H * .33, .7, u);
    at(t, W * .045, H * .62, 0, u); at(tree(36, '#6bb04a'), W * .955, H * .60, 0, u * 1.1); at(fl[0], W * .305, H * .80, .3, u * .9); at(fl[3], W * .695, H * .80, .3, u * .9); at(fl[2], W * .965, H * .33, .3, u);
  }
  return l;
}
function tree(r, c) { const s = r * 3.2, o = s / 2, y = o - r * .25, puffs = (g, k, dx, dy) => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; g.beginPath(); g.arc(o + dx + Math.cos(a) * r * .55 * k, y + dy + Math.sin(a) * r * .5 * k, r * .36 * k, 0, TAU); g.fill(); } g.beginPath(); g.arc(o + dx, y + dy, r * .62 * k, 0, TAU); g.fill(); };
  const l = layer(s, s); put(l.g, piece(s, s, '#a8683a', g => { g.beginPath(); g.roundRect(o - r * .16, o + r * .3, r * .32, r * .85, r * .1); g.fill(); }, { thick: r * .08 }), 0, 0); put(l.g, piece(s, s, c, g => puffs(g, 1, 0, 0), { thick: r * .13 }), 0, 0); put(l.g, piece(s, s, light(c, .17), g => puffs(g, .52, -r * .2, -r * .2), { thick: r * .07, shadow: .2 }), 0, 0);
  for (const [x, v] of [[.42, -.3], [-.38, .3], [.25, .28]]) put(l.g, piece(s, s, '#ff6a4d', g => { g.beginPath(); g.arc(o + x * r, y + v * r, r * .13, 0, TAU); g.fill(); }, { thick: r * .05 }), 0, 0); return l; }
function house(w) { const s = w * 1.7, o = (s - w) / 2, l = layer(s, s), box = (c, x, y, a, b, r, t = 4) => put(l.g, piece(s, s, c, g => { g.beginPath(); g.roundRect(o + x * w, o + y * w, a * w, b * w, r * w); g.fill(); }, { thick: t }), 0, 0);
  box('#c9583b', .66, .02, .14, .3, .03); box('#fff1d6', .1, .42, .8, .56, .06, 6); put(l.g, piece(s, s, '#2f8fd8', g => { g.lineWidth = w * .1; g.beginPath(); g.moveTo(o + w * .5, o + w * .1); g.lineTo(o + w * .97, o + w * .47); g.lineTo(o + w * .03, o + w * .47); g.closePath(); g.fill(); g.stroke(); }, { thick: 6 }), 0, 0);
  box('#f08a3a', .42, .64, .2, .34, .05); box('#8fd3f2', .19, .6, .16, .16, .04, 3); box('#8fd3f2', .69, .6, .16, .16, .04, 3); return l; }
function stone(r, c) { const s = r * 2 + 40; return piece(s, s, c, g => { g.beginPath(); g.ellipse(s / 2, s / 2, r, r * .78, .3, 0, TAU); g.fill(); }, { thick: r * .22, tex: 'grain' }); }
function pot(r, c) { const s = r * 2 + 50; return piece(s, s, '#f4ead6', g => { g.beginPath(); g.arc(s / 2, s / 2, r, 0, TAU); g.fill(); }, { thick: 7, texA: .3, paint: g => { const p = piece(s, s, c, h => { h.beginPath(); h.arc(s / 2, s / 2, r * .78, 0, TAU); h.fill(); }, { thick: 5, tex: 'none', shadow: 0, hi: .1, lo: .1 }); inside(p, shapeMask(s, s, h => { h.beginPath(); h.arc(s / 2, s / 2, r * .78, 0, TAU); h.fill(); }), 6, 7, 9, 'rgba(30,0,20,.5)'); put(g, p, 0, 0); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = r * .1; g.beginPath(); g.arc(s / 2, s / 2, r * .5, .5, 1.5); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.arc(s / 2, s / 2, r * .3, 2.4, 5); g.stroke(); } }); }
function brush(len, c) { const s = len + 60, y = s / 2; return piece(s, s, '#e8b56a', g => { g.lineWidth = 20; g.beginPath(); g.moveTo(40, y); g.lineTo(s - 120, y); g.stroke(); g.fillRect(s - 130, y - 16, 40, 32); g.beginPath(); g.moveTo(s - 92, y - 17); g.quadraticCurveTo(s - 50, y - 24, s - 28, y); g.quadraticCurveTo(s - 50, y + 24, s - 92, y + 17); g.fill(); }, { thick: 6, texA: .5, paint: g => { g.fillStyle = '#b9bcc4'; g.fillRect(s - 134, 0, 44, s); g.fillStyle = c; g.fillRect(s - 91, 0, 99, s); } }); }
export function sewButton(r, c) { const s = r * 2 + 40; const l = piece(s, s, c, g => { g.beginPath(); g.arc(s / 2, s / 2, r, 0, TAU); g.fill(); }, { thick: 5, texA: .35, paint: g => { g.strokeStyle = 'rgba(20,0,20,.22)'; g.lineWidth = r * .1; g.beginPath(); g.arc(s / 2, s / 2, r * .72, 0, TAU); g.stroke(); g.strokeStyle = 'rgba(255,250,230,.3)'; g.beginPath(); g.arc(s / 2 + 2, s / 2 + 2, r * .72, 0, TAU); g.stroke(); } }); const g = l.g, d = r * .23; g.strokeStyle = '#fff1cf'; g.lineWidth = r * .13; g.fillStyle = dark(c, .6); for (const [x, y] of [[-d, -d], [d, -d], [-d, d], [d, d]]) { g.beginPath(); g.arc(s / 2 + x, s / 2 + y, r * .12, 0, TAU); g.fill(); } g.beginPath(); g.moveTo(s / 2 - d, s / 2 - d); g.lineTo(s / 2 + d, s / 2 + d); g.moveTo(s / 2 + d, s / 2 - d); g.lineTo(s / 2 - d, s / 2 + d); g.stroke(); return l; }

// ---------- letter materials ----------
export function groove(rect, paths, w, colour, kind) {
  const l = layer(rect.w, rect.h, rect.x, rect.y), P = local(paths, rect), m = shapeMask(rect.w, rect.h, g => strokeAll(g, P, w));
  const lip = tint(m, 'rgba(255,240,210,.42)'); put(l.g, lip, 2, 2.5); const lip2 = tint(m, 'rgba(20,0,10,.35)'); put(l.g, lip2, -1.5, -1.5);
  const f = tint(m, colour); wash(f, kind === 'earth' ? 'grain' : 'fibre', 1);
  if (kind === 'earth') { const r = rng(11), g = f.g; g.globalCompositeOperation = 'source-atop'; for (const p of P) { const q = even(p, 7); for (const [x, y] of q) for (let i = 0; i < 2; i++) { const a = r() * TAU, d = Math.sqrt(r()) * w * .48, s = 1.5 + r() * 3.6, X = x + Math.cos(a) * d, Y = y + Math.sin(a) * d; g.fillStyle = 'rgba(15,4,0,.5)'; g.beginPath(); g.arc(X + 1.5, Y + 2, s, 0, TAU); g.fill(); g.fillStyle = r() < .3 ? '#7d5636' : '#55351f'; g.beginPath(); g.arc(X, Y, s, 0, TAU); g.fill(); } } g.globalCompositeOperation = 'source-over'; }
  const deep = kind === 'paper' ? .3 : .62;
  inside(f, m, w * .10, w * .13, w * .2, `rgba(15,0,5,${deep})`); inside(f, m, 2, 3, 3, `rgba(15,0,5,${deep * .8})`); inside(f, m, -2, -2, 4, 'rgba(255,230,190,.16)');
  put(l.g, f, 0, 0); return l;
}
const local = (paths, r) => paths.map(p => p.map(([x, y]) => [x - r.x, y - r.y]));
export function road(rect, paths, w, C) {
  const P = local(paths, rect), W = w * .92, m = shapeMask(rect.w, rect.h, g => strokeAll(g, P, W)), top = tint(m, C.road), g = top.g; wash(top, 'fibre', 1.0);
  const inner = tint(shapeMask(rect.w, rect.h, q => strokeAll(q, P, W * .72)), light(C.road, .03)); wash(inner, 'fibre', 1);
  g.lineCap = 'butt'; g.setLineDash([w * .085, w * .11]); strokeAll(g, P, W * .82, C.stitch); g.setLineDash([]); g.lineCap = 'round'; put(g, inner, 0, 0);
  g.setLineDash([w * .27, w * .24]); const mids = P.flatMap((p, k) => { const out = [[]]; for (const a of p) { if (P.some((o, j) => j < k && o.some(b => Math.hypot(a[0] - b[0], a[1] - b[1]) < w * .5))) { if (out.at(-1).length) out.push([]); } else out.at(-1).push(a); } return out; });
  for (const p of mids) if (p.length > 1 && len(p) > w * .3) { g.lineDashOffset = -w * .13; strokeAll(g, [p], w * .085, 'rgba(0,0,0,.45)'); g.save(); g.translate(-1, -2); strokeAll(g, [p], w * .08, C.stitch); g.restore(); } g.setLineDash([]);
  inside(top, m, 2, 2, 2.5, 'rgba(255,245,220,.4)'); inside(top, m, -2.5, -3, 4, 'rgba(0,0,0,.55)');
  top.x = rect.x; top.y = rect.y; return { top, w: w * 1.02, base: C.road };
}
export function paint(all, path, w, cols, seed = 1) {
  const xs = path.map(p => p[0]), ys = path.map(p => p[1]), e = w * .9, rect = { x: Math.floor(Math.min(...xs) - e), y: Math.floor(Math.min(...ys) - e) }; rect.w = Math.ceil(Math.max(...xs) + e - rect.x); rect.h = Math.ceil(Math.max(...ys) + e - rect.y);
  const [p] = local([path], rect), r = rng(21 + seed), q0 = even(p, 4);
  const m = shapeMask(rect.w, rect.h, g => { let k = r() * 9; for (const [x, y] of q0) { k += .1; g.beginPath(); g.arc(x, y, w * .5 * (.965 + .035 * Math.sin(k) + .02 * Math.sin(k * 2.3)), 0, TAU); g.fill(); } });
  const top = tint(m, cols[0]), g = top.g; g.globalCompositeOperation = 'source-atop';
  const n0 = q0.length - 1, dir = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; }, d0 = dir(q0[0], q0[Math.min(3, n0)]), d1 = dir(q0[Math.max(0, n0 - 3)], q0[n0]), N = Math.ceil(w * .6 / 4), q = [];
  for (let i = N; i > 0; i--) q.push([q0[0][0] - d0[0] * i * 4, q0[0][1] - d0[1] * i * 4]); q.push(...q0); for (let i = 1; i <= N; i++) q.push([q0[n0][0] + d1[0] * i * 4, q0[n0][1] + d1[1] * i * 4]);
  const raw = normals(q), nrm = raw.map((_, j) => { let x = 0, y = 0, n = 0; for (let k = Math.max(0, j - 7); k <= Math.min(raw.length - 1, j + 7); k++) { x += raw[k][0]; y += raw[k][1]; n++; } return [x / n, y / n]; }), [c0, c1, c2] = cols, bow = j => Math.min(1, .35 + Math.min(j, q.length - 1 - j) / N / 1.55);
  const ridges = [[-.45, mix(c0, c1, .6), .2], [-.30, c1, .17], [-.15, mix(c0, c1, .25), .18], [0, c0, .2], [.13, mix(c0, c2, .6), .12], [.25, c0, .18], [.37, mix(c0, c1, .7), .14], [.48, dark(c0, .06), .18]];
  const lineAt = (a, b, o, i) => { const l = []; for (let j = a; j <= b; j++) { const d = (o * bow(j) + .02 * Math.sin(j * .07 + i * 2) + .008 * Math.sin(j * .31 + i)) * w; l.push([q[j][0] + nrm[j][0] * d, q[j][1] + nrm[j][1] * d]); } return l; };
  // where the stroke crosses itself, the part laid first is painted last, so a new line never shows too early
  const cuts = [q.length - 1], away = Math.ceil(w * 2.4 / 4); let end = q.length - 1;
  for (let j = q.length - 1; j >= 0; j--) for (let k = end; k > j + away; k -= 2) if (Math.hypot(q[j][0] - q[k][0], q[j][1] - q[k][1]) < w * 1.02) { cuts.push(j); end = j; break; }
  cuts.push(0); g.lineCap = 'butt';
  for (let n = 0; n < cuts.length - 1; n++) { const b = Math.min(q.length - 1, cuts[n] + 1), a = cuts[n + 1]; if (b - a < 1) continue;
    strokeAll(g, [lineAt(a, b, 0, 0)], w * 1.1, c0); ridges.forEach(([o, c, z], i) => strokeAll(g, [lineAt(a, b, o, i)], w * z, c));
    ridges.forEach(([o, c, z], i) => { const e = o + z * .42; strokeAll(g, [lineAt(a, b, e, i)], w * .028, dark(mix(c0, c, .5), .26)); strokeAll(g, [lineAt(a, b, e - .034, i)], w * .024, mix(c, '#ffffff', .42)); }); }
  g.lineCap = 'round';
  g.globalCompositeOperation = 'source-over';
  inside(top, m, w * .06, w * .07, w * .06, 'rgba(255,255,255,.5)'); inside(top, m, -w * .09, -w * .11, w * .16, alpha(dark(cols[0], .55), .7));
  // wet highlight: a few long lights that swell and thin out, on the side near the lamp
  const s = layer(rect.w, rect.h), f = even(p, 1.5), nn = normals(f); s.g.fillStyle = 'rgba(255,255,255,.9)'; const busy = f.map((a, j) => { const u = nn[Math.max(0, j - 12)], v = nn[Math.min(f.length - 1, j + 12)]; if (u[0] * v[0] + u[1] * v[1] < .8) return true; for (let k = 0; k < f.length; k += 6) if (Math.abs(k - j) * 1.5 > w * 2.4 && Math.hypot(a[0] - f[k][0], a[1] - f[k][1]) < w * .95) return true; return false; });
  const dotAt = (j, z) => { if (busy[j]) return; const v = nn[j][0] * -.7 + nn[j][1] * -.7, k = Math.sign(v), y = z * Math.min(1, (Math.abs(v) - .22) * 3); if (y <= .2) return; s.g.beginPath(); s.g.arc(f[j][0] + nn[j][0] * k * w * .27, f[j][1] + nn[j][1] * k * w * .27, y, 0, TAU); s.g.fill(); };
  if (f.length < 20) { s.g.beginPath(); s.g.ellipse(f[0][0] - w * .16, f[0][1] - w * .18, w * .12, w * .07, -.7, 0, TAU); s.g.fill(); }
  else for (let j = 4; j < f.length - 12;) { const L = Math.min(f.length - 10 - j, 60 + r() * 70 | 0); for (let i = 0; i <= L; i++) dotAt(j + i, w * .055 * Math.sin(Math.PI * i / L) ** .7); j += L + 13; if (j < f.length - 10) dotAt(j, w * .04); j += 34 + r() * 50 | 0; }
  put(g, s, 0, 0); top.x = rect.x; top.y = rect.y; return { top, w: w * 1.025, base: cols[0] };
}
// strokes a path with a prepared picture, so only the traced part of it shows
export function shade(g, w, pathFn, t) { g.beginPath(); pathFn(g); for (const [d, z, a] of [[1, .98, .3], [1.7, 1.0, .16], [2.3, 1.08, .10], [2.7, 1.17, .06]]) { g.save(); g.translate(t * d * .7, t * d); g.lineWidth = w * z; g.strokeStyle = `rgba(20,0,15,${a})`; g.stroke(); g.restore(); } }
export function reveal(g, mat, pathFn) {
  const l = mat.top; if (!l.p) { l.p = g.createPattern(l.c, 'no-repeat'); l.p.setTransform(new DOMMatrix([1 / R, 0, 0, 1 / R, l.x, l.y])); }
  g.strokeStyle = l.p; g.lineWidth = mat.w; g.beginPath(); pathFn(g); g.stroke();
}
export const len = p => p.reduce((s, q, i) => i ? s + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0, 0);
export function even(p, step) { // points at equal spacing, both ends kept
  const L = len(p), n = Math.max(1, Math.ceil(L / step)), out = [[...p[0]]]; let i = 1, acc = 0;
  for (let k = 1; k <= n; k++) { const t = L * k / n; for (;;) { const a = p[i - 1], b = p[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (acc + d >= t - 1e-6 || i === p.length - 1) { const f = d ? Math.min(1, (t - acc) / d) : 1; out.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); break; } acc += d; i++; } }
  return out;
}
export const normals = q => q.map((p, i) => { const a = q[Math.max(0, i - 1)], b = q[Math.min(q.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; });

// ---------- garden ----------
export function flower(r, c, kind = 0) {
  const s = r * 2.9, o = s / 2, n = [5, 8, 6, 5][kind % 4], l = layer(s, s), g = l.g, wide = [.44, .27, .38, .46][kind % 4];
  const petals = (h, rad, k) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + k; h.save(); h.translate(o + Math.cos(a) * rad * .56, o + Math.sin(a) * rad * .56); h.rotate(a); h.beginPath(); h.ellipse(0, 0, rad * .46, rad * wide, 0, 0, TAU); h.fill(); h.restore(); } };
  cast(g, shapeMask(s, s, h => petals(h, r, .3)), r * .14, r * .2, r * .22, 'rgba(10,0,10,.55)');
  for (let i = 0; i < n; i++) { const a = i / n * TAU + .3, one = shapeMask(s, s, h => { h.translate(o + Math.cos(a) * r * .56, o + Math.sin(a) * r * .56); h.rotate(a); h.beginPath(); h.ellipse(0, 0, r * .46, r * wide, 0, 0, TAU); h.fill(); }), t = tint(one, i & 1 ? c : dark(c, .05)); inside(t, one, r * .09, r * .1, r * .12, 'rgba(255,255,250,.62)'); inside(t, one, -r * .1, -r * .12, r * .18, alpha(dark(c, .55), .6)); cast(g, one, 1, 1.5, 2, 'rgba(20,0,20,.45)'); put(g, t, 0, 0); }
  const cc = kind % 4 === 1 ? '#f59a23' : '#ffe08a', b = shapeMask(s, s, h => { h.beginPath(); h.arc(o, o, r * .27, 0, TAU); h.fill(); }), t = tint(b, cc); t.g.fillStyle = 'rgba(120,50,0,.35)'; for (let i = 0; i < 9; i++) { t.g.beginPath(); t.g.arc(o + Math.cos(i * 2.4) * r * .06 * Math.sqrt(i), o + Math.sin(i * 2.4) * r * .06 * Math.sqrt(i), r * .025, 0, TAU); t.g.fill(); }
  inside(t, b, r * .06, r * .06, r * .06, 'rgba(255,255,255,.75)'); inside(t, b, -r * .06, -r * .08, r * .1, 'rgba(130,50,0,.6)'); cast(g, b, r * .04, r * .07, r * .08, 'rgba(40,0,20,.6)'); put(g, t, 0, 0); return l;
}
export function leaf(r, c) { const s = r * 2.6, o = s / 2; return piece(s, s, c, g => { g.beginPath(); g.moveTo(o - r * .85, o); g.quadraticCurveTo(o, o - r * .72, o + r * .9, o); g.quadraticCurveTo(o, o + r * .72, o - r * .85, o); g.fill(); g.lineWidth = r * .1; g.stroke(); }, { thick: r * .09, tex: 'none', hi: .5, lo: .5, paint: g => { g.strokeStyle = alpha(dark(c, .5), .55); g.lineWidth = r * .07; g.beginPath(); g.moveTo(o - r * .8, o); g.lineTo(o + r * .7, o); for (let i = -1; i < 3; i++) for (const k of [-1, 1]) { g.moveTo(o + i * r * .24, o); g.lineTo(o + i * r * .24 + r * .2, o + k * r * .26); } g.stroke(); } }); }
export function gardenBeds(w, C) { return { f: C.flowers.map((c, i) => [.37, .46].map(k => flower(w * k, c, i))), l: C.leaves.map(c => leaf(w * .44, c)) }; }
export function plant(paths, w, seed) { // where every leaf and flower will grow
  const r = rng(seed), items = [], placed = []; let last = 0;
  paths.forEach((p, k) => {
    const L = len(p), q = even(p, 3), n = normals(q), step = w * .33, N = Math.max(1, Math.ceil(L / step));
    if (L < w * .5) { for (let i = 0; i < 7; i++) items.push({ k, s: 0, leaf: true, x: p[0][0] + Math.cos(i * .9) * w * .42, y: p[0][1] + Math.sin(i * .9) * w * .42, a: i * .9, v: i % 3, z: 1.1 }); items.push({ k, s: 0, x: p[0][0], y: p[0][1], a: 0, v: 0, b: 1, z: 1.5 }); return; }
    const bunch = (x, y, a, s) => { for (const [d, z] of [[-1.25, .85], [-.45, 1], [.45, 1], [1.25, .85]]) items.push({ k, s, leaf: true, x: x + Math.cos(a + d) * w * .36, y: y + Math.sin(a + d) * w * .36, a: a + d, v: r() * 3 | 0, z }); const X = x + Math.cos(a) * w * .2, Y = y + Math.sin(a) * w * .2; placed.push([X, Y]); last = (last + 1) % 4; items.push({ k, s, x: X, y: Y, a: 0, v: last, b: 1, z: .98 }); };
    const e = q.length - 1; bunch(...q[0], Math.atan2(q[0][1] - q[2][1], q[0][0] - q[2][0]), 0);
    for (let j = 4; j < e - 4; j++) { const a = Math.atan2(q[j][1] - q[j - 4][1], q[j][0] - q[j - 4][0]), b = Math.atan2(q[j + 4][1] - q[j][1], q[j + 4][0] - q[j][0]), t = Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a))); if (t > .8) { bunch(...q[j], Math.atan2(Math.sin(a) - Math.sin(b), Math.cos(a) - Math.cos(b)), L * j / e); j += 9; } }
    bunch(...q[e], Math.atan2(q[e][1] - q[e - 2][1], q[e][0] - q[e - 2][0]), L * .97);
    for (let i = 0; i <= N; i++) {
      const j = Math.min(q.length - 1, (i / N * (q.length - 1)) | 0), s = L * i / N, side = i & 1 ? 1 : -1, o = q[j], m = n[j], ang = Math.atan2(m[1], m[0]);
      for (const e of [side, -side]) items.push({ k, s, leaf: true, x: o[0] + m[0] * e * w * .36, y: o[1] + m[1] * e * w * .36, a: ang + (e < 0 ? Math.PI : 0) + (r() - .5) * 1.3, v: r() * 3 | 0, z: .8 + r() * .4 });
      const d = side * w * (.10 + r() * .17), x = o[0] + m[0] * d, y = o[1] + m[1] * d;
      if (placed.some(t => Math.hypot(t[0] - x, t[1] - y) < w * .27)) continue; placed.push([x, y]);
      let v = r() * 4 | 0; if (v === last) v = (v + 1) % 4; last = v; items.push({ k, s, x, y, a: r() * TAU, v, b: r() < .55 ? 1 : 0, z: .9 + r() * .22 });
    }
  });
  return items.sort((a, b) => (b.leaf ? 1 : 0) - (a.leaf ? 1 : 0));
}
export function drawPlant(g, set, it, k) { const l = it.leaf ? set.l[it.v] : set.f[it.v][it.b]; g.save(); g.translate(it.x, it.y); g.rotate(it.a * (it.leaf ? 1 : .15)); const z = it.z * k; g.scale(z, z); put(g, l, -l.w / 2, -l.h / 2); g.restore(); }

// ---------- stars, marks, hand ----------
const starPath = (g, x, y, r) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i & 1 ? r * .54 : r * .92; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.lineWidth = r * .3; };
export function fullStar(r, c) { const s = r * 3, o = s / 2; return piece(s, s, c, g => { starPath(g, o, o, r * .9); g.fill(); g.stroke(); }, { thick: r * .16, texA: .25, hi: .8, lo: .3, paint: g => { g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = r * .1; g.beginPath(); g.arc(o, o, r * .55, 3.5, 4.3); g.stroke(); } }); }
export function emptyStar(r, c) { // a cream ring of felt with a star-shaped hole
  const s = r * 3, o = s / 2; return piece(s, s, c, g => { starPath(g, o, o, r * .95); g.fill(); g.lineWidth = r * .34; g.stroke(); g.globalCompositeOperation = 'destination-out'; starPath(g, o, o, r * .56); g.fill(); g.lineWidth = r * .16; g.stroke(); }, { thick: r * .11, texA: .5 });
}
export function ring(r, c) { const s = r * 3, o = s / 2; return piece(s, s, c, g => { g.lineWidth = r * .24; g.beginPath(); g.arc(o, o, r, 0, TAU); g.stroke(); }, { thick: r * .07, texA: .5 }); }
export function arrow(r, c) { const s = r * 3, o = s / 2; return piece(s, s, c, g => { g.lineWidth = r * .34; g.beginPath(); g.moveTo(o - r * .5, o - r * .62); g.lineTo(o + r * .45, o); g.lineTo(o - r * .5, o + r * .62); g.closePath(); g.fill(); g.stroke(); }, { thick: r * .12, texA: .5 }); }
export function hand(r, c, cuff) { const s = r * 3.4; return piece(s, s, c, g => { const x = s * .5, y = s * .5; g.lineWidth = r * .46; g.beginPath(); g.moveTo(x - r * .3, y - r * .95); g.lineTo(x - r * .3, y + r * .2); g.stroke(); g.lineWidth = r * .42; for (const [i, t] of [[.08, -.18], [.42, -.08], [.72, .08]]) { g.beginPath(); g.moveTo(x + r * i, y + r * t); g.lineTo(x + r * i, y + r * .5); g.stroke(); } g.beginPath(); g.moveTo(x - r * .82, y + r * .1); g.lineTo(x - r * .35, y + r * .62); g.stroke(); g.beginPath(); g.roundRect(x - r * .53, y + r * .1, r * 1.45, r * .95, r * .4); g.fill(); g.beginPath(); g.roundRect(x - r * .5, y + r * .85, r * 1.36, r * .5, r * .16); g.fill(); }, { thick: r * .1, texA: .6, paint: g => { const x = s * .5, y = s * .5; g.fillStyle = cuff; g.fillRect(0, y + r * .92, s, s); g.strokeStyle = 'rgba(120,60,20,.35)'; g.lineWidth = r * .07; for (const i of [-.06, .25, .57]) { g.beginPath(); g.moveTo(x + r * i, y + r * .02); g.lineTo(x + r * i, y + r * .4); g.stroke(); } } }); }

// ---------- pucks: all face right ----------
export function car(w) {
  const L = w * 1.75, B = w * 1.02, s = L + w, o = s / 2, l = layer(s, s), g = l.g;
  const wheels = piece(s, s, '#40303a', q => { for (const x of [-.27, .27]) for (const y of [-1, 1]) { q.beginPath(); q.roundRect(o + x * L - w * .19, o + y * B * .46 - w * .12, w * .38, w * .24, w * .09); q.fill(); } }, { thick: 4 }); put(g, wheels, 0, 0);
  const body = piece(s, s, '#eeb261', q => { q.beginPath(); q.roundRect(o - L / 2, o - B * .44, L, B * .88, [w * .26, w * .42, w * .42, w * .26]); q.fill(); }, { thick: w * .085, tex: 'none', paint: q => { q.strokeStyle = 'rgba(140,70,15,.3)'; q.lineWidth = 1.7; for (let i = -4; i < 5; i++) { q.beginPath(); q.moveTo(0, o + i * 7); q.bezierCurveTo(o - 20, o + i * 7 + 5, o + 10, o + i * 7 - 6, s, o + i * 7 + 2); q.stroke(); } q.fillStyle = '#e2432f'; q.fillRect(o + L * .44, 0, L, s); } }); put(g, body, 0, 0);
  const cab = piece(s, s, '#3aa7e8', q => { q.beginPath(); q.roundRect(o - L * .40, o - B * .34, L * .47, B * .68, w * .2); q.fill(); }, { thick: w * .09, texA: .3, paint: q => { q.fillStyle = 'rgba(225,248,255,.95)'; q.beginPath(); q.roundRect(o - L * .03, o - B * .27, L * .075, B * .54, w * .06); q.fill(); q.beginPath(); q.roundRect(o - L * .37, o - B * .22, L * .045, B * .44, w * .05); q.fill(); } }); put(g, cab, 0, 0);
  g.fillStyle = 'rgba(255,90,90,.55)'; for (const y of [-1, 1]) { g.beginPath(); g.arc(o + L * .39, o + y * B * .31, w * .075, 0, TAU); g.fill(); }
  return { l, eyes: [[L * .22, -B * .2], [L * .22, B * .2]], r: w * .19 };
}
export function bee(w) {
  const s = w * 3, o = s / 2, l = layer(s, s), a = w * .62, b = w * .45;
  put(l.g, piece(s, s, '#ffcf33', q => { q.beginPath(); q.ellipse(o - w * .1, o, a, b, 0, 0, TAU); q.fill(); q.beginPath(); q.arc(o + w * .42, o, w * .37, 0, TAU); q.fill(); q.lineWidth = w * .1; q.beginPath(); q.moveTo(o - w * .6, o); q.lineTo(o - w * .84, o); q.stroke(); }, { thick: w * .1, paint: q => { q.fillStyle = '#4a2c2a'; for (const x of [-.58, -.26, .06]) { q.beginPath(); q.ellipse(o + x * w, o, w * .085, w, 0, 0, TAU); q.fill(); } q.fillRect(0, 0, o - w * .68, s); q.fillStyle = 'rgba(255,110,90,.6)'; for (const y of [-1, 1]) { q.beginPath(); q.arc(o + w * .64, o + y * w * .24, w * .07, 0, TAU); q.fill(); } } }), 0, 0);
  const g = l.g; g.strokeStyle = '#4a2c2a'; g.lineWidth = w * .06; g.fillStyle = '#4a2c2a'; for (const y of [-1, 1]) { g.beginPath(); g.moveTo(o + w * .68, o + y * w * .12); g.quadraticCurveTo(o + w * .86, o + y * w * .12, o + w * .92, o + y * w * .28); g.stroke(); g.beginPath(); g.arc(o + w * .92, o + y * w * .28, w * .07, 0, TAU); g.fill(); }
  const wing = piece(w * 1.4, w * 1.4, '#eefaff', q => { q.beginPath(); q.ellipse(w * .7, w * .62, w * .27, w * .42, 0, 0, TAU); q.fill(); }, { thick: w * .05, texA: .4, lo: .2 });
  return { l, wing, eyes: [[w * .46, -w * .17], [w * .46, w * .17]], r: w * .16 };
}
export function blob(w, c) { const s = w * 3, o = s / 2, l = piece(s, s, c, q => { q.beginPath(); q.arc(o, o, w * .62, 0, TAU); q.fill(); for (const [a, d, r] of [[2.5, .52, .2], [-2.4, .5, .22], [3.14, .66, .16], [.9, .5, .2], [-1, .5, .19]]) { q.beginPath(); q.arc(o + Math.cos(a) * w * d, o + Math.sin(a) * w * d, w * r, 0, TAU); q.fill(); } }, { thick: w * .15, tex: 'none', hi: .75, lo: .5, paint: q => { q.strokeStyle = 'rgba(255,255,255,.25)'; q.lineWidth = w * .06; for (const r of [.25, .43]) { q.beginPath(); q.arc(o - w * .1, o, w * r, 1.9, 4.4); q.stroke(); } } }); l.g.strokeStyle = 'rgba(255,255,255,.95)'; l.g.lineWidth = w * .1; l.g.beginPath(); l.g.arc(o, o, w * .47, 3.7, 4.4); l.g.stroke(); return { l, eyes: [[w * .2, -w * .22], [w * .2, w * .22]], r: w * .19 }; }

export function eye(g, x, y, r, tx, ty, open = 1) {
  if (open < .15) { g.strokeStyle = '#33202c'; g.lineWidth = r * .32; g.beginPath(); g.arc(x, y - r * .2, r * .72, .35, Math.PI - .35); g.stroke(); return; }
  g.fillStyle = 'rgba(20,0,20,.35)'; g.beginPath(); g.arc(x + r * .12, y + r * .2, r * 1.04, 0, TAU); g.fill();
  g.save(); g.beginPath(); g.ellipse(x, y, r, r * open, 0, 0, TAU); g.clip(); g.fillStyle = '#fffdf6'; g.fillRect(x - r, y - r, r * 2, r * 2);
  const a = Math.atan2(ty - y, tx - x), d = Math.min(r * .4, Math.hypot(tx - x, ty - y) * .12), px = x + Math.cos(a) * d, py = y + Math.sin(a) * d;
  g.fillStyle = '#2a1a26'; g.beginPath(); g.arc(px, py, r * .58, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(px - r * .2, py - r * .22, r * .2, 0, TAU); g.fill(); g.restore();
}

// ---------- the sheep who watches ----------
export function sheep(h) {
  const s = h * 1.5, o = s / 2, r = rng(4), wool = piece(s, s, '#fff3dd', g => { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.beginPath(); g.arc(o + Math.cos(a) * h * .27, o + h * .08 + Math.sin(a) * h * .22, h * .125, 0, TAU); g.fill(); } g.beginPath(); g.ellipse(o, o + h * .08, h * .3, h * .26, 0, 0, TAU); g.fill(); }, { thick: h * .05, lo: .28, paint: g => { g.strokeStyle = 'rgba(190,130,80,.42)'; g.lineWidth = h * .018; for (let i = 0; i < 17; i++) { const a = r() * TAU, d = Math.sqrt(r()) * h * .3, x = o + Math.cos(a) * d, y = o + h * .08 + Math.sin(a) * d * .85; g.beginPath(); for (let t = 0; t < 8; t += .4) g.lineTo(x + Math.cos(t) * t * h * .007, y + Math.sin(t) * t * h * .007); g.stroke(); } } });
  const leg = piece(h * .4, h * .5, '#b06f4e', g => { g.lineWidth = h * .11; g.beginPath(); g.moveTo(h * .2, h * .12); g.lineTo(h * .2, h * .3); g.stroke(); }, { thick: h * .025 });
  const ear = piece(h * .6, h * .4, '#f0ae86', g => { g.beginPath(); g.ellipse(h * .3, h * .2, h * .14, h * .065, 0, 0, TAU); g.fill(); }, { thick: h * .022, paint: g => { g.fillStyle = '#f58a90'; g.beginPath(); g.ellipse(h * .29, h * .21, h * .08, h * .03, 0, 0, TAU); g.fill(); } });
  const face = piece(h, h, '#f0ae86', g => { g.beginPath(); g.ellipse(h * .5, h * .5, h * .185, h * .21, 0, 0, TAU); g.fill(); }, { thick: h * .035, paint: g => { g.fillStyle = 'rgba(255,120,130,.6)'; for (const x of [-1, 1]) { g.beginPath(); g.arc(h * .5 + x * h * .125, h * .57, h * .035, 0, TAU); g.fill(); } } });
  const top = piece(h, h, '#fff3dd', g => { for (const [x, y, q] of [[-.11, 0, .075], [0, -.035, .095], [.11, 0, .075]]) { g.beginPath(); g.arc(h * (.5 + x), h * (.5 + y), h * q, 0, TAU); g.fill(); } }, { thick: h * .03 });
  const scarf = piece(h, h, '#2f8fd8', g => { g.lineWidth = h * .085; g.beginPath(); g.arc(h * .5, h * .38, h * .2, .35, Math.PI - .35); g.stroke(); g.beginPath(); g.moveTo(h * .6, h * .56); g.lineTo(h * .65, h * .72); g.stroke(); }, { thick: h * .025, paint: g => { g.fillStyle = 'rgba(255,241,214,.9)'; for (const x of [.37, .47, .57]) g.fillRect(h * x, h * .4, h * .03, h * .24); g.fillRect(h * .5, h * .67, h * .3, h * .025); } });
  return { h, wool, leg, ear, face, top, scarf };
}
export function drawSheep(g, S, x, y, look, o) { // o: hop 0..1, tilt, open, joy, t
  const h = S.h, up = o.hop * h * .22; g.save(); g.translate(x, y - up);
  const q = 1 + .05 * o.hop - (o.squash || 0) * .12; g.scale(2 - q, q);
  for (const [i, k] of [[-1, 0], [1, 1]]) { g.save(); g.translate(i * h * .14, h * .25); g.rotate(i * -.35 * o.hop); put(g, S.leg, -S.leg.w / 2, -h * .1); g.restore(); }
  for (const i of [-1, 1]) { g.save(); g.translate(i * h * .33, h * .06); g.rotate(i * (-.5 - 1.9 * o.joy - .25 * o.joy * Math.sin(o.t * 14))); put(g, S.leg, -S.leg.w / 2, -h * .1); g.restore(); }
  put(g, S.wool, -S.wool.w / 2, -S.wool.h / 2); put(g, S.scarf, -h / 2, -h * .5);
  g.translate(0, -h * .12); g.rotate(o.tilt || 0);
  for (const i of [-1, 1]) { g.save(); g.translate(i * h * .22, -h * .03); g.rotate(i * (.35 - .5 * o.joy)); g.scale(-i, 1); put(g, S.ear, -S.ear.w / 2, -S.ear.h / 2); g.restore(); }
  put(g, S.face, -h / 2, -h / 2); put(g, S.top, -h / 2, -h * .5 - h * .17);
  const r = h * .062, lx = look[0] - x, ly = look[1] - y; for (const i of [-1, 1]) eye(g, i * h * .075, -h * .03, r, lx, ly, o.open);
  g.strokeStyle = '#2a1a26'; g.fillStyle = '#ff8f98'; g.lineWidth = h * .018; g.beginPath(); if (o.joy > .3) { g.arc(0, h * .075, h * .05, 0, Math.PI); g.closePath(); g.fill(); } else g.arc(0, h * .065, h * .035, .3, Math.PI - .3); g.stroke(); g.restore();
}

// ---------- loose bits ----------
export function bits(C, pass, cols) {
  const cs = pass === 1 ? [C.road, light(C.road, .2), C.stitch, C.stitch] : pass === 2 ? [...C.flowers, C.leaves[0]] : cols;
  return cs.map((c, i) => piece(34, 34, c, g => { g.translate(17, 17); g.rotate(i); g.beginPath(); if (pass === 1) i < 2 ? g.roundRect(-8, -6, 16, 12, 4) : g.roundRect(-8, -2.5, 16, 5, 2.5); else if (pass === 2) g.ellipse(0, 0, 9, 5.5, 0, 0, TAU); else g.arc(0, 0, 7 + i * 1.6, 0, TAU); g.fill(); }, { thick: pass === 3 ? 3.4 : 2, texA: .3, shadow: .16, hi: .8, lo: .25 }));
}

// ---------- buttons ----------
export function slab(el, colour, draw, o = {}) {
  el.querySelector('canvas')?.remove(); const w = el.offsetWidth, h = el.offsetHeight, e = 26, R0 = o.r ?? Math.min(h * .3, 40);
  const box = (g, y = 0) => { g.beginPath(); g.roundRect(e, e + y, w, h - 8, R0); g.fill(); };
  const l = layer(w + e * 2, h + e * 2), side = piece(l.w, l.h, dark(colour, .32), g => { box(g); box(g, 8); }, { thick: 6 }); put(l.g, side, 0, 0);
  put(l.g, piece(l.w, l.h, colour, g => box(g), { thick: 5, shadow: 0, texA: o.texA ?? 1, paint: g => { const q = g.createLinearGradient(0, e, w * .4, e + h); q.addColorStop(0, 'rgba(255,240,200,.26)'); q.addColorStop(1, 'rgba(40,0,30,.14)'); g.fillStyle = q; g.fillRect(0, 0, l.w, l.h);
    if (o.stitch !== false) { g.setLineDash([11, 9]); g.lineWidth = 4; g.lineCap = 'round'; for (const [d, c] of [[1.5, 'rgba(30,0,20,.35)'], [0, o.thread || 'rgba(255,241,214,.8)']]) { g.strokeStyle = c; g.beginPath(); g.roundRect(e + 12 + d * .6, e + 12 + d, w - 24, h - 32, Math.max(6, R0 - 11)); g.stroke(); } } } }), 0, 0);
  if (draw) { l.g.save(); l.g.translate(e, e); draw(l.g, w, h - 8); l.g.restore(); }
  Object.assign(l.c.style, { left: -e + 'px', top: -e + 'px', width: l.w + 'px', height: l.h + 'px' }); el.prepend(l.c);
}
export function icon(g, kind, x, y, r, c) {
  const s = r * 3.2, o = s / 2, p = piece(s, s, c, q => {
    q.lineWidth = r * .42; q.beginPath();
    if (kind === 'play') { q.lineWidth = r * .5; q.moveTo(o - r * .5, o - r * .72); q.lineTo(o + r * .72, o); q.lineTo(o - r * .5, o + r * .72); q.closePath(); q.fill(); q.stroke(); }
    if (kind === 'back' || kind === 'next') { const k = kind === 'back' ? -1 : 1; q.moveTo(o - k * r * .8, o); q.lineTo(o + k * r * .75, o); q.moveTo(o + k * r * .1, o - r * .7); q.lineTo(o + k * r * .8, o); q.lineTo(o + k * r * .1, o + r * .7); q.stroke(); }
    if (kind === 'loud' || kind === 'quiet') { q.lineWidth = r * .22; q.moveTo(o - r * .85, o - r * .28); q.lineTo(o - r * .5, o - r * .28); q.lineTo(o - r * .02, o - r * .72); q.lineTo(o - r * .02, o + r * .72); q.lineTo(o - r * .5, o + r * .28); q.lineTo(o - r * .85, o + r * .28); q.closePath(); q.fill(); q.stroke(); q.beginPath(); if (kind === 'loud') { q.arc(o + r * .05, o, r * .45, -.8, .8); q.stroke(); q.beginPath(); q.arc(o + r * .05, o, r * .88, -.8, .8); q.stroke(); } else { q.moveTo(o + r * .4, o - r * .32); q.lineTo(o + r * .98, o + r * .32); q.moveTo(o + r * .98, o - r * .32); q.lineTo(o + r * .4, o + r * .32); q.stroke(); } }
    if (kind === 'moon') { q.arc(o, o, r * .85, 0, TAU); q.fill(); q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.arc(o + r * .42, o - r * .25, r * .7, 0, TAU); q.fill(); }
  }, { thick: r * .12, texA: .6 }); put(g, p, x - o, y - o);
}
export function clayLine(g, paths, w, c, W, H) { put(g, piece(W, H, c, q => strokeAll(q, paths, w), { thick: w * .16, texA: .6 }), 0, 0); }
