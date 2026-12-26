// Where the helper (car, bee or paint blob) stands: behind or beside the spot being traced, never on the road just ahead.
// Positions of things on the screen only; the pointer is not read or changed here.

// The radius, in CSS pixels, of the circle round its centre that holds everything the helper's picture paints, wings included.
export function extent(p, ratio) {
  const l = p.l, mid = l.w / 2;
  const reach = (layer, matrix) => {
    const d = layer.c.getContext('2d').getImageData(0, 0, layer.c.width, layer.c.height).data; let far = 0;
    for (let y = 0; y < layer.c.height; y += 1) for (let x = 0; x < layer.c.width; x += 1) if (d[(y * layer.c.width + x) * 4 + 3] > 12) { const [u, v] = matrix(x / ratio, y / ratio); far = Math.max(far, Math.hypot(u, v)); }
    return far;
  };
  let r = reach(l, (x, y) => [x - mid, y - l.h / 2]);
  if (p.wing) for (const turn of [.2, .5, .8]) r = Math.max(r, reach(p.wing, (x, y) => { const u = x - p.wing.w / 2 - 2, v = y - p.wing.h * .98; return [u * Math.cos(turn) - v * Math.sin(turn), u * Math.sin(turn) + v * Math.cos(turn)]; }));
  return r;
}

const TURNS = [0, .7, -.7, 1.4, -1.4, 2.1, -2.1, 2.8, -2.8], FAR = [1, 1.3, 1.7, 2.3, 3.2];
export function placeBeside({ x, y, dir, ahead, clear, back, W, H, edge, key, from, step }) {
  const free = q => q && q[0] > edge && q[0] < W - edge && q[1] > edge && q[1] < H - edge && ahead.every(a => Math.hypot(q[0] - a[0], q[1] - a[1]) >= clear);
  const spot = k => { if (k === 'road') return back(clear * 1.08); const [f, t] = k; return [x - Math.cos(dir + TURNS[t]) * clear * FAR[f] * 1.02, y - Math.sin(dir + TURNS[t]) * clear * FAR[f] * 1.02]; };
  let chosen = key != null && free(spot(key)) ? key : null;
  if (chosen == null && free(spot('road'))) chosen = 'road';
  for (let f = 0; chosen == null && f < FAR.length; f++) for (let t = 0; chosen == null && t < TURNS.length; t++) if (free(spot([f, t]))) chosen = [f, t];
  if (chosen == null) return null; // no free place: better not drawn than drawn on the road
  const to = spot(chosen), glide = from && [from[0] + (to[0] - from[0]) * step, from[1] + (to[1] - from[1]) * step];
  return { key: chosen, at: free(glide) ? glide : to };
}
