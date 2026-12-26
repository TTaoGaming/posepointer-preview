// Made from plugins/hand-looks/looks/rune.ts by scripts/plugins.mjs. Do not edit here.
/* eslint-disable @typescript-eslint/no-unused-vars */
/* global FontFace, URL, document, fetch, performance, window */
// flagship/hand-model.js
var shell_look_default = { handModel: { bones: { usual: { thumb: 1, index: 0.88, middle: 1, ring: 0.93, little: 0.76 }, over: 1.2, most: 1.4, shortest: 0.95, longest: 1.2, learnPerS: 0.09, rememberMs: 1e3 }, cue: { point: { indexMax: 30, outerMin: 44, keepIndexMax: 42, keepOuterMin: 31 }, open: { indexMax: 30, outerMax: 23, keepMax: 39 }, fist: { min: 70, keepMin: 55 }, press: { closeSpeedMin: 70, indexSpeedMax: 65, indexSpeedBeforeMax: 85, indexLookAheadS: 0.05, indexMax: 35, jumpCurlMin: 55, jumpSpeedMin: 140, jumpReopenSpeedMax: 650 }, lift: { indexMax: 30, outerMax: 38, openSpeedMin: 75 } }, shapes: { pointReach: 1.15, armPointReach: 1.25, foldReach: 1.15, palmThumbGap: 0.065, palmFingerReach: 0.07, palmThumbGapOfHand: 0.36, palmFingerReachOfHand: 0.39, thumbBendMax: 45, thumbUpright: 0.65, nearlyStraight: 39 }, stroke: { indexMax: 42, outerMin: 44, indexChangeMax: 25, outerChangeMax: 55, sizeMin: 0.75, sizeMax: 1.33, jumpHandSizes: 2, shapeSlack: 0.6, carryMs: 100, farShare: 0.5 }, learn: { steady: 0.03, openMax: 0.02, pointMin: 0.09, spanMin: 0.05, downShare: 0.72, raiseMax: 0.02, keep: 9, forgetMs: 150 }, ownFold: { steady: 0.05, steadyMs: 90, spanMin: 0.45, apartMax: 0.35, down: 0.55, lift: 0.3, paceMin: 0.3, keep: 12, forgetMs: 1e3 }, range: { leadMs: 50, leadMaxMs: 75, horizonMs: 33, horizonMaxMs: 50, aligned: 0.9, finishStepMax: 0.15, previewOfHand: 0.5 }, cursor: { restSpeed: 0.0225, rampSpeed: 0.0525, speedMax: 3, straight: 0.76, hoverMaxMs: 33, forgetMs: 140, holdMs: 120, glideFps: 15, moveMinPx: 1.5, quietMaxPx: 1.5, quietBasePx: 0.65, noiseStartPx: 0.75, noiseShare: 0.15, holdBackPx: 0.72, rampBasePx: 2, rampQuiet: 2 }, drawn: { minCutoff: 1, beta: 10, alpha: 0.5, leadMs: 40, maxLead: 0.08 }, ahead: { desp: { alpha: 0.5, maxLead: 0.08 }, mass: { memoryMs: 60, maxLead: 0.08 }, kalman: { accelNoise: 2e-8, measureNoise: 2e-5, maxLead: 0.08 }, rapier: { alpha: 0.75, maxLead: 0.08, dampingPerS: 1, accelMs: 15, speedGate: 0.08, brakeGain: 5, stepMs: 8 } }, reading: { scoreMin: 0.5, settle: 0.5, backwardDeg: -40 }, clinical: { on: true, moves: false, study: { name: "Gu 2026, 59 people, 118 hands, hand goniometer", link: "https://doi.org/10.1177/00368504261460247", within: 10, from: "published" }, spreads: 1.64, fullBarAt: 0.6, cantTellOver: 40, rough: { over: 20, reach: 1.96, words: "Rough guess, wide range" }, steepest: 2.8, leastNearer: 2, mostWorse: 0.5, leastMovement: 0.9, view: { front: 0.87, edge: 0.5, turnedTimes: 2 }, fist: { knuckle: { from: 30, to: 60 }, middle: { from: 50, to: 80 }, half: 45 }, joints: { "thumb.mcp": { straight: { miss: -1.18, spread: 2.88 }, bent: { miss: -0.22, spread: 2.98 }, reach: 50, leastStraight: 10, leastBent: 20, low: -40, high: 90 }, "thumb.ip": { straight: { miss: -3.07, spread: 3.78 }, bent: { miss: -2.44, spread: 4.29 }, reach: 80, leastStraight: 10, leastBent: 20, low: -60, high: 100 }, "index.mcp": { straight: { miss: 1.71, spread: 2.17 }, bent: { miss: -12, spread: 10.64 }, reach: 90, leastStraight: 10, leastBent: 20, low: -45, high: 110 }, "index.pip": { straight: { miss: 1.46, spread: 2.42 }, bent: { miss: 14.28, spread: 16.44 }, reach: 100, leastStraight: 10, leastBent: 25, low: -60, high: 130 }, "index.dip": { straight: { miss: -0.98, spread: 3.12 }, bent: { miss: -3.66, spread: 11.07 }, reach: 70, leastStraight: 10, leastBent: 20, low: -60, high: 100 }, "middle.mcp": { straight: { miss: 1.4, spread: 1.56 }, bent: { miss: -12.98, spread: 11.91 }, reach: 90, leastStraight: 10, leastBent: 20, low: -45, high: 110 }, "middle.pip": { straight: { miss: 1.83, spread: 2.92 }, bent: { miss: 17.68, spread: 15.57 }, reach: 100, leastStraight: 10, leastBent: 25, low: -60, high: 130 }, "middle.dip": { straight: { miss: -1.15, spread: 3.05 }, bent: { miss: -6.04, spread: 11.73 }, reach: 70, leastStraight: 10, leastBent: 20, low: -60, high: 100 }, "ring.mcp": { straight: { miss: 1.3, spread: 2 }, bent: { miss: -10.17, spread: 11.45 }, reach: 90, leastStraight: 10, leastBent: 20, low: -45, high: 110 }, "ring.pip": { straight: { miss: 1.45, spread: 3.25 }, bent: { miss: 26.99, spread: 17.48 }, reach: 100, leastStraight: 10, leastBent: 25, low: -60, high: 130 }, "ring.dip": { straight: { miss: -3.17, spread: 3.39 }, bent: { miss: -2.33, spread: 15.32 }, reach: 70, leastStraight: 10, leastBent: 20, low: -60, high: 100 }, "little.mcp": { straight: { miss: 1.57, spread: 2.35 }, bent: { miss: -17.79, spread: 16.72 }, reach: 90, leastStraight: 10, leastBent: 20, low: -45, high: 110 }, "little.pip": { straight: { miss: -3.21, spread: 3.5 }, bent: { miss: 36.95, spread: 22.41 }, reach: 100, leastStraight: 10, leastBent: 25, low: -60, high: 130 }, "little.dip": { straight: { miss: -5.08, spread: 4.22 }, bent: { miss: 2.64, spread: 17.75 }, reach: 70, leastStraight: 10, leastBent: 20, low: -60, high: 100 } } }, repeat: { closedAt: 0.6, openAt: 0.4, fingers: 3, cantTellOver: 40 }, path: { carryOnLostLine: true, endAtRest: { stillPx: 6, stepPx: 20, restMs: 60, leastMs: 30, waitMs: 90 }, steadyPress: false, betweenPoints: false, boundedHand: false } } };
var written = shell_look_default.handModel;
var tune = JSON.parse(JSON.stringify(written));
var DEG = 180 / Math.PI;
var RAD = Math.PI / 180;
var INSIDE = Array.from({ length: 21 }, () => ({ x: 0.5, y: 0.5 }));
var OPENXR_JOINTS = [
  "PALM",
  "WRIST",
  "THUMB_METACARPAL",
  "THUMB_PROXIMAL",
  "THUMB_DISTAL",
  "THUMB_TIP",
  ...["INDEX", "MIDDLE", "RING", "LITTLE"].flatMap((f) => ["METACARPAL", "PROXIMAL", "INTERMEDIATE", "DISTAL", "TIP"].map((j) => `${f}_${j}`))
];
var sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
var mul2 = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
var dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var len3 = (a) => Math.hypot(a[0], a[1], a[2]);
var norm = (a) => {
  const l = len3(a);
  return l > 1e-12 ? mul2(a, 1 / l) : [0, 0, 0];
};
var finite = (p) => Array.isArray(p) && p.length >= 3 && Number.isFinite(p[0]) && Number.isFinite(p[1]) && Number.isFinite(p[2]);
var get = (a, i) => a[i];
var SEGMENTS = [
  { id: "palm", a: 0, b: 9, anchor: "a", ref: "lat", stretch: false },
  { id: "mc1", a: 1, b: 2, anchor: "b", ref: "nrm", stretch: true },
  { id: "pp1", a: 2, b: 3, anchor: "a", ref: "nrm", stretch: true },
  { id: "dp1", a: 3, b: 4, anchor: "a", ref: "nrm", stretch: true },
  ...[5, 9, 13, 17].flatMap((k, i) => [
    { id: `mc${i + 2}`, a: 0, b: k, anchor: "b", ref: "lat", stretch: false },
    { id: `pp${i + 2}`, a: k, b: k + 1, anchor: "a", ref: "lat", stretch: true },
    { id: `mp${i + 2}`, a: k + 1, b: k + 2, anchor: "a", ref: "lat", stretch: true },
    { id: `dp${i + 2}`, a: k + 2, b: k + 3, anchor: "a", ref: "lat", stretch: true }
  ]),
  { id: "forearm", a: "elbow", b: 0, anchor: "b", ref: "lat", stretch: true },
  { id: "upperarm", a: "shoulder", b: "elbow", anchor: "b", ref: "arm", stretch: true }
];
var SEGMENT_INDEX = Object.fromEntries(SEGMENTS.map((s, i) => [s.id, i]));
var STRETCH = [0.7, 1.4];
var ARM_STRETCH = [0.75, 1.25];
function apply(M, v) {
  const m = (i) => M[i];
  return [m(0) * v[0] + m(1) * v[1] + m(2) * v[2] + m(9), m(3) * v[0] + m(4) * v[1] + m(5) * v[2] + m(10), m(6) * v[0] + m(7) * v[1] + m(8) * v[2] + m(11)];
}
function refAxes(J) {
  return { lat: norm(sub3(get(J, 5), get(J, 17))), nrm: norm(cross3(sub3(get(J, 5), get(J, 0)), sub3(get(J, 17), get(J, 0)))) };
}
function frame(d, r, fallback) {
  let e = sub3(r, mul2(d, dot3(r, d)));
  if (len3(e) < 0.2) e = sub3(fallback, mul2(d, dot3(fallback, d)));
  e = norm(e);
  return [d, e, cross3(d, e)];
}
function palmSize(J) {
  const to = (a, b) => len3(sub3(get(J, a), get(J, b)));
  return to(0, 5) + to(0, 17) + to(5, 17) + to(0, 9);
}
function segmentMatrix(R0, R, s, k) {
  const F0 = frame(...R0), F = frame(...R), Lm = [], AX = [0, 1, 2];
  for (const r of AX) for (const c of AX) Lm.push(F[0][r] * F0[0][c] + F[1][r] * F0[1][c] + F[2][r] * F0[2][c]);
  const d0 = R0[0], out = new Float64Array(12);
  for (const r of AX) for (const c of AX) {
    let v = 0;
    for (const m of AX) v += get(Lm, r * 3 + m) * ((m === c ? 1 : 0) + (k - 1) * d0[m] * d0[c]);
    out[r * 3 + c] = s * v;
  }
  return out;
}
function pin(M, from, to) {
  const w = apply(M, from);
  M[9] = get(M, 9) + (to[0] - w[0]);
  M[10] = get(M, 10) + (to[1] - w[1]);
  M[11] = get(M, 11) + (to[2] - w[2]);
  return M;
}
function poseChains(rest, cmc, H, s, A0, A, fitted) {
  const rot = segmentMatrix([norm(sub3(get(rest, 9), get(rest, 0))), A0.lat, A0.nrm], [norm(sub3(get(H, 9), get(H, 0))), A.lat, A.nrm], s, 1);
  pin(rot, get(rest, 0), get(H, 0));
  const points = H.slice(), roots = {};
  const at5 = (a, b, length2, fallback) => {
    const v = sub3(b, a), d = len3(v);
    return add3(a, mul2(d > 1e-8 ? mul2(v, 1 / d) : fallback, length2));
  };
  for (let finger2 = 0; finger2 < 5; finger2++) {
    const start = 1 + finger2 * 4, end = start + 3, c0 = get(cmc, finger2), c = apply(rot, c0);
    roots[start] = c;
    if (fitted) continue;
    if (finger2 === 0) points[start] = c;
    else {
      const base = len3(sub3(get(rest, start), c0)) * s, observed2 = len3(sub3(get(H, start), c));
      const limit = Math.min(base * 1.12, Math.max(base * 0.88, observed2));
      points[start] = at5(c, get(H, start), limit, norm(sub3(apply(rot, get(rest, start)), c)));
    }
    const lengths = {}, directions = {};
    let sum = 0, observed = 0;
    for (let j = start; j < end; j++) {
      const r = len3(sub3(get(rest, j + 1), get(rest, j))) * s, v = sub3(get(H, j + 1), j === start ? get(points, start) : get(H, j));
      lengths[j] = r;
      sum += r;
      observed += len3(v);
      directions[j] = len3(v) > 1e-8 ? norm(v) : norm(sub3(apply(rot, get(rest, j + 1)), apply(rot, get(rest, j))));
    }
    const proportion = Math.max(0.8, Math.min(1.1, observed / sum)), root = get(points, start), tip = get(H, end);
    for (let j = start; j < end; j++) lengths[j] = get(lengths, j) * proportion;
    if (len3(sub3(tip, root)) >= sum * proportion) {
      const axis = norm(sub3(tip, root));
      for (let j = start; j < end; j++) points[j + 1] = add3(get(points, j), mul2(axis, get(lengths, j)));
    } else for (let pass = 0; pass < 9; pass++) {
      points[end] = tip;
      for (let j = end - 1; j >= start; j--) points[j] = at5(get(points, j + 1), get(points, j), get(lengths, j), mul2(get(directions, j), -1));
      points[start] = root;
      for (let j = start; j < end; j++) points[j + 1] = at5(get(points, j), get(points, j + 1), get(lengths, j), get(directions, j));
      if (len3(sub3(get(points, end), tip)) < sum * 1e-3) break;
    }
  }
  return { points, roots };
}
function solve(rest, live) {
  const stretchY = live?.stretchY && live.stretchY > 0 ? live.stretchY : 1;
  const H = stretchY === 1 ? live?.hand : live?.hand?.map((p) => [p[0], p[1] / stretchY, p[2]]);
  if (!live || !Array.isArray(H) || H.length < 21 || !H.slice(0, 21).every(finite)) return null;
  const hand = H, s = palmSize(hand) / palmSize(rest);
  if (!(s > 1e-6) || !Number.isFinite(s)) return null;
  const A0 = refAxes(rest), A = refAxes(hand), mats = new Float64Array(SEGMENTS.length * 12);
  const elbow = finite(live.elbow) ? live.elbow : null, shoulder = elbow && finite(live.shoulder) ? live.shoulder : null;
  const has = { forearm: !!elbow, upperarm: !!shoulder };
  const chain = rest.cmc ? poseChains(rest, rest.cmc, hand, s, A0, A, live.fitted) : null;
  const J = { ...chain?.points ?? hand, elbow, shoulder };
  const of2 = (from, k) => from[k];
  SEGMENTS.forEach((seg, i) => {
    let M;
    if (seg.id === "forearm" && !has.forearm || seg.id === "upperarm" && !has.upperarm) {
      const from = SEGMENT_INDEX[seg.id === "forearm" ? "palm" : "forearm"] * 12;
      M = mats.slice(from, from + 12);
    } else {
      const mc = chain && seg.id.startsWith("mc") && seg.a === 0, b1 = seg.b;
      const a0 = mc ? get(rest.cmc, (b1 - 1) / 4) : of2(rest, seg.a), b0 = of2(rest, seg.b);
      const a = mc ? get(chain.roots, b1) : of2(J, seg.a), b = seg.id === "palm" ? get(hand, 9) : of2(J, seg.b);
      const d0 = norm(sub3(b0, a0)), d = norm(sub3(b, a));
      let r0, r;
      if (seg.ref === "arm") {
        r0 = cross3(d0, norm(sub3(get(rest, 0), of2(rest, "elbow"))));
        r = cross3(d, norm(sub3(get(hand, 0), elbow)));
        if (len3(r) < 0.15 || len3(r0) < 0.15) {
          r0 = A0.nrm;
          r = A.nrm;
        }
      } else {
        r0 = A0[seg.ref];
        r = A[seg.ref];
      }
      const other = seg.ref === "lat" ? "nrm" : "lat", lim = seg.id === "forearm" || seg.id === "upperarm" ? ARM_STRETCH : STRETCH;
      const k = mc || seg.stretch ? Math.max(lim[0], Math.min(lim[1], len3(sub3(b, a)) / (s * len3(sub3(b0, a0)) || 1))) : 1;
      M = segmentMatrix([d0, r0, A0[other]], [d, r, A[other]], s, k);
      M[9] = M[10] = M[11] = 0;
      if (seg.anchor === "a") pin(M, a0, a);
      else pin(M, b0, b);
    }
    mats.set(M, i * 12);
    if (seg.id === "palm") J[1] = apply(M, get(rest, 1));
  });
  if (stretchY !== 1) for (let o = 0; o < mats.length; o += 12) for (const i of [3, 4, 5, 10]) mats[o + i] = get(mats, o + i) * stretchY;
  return mats.every(Number.isFinite) ? { mats, scale: s, has } : null;
}
var digits = Object.freeze(["thumb", "index", "middle", "ring", "little"]);
var FALLBACK_DT_S = 1 / 60;
var OUTER = [[12, 10], [16, 14], [20, 18]];
var ALL = [[8, 6], ...OUTER];
var DEG2 = 180 / Math.PI;
var ROUNDING = Number.EPSILON * 8;

// flagship/anatomy/rig.mjs
function boneSegment(name) {
  const n = name.toLowerCase();
  if (CARPALS.some((c) => n.includes(c))) return "palm";
  if (n.includes("radius") || n.includes("ulna")) return "forearm";
  if (n.includes("humerus")) return "upperarm";
  if (n.includes("first metacarpal")) return "mc1";
  if (n.includes("phalanx") && n.includes("thumb")) return n.includes("proximal") ? "pp1" : "dp1";
  for (const [i, f] of FINGERS3.entries()) {
    if (n.includes(f.mc)) return `mc${i + 2}`;
    if (n.includes("phalanx") && n.includes(`${f.key} finger`)) {
      return (n.includes("proximal") ? "pp" : n.includes("middle phalanx") ? "mp" : "dp") + (i + 2);
    }
  }
  return null;
}
function decodeAsset(doc, buffer) {
  const bytes = buffer instanceof ArrayBuffer ? buffer : buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
  return doc.parts.map((p) => {
    const q = new Int16Array(bytes, p.positions, p.vertexCount * 3);
    const positions = new Float32Array(q.length);
    for (let i = 0; i < q.length; i++) positions[i] = q[i] * doc.quant;
    const indices = p.index32 ? new Uint32Array(bytes, p.indices, p.indexCount) : new Uint16Array(bytes, p.indices, p.indexCount);
    return { id: p.id, name: p.name, system: p.system, positions, indices };
  });
}
function mirrorParts(parts) {
  return parts.map((p) => {
    const positions = p.positions.slice();
    for (let i = 0; i < positions.length; i += 3) positions[i] = -positions[i];
    const indices = p.indices.slice();
    for (let i = 0; i < indices.length; i += 3) {
      const t = indices[i + 1];
      indices[i + 1] = indices[i + 2];
      indices[i + 2] = t;
    }
    return { ...p, positions, indices };
  });
}
function centroid(pos) {
  const c = [0, 0, 0], n = pos.length / 3;
  for (let i = 0; i < pos.length; i += 3) {
    c[0] += pos[i];
    c[1] += pos[i + 1];
    c[2] += pos[i + 2];
  }
  return mul22(c, 1 / n);
}
function boneAxis(pos) {
  const c = centroid(pos), C = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  for (let i = 0; i < pos.length; i += 3) {
    const d = [pos[i] - c[0], pos[i + 1] - c[1], pos[i + 2] - c[2]];
    for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) C[r * 3 + k] += d[r] * d[k];
  }
  let v = [0.3, 0.9, 0.2];
  for (let it = 0; it < 60; it++) v = norm2([dot2(C.slice(0, 3), v), dot2(C.slice(3, 6), v), dot2(C.slice(6, 9), v)]);
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < pos.length; i += 3) {
    const t = (pos[i] - c[0]) * v[0] + (pos[i + 1] - c[1]) * v[1] + (pos[i + 2] - c[2]) * v[2];
    if (t < lo) lo = t;
    if (t > hi) hi = t;
  }
  return { c, axis: v, ends: [add2(c, mul22(v, lo)), add2(c, mul22(v, hi))] };
}
function restSkeleton(parts) {
  const find = (words) => parts.find((p) => p.system === "skeletal" && words.every((w) => p.name.toLowerCase().includes(w)));
  const need = (words) => {
    const p = find(words);
    if (!p) throw new Error(`rest skeleton: no bone named ${words.join(" ")}`);
    return p;
  };
  const lunate = centroid(need(["lunate"]).positions), capitate = centroid(need(["capitate"]).positions);
  const ends2 = (words) => {
    const { ends: [e0, e1] } = boneAxis(need(words).positions);
    return len2(sub2(e0, lunate)) <= len2(sub2(e1, lunate)) ? [e0, e1] : [e1, e0];
  };
  const J = {};
  const radius = ends2(["radius"]), ulna = ends2(["ulna"]);
  J[0] = lerp2(mid(radius[0], ulna[0]), capitate, 0.35);
  const mc1 = ends2(["first metacarpal"]), pp1 = ends2(["proximal phalanx", "thumb"]), dp1 = ends2(["distal phalanx", "thumb"]);
  J[1] = mc1[0];
  J[2] = mid(mc1[1], pp1[0]);
  J[3] = mid(pp1[1], dp1[0]);
  J[4] = dp1[1];
  for (const f of FINGERS3) {
    const mc = ends2([f.mc]), pp = ends2(["proximal phalanx", `${f.key} finger`]);
    const mp = ends2(["middle phalanx", `${f.key} finger`]), dp = ends2(["distal phalanx", `${f.key} finger`]);
    const [m, p, d, t] = f.joints;
    J[m] = mid(mc[1], pp[0]);
    J[p] = mid(pp[1], mp[0]);
    J[d] = mid(mp[1], dp[0]);
    J[t] = dp[1];
  }
  const humerus = find(["humerus"]);
  if (humerus) {
    const { ends: [h0, h1] } = boneAxis(humerus.positions);
    const [hp, hd] = len2(sub2(h0, lunate)) > len2(sub2(h1, lunate)) ? [h0, h1] : [h1, h0];
    J.elbow = mid(hd, radius[1]);
    J.shoulder = hp;
  } else {
    J.elbow = mid(radius[1], ulna[1]);
  }
  return J;
}
function segDist(p, a, b) {
  const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2];
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y + (p[2] - a[2]) * z) / (x * x + y * y + z * z || 1)));
  return Math.hypot(p[0] - (a[0] + x * t), p[1] - (a[1] + y * t), p[2] - (a[2] + z * t));
}
function buildRig(parts, side = "right") {
  const src = side === "left" ? mirrorParts(parts) : parts;
  const rest = restSkeleton(src);
  const lines = SEGMENTS.map((s) => [rest[s.a], rest[s.b]]).map((l) => l[0] && l[1] ? l : null);
  const out = src.map((p) => {
    const normals = vertexNormals(p.positions, p.indices);
    const seg = p.system === "skeletal" ? boneSegment(p.name) : null;
    if (seg) return { ...p, normals, seg: SEGMENT_INDEX[seg] };
    const n = p.positions.length / 3, bind = { s: new Uint8Array(n * 2), w: new Float32Array(n * 2) };
    let upper = 0;
    for (let i = 0; i < n; i++) {
      const v = [p.positions[i * 3], p.positions[i * 3 + 1], p.positions[i * 3 + 2]];
      let b1 = -1, d1 = Infinity, b2 = -1, d2 = Infinity;
      lines.forEach((l, j) => {
        if (!l) return;
        const d = segDist(v, l[0], l[1]);
        if (d < d1) {
          b2 = b1;
          d2 = d1;
          b1 = j;
          d1 = d;
        } else if (d < d2) {
          b2 = j;
          d2 = d;
        }
      });
      const w1 = 1 / (d1 + 2e-3) ** 4, w2 = b2 >= 0 ? 1 / (d2 + 2e-3) ** 4 : 0;
      bind.s[i * 2] = b1;
      bind.s[i * 2 + 1] = Math.max(0, b2);
      bind.w[i * 2] = w1 / (w1 + w2);
      bind.w[i * 2 + 1] = w2 / (w1 + w2);
      if (b1 === SEGMENT_INDEX.upperarm) upper++;
    }
    return { ...p, normals, bind, upperShare: upper / n };
  });
  return { side, rest, parts: out };
}
function vertexNormals(pos, idx) {
  const n = new Float32Array(pos.length);
  for (let i = 0; i < idx.length; i += 3) {
    const [a, b, c] = [idx[i] * 3, idx[i + 1] * 3, idx[i + 2] * 3];
    const e1 = [pos[b] - pos[a], pos[b + 1] - pos[a + 1], pos[b + 2] - pos[a + 2]];
    const e2 = [pos[c] - pos[a], pos[c + 1] - pos[a + 1], pos[c + 2] - pos[a + 2]];
    const f = cross2(e1, e2);
    for (const k of [a, b, c]) {
      n[k] += f[0];
      n[k + 1] += f[1];
      n[k + 2] += f[2];
    }
  }
  for (let i = 0; i < n.length; i += 3) {
    const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1;
    n[i] /= l;
    n[i + 1] /= l;
    n[i + 2] /= l;
  }
  return n;
}
function skinPart(part, mats, outPos, outNrm) {
  const P = part.positions, N = part.normals, n = P.length / 3;
  for (let i = 0; i < n; i++) {
    const x = P[i * 3], y = P[i * 3 + 1], z2 = P[i * 3 + 2], nx = N[i * 3], ny = N[i * 3 + 1], nz = N[i * 3 + 2];
    let px2 = 0, py = 0, pz = 0, qx = 0, qy = 0, qz = 0;
    const count = part.bind ? 2 : 1;
    for (let j = 0; j < count; j++) {
      const w = part.bind ? part.bind.w[i * 2 + j] : 1;
      if (!w) continue;
      const o = (part.bind ? part.bind.s[i * 2 + j] : part.seg) * 12;
      px2 += w * (mats[o] * x + mats[o + 1] * y + mats[o + 2] * z2 + mats[o + 9]);
      py += w * (mats[o + 3] * x + mats[o + 4] * y + mats[o + 5] * z2 + mats[o + 10]);
      pz += w * (mats[o + 6] * x + mats[o + 7] * y + mats[o + 8] * z2 + mats[o + 11]);
      qx += w * (mats[o] * nx + mats[o + 1] * ny + mats[o + 2] * nz);
      qy += w * (mats[o + 3] * nx + mats[o + 4] * ny + mats[o + 5] * nz);
      qz += w * (mats[o + 6] * nx + mats[o + 7] * ny + mats[o + 8] * nz);
    }
    const l = Math.hypot(qx, qy, qz) || 1;
    outPos[i * 3] = px2;
    outPos[i * 3 + 1] = py;
    outPos[i * 3 + 2] = pz;
    outNrm[i * 3] = qx / l;
    outNrm[i * 3 + 1] = qy / l;
    outNrm[i * 3 + 2] = qz / l;
  }
}
var sub2;
var add2;
var mul22;
var dot2;
var cross2;
var len2;
var norm2;
var mid;
var lerp2;
var FINGERS3;
var CARPALS;
sub2 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
add2 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
mul22 = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
dot2 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
cross2 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
len2 = (a) => Math.hypot(a[0], a[1], a[2]);
norm2 = (a) => {
  const l = len2(a);
  return l > 1e-12 ? mul22(a, 1 / l) : [0, 0, 0];
};
mid = (a, b) => mul22(add2(a, b), 0.5);
lerp2 = (a, b, t) => add2(a, mul22(sub2(b, a), t));
FINGERS3 = [
  { key: "index", mc: "second metacarpal", joints: [5, 6, 7, 8] },
  { key: "middle", mc: "third metacarpal", joints: [9, 10, 11, 12] },
  { key: "ring", mc: "fourth metacarpal", joints: [13, 14, 15, 16] },
  { key: "little", mc: "fifth metacarpal", joints: [17, 18, 19, 20] }
];
CARPALS = ["capitate", "hamate", "lunate", "pisiform", "scaphoid", "trapezium", "trapezoid", "triquetral"];

// core/hand-model/openxr.ts
var OPENXR_JOINTS2 = [
  "PALM",
  "WRIST",
  "THUMB_METACARPAL",
  "THUMB_PROXIMAL",
  "THUMB_DISTAL",
  "THUMB_TIP",
  ...["INDEX", "MIDDLE", "RING", "LITTLE"].flatMap((f) => ["METACARPAL", "PROXIMAL", "INTERMEDIATE", "DISTAL", "TIP"].map((j) => `${f}_${j}`))
];
var SOURCE = [null, 0, 1, 2, 3, 4, null, 5, 6, 7, 8, null, 9, 10, 11, 12, null, 13, 14, 15, 16, null, 17, 18, 19, 20];

// plugins/hand-looks/bones.ts
async function scans(env, name) {
  const get2 = async (file) => {
    const r = await fetch(env.board(`anatomy/${file}`));
    if (!r.ok) throw Error(`anatomy ${r.status}`);
    return r;
  };
  const [doc, bin] = await Promise.all([get2(`${name}.json`).then((r) => r.json()), get2(`${name}.bin`).then((r) => r.arrayBuffer())]);
  return decodeAsset(doc, bin);
}
var anchors = Array.from({ length: 21 }, (_, source) => SOURCE.indexOf(source));
function rigPoints(hand, height) {
  return anchors.map((j) => {
    const p = hand.joints[j];
    return p ? [p.x, height - p.y, p.z] : [0, 0, 0];
  });
}

// plugins/hand-looks/port.ts
var PORT = "hand-look@1";

// plugins/hand-looks/stage.ts
function bounds(frame2) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const hand of frame2.hands) for (const j of hand.joints) {
    const pad = j.radius * 2 + 12;
    x0 = Math.min(x0, j.x - pad);
    y0 = Math.min(y0, j.y - pad);
    x1 = Math.max(x1, j.x + pad);
    y1 = Math.max(y1, j.y + pad);
  }
  x0 = Math.max(0, Math.floor(x0));
  y0 = Math.max(0, Math.floor(y0));
  x1 = Math.min(frame2.width, x1);
  y1 = Math.min(frame2.height, y1);
  return x1 > x0 && y1 > y0 ? { x: x0, y: y0, width: x1 - x0, height: y1 - y0 } : null;
}
async function openStage(env) {
  const T = await import(env.three);
  const canvas = document.createElement("canvas");
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setClearColor(0, 0);
  const scene = new T.Scene(), camera = new T.OrthographicCamera(0, 1, 1, 0, 0.1, 2e4);
  camera.position.set(0, 0, 1e4);
  scene.add(new T.HemisphereLight(16777215, 4608786, 2));
  const light = new T.DirectionalLight(16777215, 2.2);
  light.position.set(-0.4, 0.7, 1);
  scene.add(light);
  let boxW = 0, boxH = 0, sharp = 1, spent = 0, frames = 0;
  return {
    T,
    scene,
    /** Renders what is in the scene once, in picture pixels, onto a canvas of its own. */
    bake(width, height) {
      renderer.setSize(width, height, false);
      boxW = width;
      boxH = height;
      camera.left = 0;
      camera.right = width;
      camera.top = height;
      camera.bottom = 0;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
      const out = document.createElement("canvas");
      out.width = width;
      out.height = height;
      out.getContext("2d")?.drawImage(canvas, 0, 0);
      return out;
    },
    /** Hands a texture to the graphics chip before the first picture that needs it. */
    warm(texture) {
      renderer.initTexture(texture);
    },
    /** A mesh whose points are rewritten every frame. */
    mesh(positions, normals, indices, material) {
      const geometry = new T.BufferGeometry(), position = new T.BufferAttribute(positions, 3), normal = new T.BufferAttribute(normals, 3);
      geometry.setAttribute("position", position);
      geometry.setAttribute("normal", normal);
      geometry.setIndex(new T.BufferAttribute(indices, 1));
      const mesh = new T.Mesh(geometry, material);
      mesh.frustumCulled = false;
      mesh.visible = false;
      scene.add(mesh);
      return { mesh, position, normal };
    },
    render(g, frame2, edge) {
      const box = bounds(frame2);
      if (!box) return;
      const before = performance.now(), scale2 = (g.getTransform().a || 1) * sharp;
      const w = Math.ceil(box.width / 96) * 96, h = Math.ceil(box.height / 96) * 96;
      if (boxW !== Math.round(w * scale2) || boxH !== Math.round(h * scale2)) {
        boxW = Math.round(w * scale2);
        boxH = Math.round(h * scale2);
        renderer.setSize(boxW, boxH, false);
      }
      const top = frame2.height - box.y;
      camera.left = box.x;
      camera.right = box.x + w;
      camera.top = top;
      camera.bottom = top - h;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
      if (edge) {
        g.shadowColor = edge.color;
        g.shadowBlur = 1;
        const r = edge.width / 3;
        for (const [dx, dy] of [[r, 0], [-r, 0], [0, r], [0, -r]]) {
          g.shadowOffsetX = dx * scale2;
          g.shadowOffsetY = dy * scale2;
          g.drawImage(canvas, box.x, box.y, w, h);
        }
        g.shadowColor = "transparent";
        g.shadowBlur = g.shadowOffsetX = g.shadowOffsetY = 0;
      }
      g.drawImage(canvas, box.x, box.y, w, h);
      spent += performance.now() - before;
      if (++frames === 10) {
        if (spent / frames > 10 && sharp === 1) sharp = 0.6;
        spent = frames = 0;
      }
    },
    dispose() {
      renderer.dispose();
      renderer.forceContextLoss();
    }
  };
}

// plugins/hand-looks/rune-carving.ts
var RUNE = { f: 5792, u: 5794, "þ": 5798, o: 5805, r: 5809, k: 5812, h: 5821, n: 5823, i: 5825, a: 5830, s: 5836, t: 5840, b: 5843, m: 5849, l: 5850, R: 5863, " ": 5867 };
var runes = (text) => [...text].map((c) => String.fromCodePoint(RUNE[c] ?? 5867)).join("");
var VERSE = {
  Right: ["tauR fi tauia frintR", "hluti tauR arfrin uaks", "arfrin uaks hluti ris", "suti sikrun siklik klaþan"],
  Left: ["tauR fi tauia frintR", "tauR sialfR it sama", "ik uait ain at altri tauR", "tumR um tauþan huirn"]
};
var CODES = {
  "tauR fi tauia frintR": "aaaaaae5d67cdb14aa80d58e9fe35d47fef2522fd543e869bbffecde2746bd38bd87536bf87c3a29db347241e23a2b99c0ff3ab3383f41919c73fffff",
  "hluti tauR arfrin uaks": "aaaaaaf7167d8d58b7bdadcfd7c34387dfa0d4301543e86af3dfed9c2741ad3b1b87681af8db5a2578346f7fe3f2eb97465f05f33af5599b7d53fffff",
  "arfrin uaks hluti ris": "aaaaaaff7a7e9fffaefcf5aed1f2a1e4bcc258389563e86af2efe73c27ed2539e9c771b3f8aaba20ecb46bebe12c2b91213fd0fa3973959150a3fffff",
  "suti sikrun siklik klaþan": "aaaaaaf5e47e8f8abb5d89b8ddb239c1d9a95b29fd43ab69da7be35d7f9eb1ba0da76673f8223a20ca344b57e055a39b6d7fa3bd39e24d9f76a3fffff",
  "tauR sialfR it sama": "aaaaaae522fcdd5baad1358e7fa34ee39fa25eb11573e4681affe5df2716b13bc9c75cbbf869ba2c7b347173e0846b92683f77f138ace9979453fffff",
  "ik uait ain at altri tauR": "aaaaaaf63a7d013db18979eebf2225c33b2fdd2895638b89b259e1391fe8b13bf7c7681bf8f51a2425b47143e0c9cb91d93fa2bd397de59d4283fffff",
  "tumR um tauþan huirn": "aaaaaae413fedff5ba9dd58e81c379423808522fed6be828bbcfe3de27623d3b73877703f8dc7a24b6b478f9e322cb98f8fff4de3aa25d915953fffff"
};
var CODE_SIZE = 22;
function codeDots(line) {
  const hex = CODES[line] ?? "";
  return Array.from({ length: CODE_SIZE * CODE_SIZE }, (_, i) => (parseInt(hex[i >> 2] ?? "0", 16) >> 3 - (i & 3) & 1) === 1);
}
function splitLine(line, room = [0.46, 0.33, 0.21]) {
  const words = line.split(" ");
  let best = [line, "", ""], cost = Infinity;
  for (let a = 1; a < words.length - 1; a++) for (let b = a + 1; b < words.length; b++) {
    const parts = [words.slice(0, a).join(" "), words.slice(a, b).join(" "), words.slice(b).join(" ")];
    const worst = Math.max(...parts.map((t, i) => t.length / (room[i] ?? 1)));
    if (worst < cost) {
      cost = worst;
      best = parts;
    }
  }
  return best;
}
function carving(side) {
  const out = {};
  let n = side === "Right" ? 0 : 7;
  const bone = (name, text, line, part, from, to) => {
    n++;
    out[name] = { text: text || line, line, part, from, to, sway: n * 2.399 % (2 * Math.PI), waves: 1 + n * 0.618 % 1.4 };
  };
  const thumb = VERSE[side][3] ?? "", [t1, t2, t3] = splitLine(thumb);
  bone("mc1", t1, thumb, "head", 0.12, 0.45);
  bone("pp1", t2, thumb, "body", 0.45, 0.72);
  bone("dp1", t3, thumb, "tail", 0.72, 1);
  ["5", "4", "3", "2"].forEach((finger, i) => {
    const line = VERSE[side][i] ?? "", [a, b, c] = splitLine(line);
    bone(`mc${finger}`, a, line, "head", 0.12, 0.45);
    bone(`pp${finger}`, b, line, "body", 0.45, 0.68);
    bone(`mp${finger}`, c, line, "body", 0.68, 0.85);
    bone(`dp${finger}`, a, line, "tail", 0.85, 1);
  });
  return out;
}
var FONT = "PosePointerRunes";
var FACE_AT = [0.25, 0.75];
var FACE = 0.35;
var CUT = "#6a170a";
var LIP = "#fbf2da";
var STONE = "#f1e6c9";
var PIT = "#8d765a";
var SMALL = "#97805f";
var SMALL_TEXT = "deyr fé, deyja frændr · def fe(n): return n  # · theorem fe (n : Nat) : n = n := rfl · echo 'hluti rís' · ";
function cutLine(g, width, path, colour = CUT) {
  g.lineCap = "round";
  g.lineJoin = "round";
  g.save();
  g.translate(width * 0.45, width * 0.45);
  g.strokeStyle = LIP;
  g.lineWidth = width;
  g.beginPath();
  path();
  g.stroke();
  g.restore();
  g.strokeStyle = colour;
  g.lineWidth = width;
  g.beginPath();
  path();
  g.stroke();
}
function scale(g, cx, cy, half, dots) {
  g.save();
  g.translate(cx, cy);
  g.rotate(Math.PI / 4);
  const side = half * Math.SQRT2, dot5 = side * 0.84 / CODE_SIZE, start = -dot5 * CODE_SIZE / 2;
  g.fillStyle = PIT;
  for (let y = 0; y < CODE_SIZE; y++) for (let x = 0; x < CODE_SIZE; x++) if (dots[y * CODE_SIZE + x]) g.fillRect(start + x * dot5, start + y * dot5, dot5, dot5);
  g.strokeStyle = PIT;
  g.lineWidth = Math.max(0.8, side * 0.08);
  g.strokeRect(-side / 2, -side / 2, side, side);
  g.restore();
}
function head(g, w, h, mid2, glow) {
  const X = (x) => mid2 + (x - 0.5) * w, Y = (y) => y * h;
  const skull = () => {
    g.moveTo(X(0.14), Y(0.04));
    g.bezierCurveTo(X(-0.02), Y(0.3), X(0.02), Y(0.55), X(0.2), Y(0.7));
    g.bezierCurveTo(X(0.26), Y(0.82), X(0.1), Y(0.9), X(0.02), Y(0.97));
    g.bezierCurveTo(X(0.22), Y(1.02), X(0.42), Y(0.92), X(0.44), Y(0.76));
    g.lineTo(X(0.52), Y(0.9));
    g.lineTo(X(0.56), Y(0.66));
    g.lineTo(X(0.66), Y(0.8));
    g.bezierCurveTo(X(0.72), Y(0.92), X(0.86), Y(0.96), X(0.98), Y(0.86));
    g.bezierCurveTo(X(0.86), Y(0.82), X(0.84), Y(0.72), X(0.86), Y(0.58));
    g.bezierCurveTo(X(0.98), Y(0.44), X(0.96), Y(0.22), X(0.86), Y(0.04));
  };
  if (glow) {
    g.fillStyle = glow;
    g.beginPath();
    g.arc(X(0.54), Y(0.36), w * 0.13, 0, Math.PI * 2);
    g.fill();
    return;
  }
  g.beginPath();
  skull();
  g.closePath();
  g.fillStyle = "#d9a184";
  g.fill();
  cutLine(g, w * 0.085, skull);
  cutLine(g, w * 0.07, () => {
    g.moveTo(X(0.08), Y(0.06));
    g.lineTo(X(0.92), Y(0.12));
  });
  g.beginPath();
  g.ellipse(X(0.54), Y(0.36), w * 0.17, w * 0.2, 0, 0, Math.PI * 2);
  g.fillStyle = LIP;
  g.fill();
  cutLine(g, w * 0.07, () => g.ellipse(X(0.54), Y(0.36), w * 0.17, w * 0.2, 0, 0, Math.PI * 2));
  g.fillStyle = CUT;
  g.beginPath();
  g.arc(X(0.54), Y(0.38), w * 0.085, 0, Math.PI * 2);
  g.fill();
  cutLine(g, w * 0.06, () => {
    g.moveTo(X(0.2), Y(0.5));
    g.quadraticCurveTo(X(0.26), Y(0.16), X(0.6), Y(0.19));
  });
}
function paintSerpent(g, w, h, bone, glow = null, weight = 1) {
  const headLong = bone.part === "head" ? Math.min(h * 0.4, w * 1.5) : 0, tailLong = bone.part === "tail" ? h * 0.42 : 0;
  const top = tailLong, bottom = h - headLong;
  const mid2 = (y) => w / 2 + Math.sin(bone.sway + y / h * bone.waves * Math.PI) * w * 0.055;
  const half = w * 0.43;
  const along = (x) => () => {
    for (let i = 0; i <= 24; i++) {
      const y = top + (bottom - top) * i / 24;
      if (i) g.lineTo(mid2(y) + x, y);
      else g.moveTo(mid2(y) + x, y);
    }
  };
  const word = [...runes(bone.text.replace(/ /g, ""))];
  const tall = half * 1.12;
  const carveRunes = () => {
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.lineJoin = "round";
    g.lineCap = "round";
    g.font = `${tall}px ${FONT}`;
    let y = bottom - tall * 0.45;
    for (let i = 0; y > top + tall * 0.2 && word.length; i++) {
      const rune = word[i % word.length] ?? "";
      g.save();
      g.translate(mid2(y), y);
      g.rotate(-Math.PI / 2);
      g.lineWidth = tall * 0.045 * weight;
      if (!glow) {
        g.strokeStyle = g.fillStyle = LIP;
        g.strokeText(rune, -tall * 0.05, tall * 0.05);
      }
      g.strokeStyle = g.fillStyle = glow ?? CUT;
      g.strokeText(rune, 0, 0);
      g.fillText(rune, 0, 0);
      g.restore();
      y -= tall * 0.7;
    }
  };
  if (glow) {
    carveRunes();
    if (headLong) {
      g.save();
      g.translate(0, bottom);
      head(g, w, headLong, mid2(bottom), glow);
      g.restore();
    }
    return;
  }
  g.beginPath();
  along(-half)();
  for (let i = 24; i >= 0; i--) {
    const y = top + (bottom - top) * i / 24;
    g.lineTo(mid2(y) + half, y);
  }
  g.closePath();
  g.fillStyle = STONE;
  g.fill();
  const small = Math.max(2.5, w * 0.042);
  g.font = `${small}px monospace`;
  g.textAlign = "left";
  g.textBaseline = "middle";
  g.fillStyle = SMALL;
  for (const x of [-half * 0.92, -half * 0.66, half * 0.66, half * 0.92]) {
    g.save();
    g.translate(mid2(h / 2) + x, bottom);
    g.rotate(-Math.PI / 2);
    g.fillText(SMALL_TEXT.repeat(4).slice(bone.sway * 20 + x + half | 0), 0, 0, bottom - top);
    g.restore();
  }
  const dots = codeDots(bone.line), size = half * 0.19, rows = Math.max(1, Math.round((bottom - top) / (size * 2.3)));
  for (let r = 0; r < rows; r++) {
    const y = top + (r + 0.5) * (bottom - top) / rows;
    for (const side of [-1, 1]) scale(g, mid2(y) + side * half * 0.79, y + (side > 0 ? size * 0.5 : 0), size, dots);
  }
  for (const x of [-half, half]) cutLine(g, w * 0.07, along(x));
  for (const x of [-half * 0.59, half * 0.59]) cutLine(g, w * 0.033, along(x));
  carveRunes();
  if (headLong) {
    g.save();
    g.translate(0, bottom);
    head(g, w, headLong, mid2(bottom), null);
    g.restore();
  }
  if (tailLong) {
    const m = mid2(top);
    for (const side of [-1, 1]) cutLine(g, w * 0.065, () => {
      g.moveTo(m + side * half, top);
      g.quadraticCurveTo(m + side * half * 0.3, top * 0.8, m + side * w * 0.07, top * 0.55);
    });
    cutLine(g, w * 0.07, () => {
      g.moveTo(m - w * 0.3, top * 0.66);
      g.lineTo(m + w * 0.3, top * 0.6);
    });
    for (const [dx, dy] of [[-0.42, 0.14], [0, 0.02], [0.42, 0.14]]) {
      const leaf = () => {
        g.moveTo(m, top * 0.55);
        g.quadraticCurveTo(m + w * (dx - 0.17), top * 0.34, m + w * dx, top * dy);
        g.quadraticCurveTo(m + w * (dx + 0.17), top * 0.34, m, top * 0.55);
      };
      g.beginPath();
      leaf();
      g.fillStyle = "#d9a184";
      g.fill();
      cutLine(g, w * 0.05, leaf);
    }
  }
}
function paintWrist(g, w, h, side, glow = null) {
  const word = [...runes((VERSE[side][3] ?? "").replace(/ /g, ""))], tall = h * 0.17, dots = codeDots(VERSE[side][3] ?? "");
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineJoin = "round";
  const arch = (y, x) => y - Math.sin(Math.PI * x / w) * h * 0.13;
  [0.42, 0.78].forEach((at, band) => {
    const y = h * at;
    if (!glow) {
      for (const edge of [-tall * 0.62, tall * 0.62]) cutLine(g, h * 0.028, () => {
        for (let i = 0; i <= 20; i++) {
          const x = w * i / 20;
          if (i) g.lineTo(x, arch(y, x) + edge);
          else g.moveTo(x, arch(y, x) + edge);
        }
      });
      for (let x = tall / 2; x < w; x += tall * 1.05) scale(g, x, arch(y, x) + tall * 1.1, tall * 0.42, dots);
    }
    g.font = `${tall}px ${FONT}`;
    for (let i = 0, x = tall * 0.45; x < w; i++, x += tall * 0.74) {
      const rune = word[(i + band * 7) % Math.max(1, word.length)] ?? "";
      g.lineWidth = tall * 0.045;
      if (!glow) {
        g.strokeStyle = g.fillStyle = LIP;
        g.strokeText(rune, x + tall * 0.05, arch(y, x) + tall * 0.05);
      }
      g.strokeStyle = g.fillStyle = glow ?? CUT;
      g.strokeText(rune, x, arch(y, x));
      g.fillText(rune, x, arch(y, x));
    }
  });
}

// plugins/hand-looks/rune-sprites.ts
var sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var unit = (a) => {
  const l = Math.hypot(...a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
function ends(name) {
  if (name === "palm") return [0, 9];
  const found = /^(mc|pp|mp|dp)([1-5])$/.exec(name);
  if (!found) return null;
  const [, part, finger] = found, n = Number(finger);
  if (n === 1) return part === "mc" ? [1, 2] : part === "pp" ? [2, 3] : part === "dp" ? [3, 4] : null;
  const knuckle = n * 4 - 3;
  return part === "mc" ? [0, knuckle] : part === "pp" ? [knuckle, knuckle + 1] : part === "mp" ? [knuckle + 1, knuckle + 2] : [knuckle + 2, knuckle + 3];
}
var HAND = 380;
var PAD = 6;
function picture(rig, names, shoot, cutter) {
  const rest = (i) => rig.rest[i] ?? [0, 0, 0];
  const wrist = rest(0), hand = Math.hypot(...sub(rest(9), wrist)) || 1, k = HAND / hand;
  const flat = unit(cross(sub(rest(5), wrist), sub(rest(17), wrist)));
  const groups = /* @__PURE__ */ new Map();
  rig.parts.forEach((part, i) => {
    if (ends(names.get(part.seg) ?? "")) groups.set(part.seg, [...groups.get(part.seg) ?? [], i]);
  });
  let index = 1;
  const bones = [...groups].map(([segment, members]) => {
    const [from, to] = ends(names.get(segment) ?? "");
    const a = rest(from), b = rest(to), along = unit(sub(b, a));
    const square = dot(flat, along), palm = unit([flat[0] - along[0] * square, flat[1] - along[1] * square, flat[2] - along[2] * square]);
    const across = cross(along, palm), viewer = cross(across, along);
    if (segment === SEGMENT_INDEX.palm) index = Math.sign(dot(sub(rest(5), a), across)) || 1;
    const placedBones = members.map((at) => {
      const part = rig.parts[at], n = part.positions.length / 3;
      const positions = new Float32Array(n * 3), normals = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const p = sub([part.positions[i * 3] ?? 0, part.positions[i * 3 + 1] ?? 0, part.positions[i * 3 + 2] ?? 0], a);
        const q = [part.normals[i * 3] ?? 0, part.normals[i * 3 + 1] ?? 0, part.normals[i * 3 + 2] ?? 0];
        positions.set([dot(p, across) * k, dot(p, along) * k, dot(p, viewer) * k], i * 3);
        normals.set([dot(q, across), dot(q, along), dot(q, viewer)], i * 3);
      }
      return { at, placed: { positions, normals } };
    });
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const { placed } of placedBones) for (let i = 0; i < placed.positions.length; i += 3) {
      const x = placed.positions[i] ?? 0, y = placed.positions[i + 1] ?? 0;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
    const width = Math.ceil(x1 - x0) + PAD * 2, height = Math.ceil(y1 - y0) + PAD * 2;
    for (const { placed } of placedBones) for (let i = 0; i < placed.positions.length; i += 3) {
      placed.positions[i] = (placed.positions[i] ?? 0) - x0 + PAD;
      placed.positions[i + 1] = (placed.positions[i + 1] ?? 0) - y0 + PAD;
    }
    const length = Math.hypot(...sub(b, a)) * k, ax = PAD - x0, ay = height - (PAD - y0);
    const plain = shoot(placedBones, width, height), carver = cutter(names.get(segment) ?? "");
    const palm_ = segment === SEGMENT_INDEX.palm;
    const box = { x: width / 2, wide: (width - PAD * 2) * (palm_ ? 0.96 : 0.74), tall: height - PAD * 2 };
    const layer = (glow, backwards) => {
      const out = canvasOf(width, height), g = out.getContext("2d");
      if (!g || !carver) return out;
      if (!glow) g.drawImage(plain, 0, 0);
      g.globalCompositeOperation = glow ? "source-over" : "source-atop";
      g.translate(box.x, PAD);
      if (backwards) g.scale(-1, 1);
      g.translate(-box.wide / 2, 0);
      carver.cut(g, box.wide, box.tall, glow);
      return out;
    };
    const image = [outlined(layer(false, false)), outlined(layer(false, true))];
    return { image, light: [layer(true, false), layer(true, true)], ax, ay, length, from, to, at: carver?.at ?? 0 };
  });
  return { bones, index, hand: HAND };
}
function canvasOf(width, height) {
  const out = document.createElement("canvas");
  out.width = width;
  out.height = height;
  return out;
}
function outlined(image) {
  const out = document.createElement("canvas");
  out.width = image.width;
  out.height = image.height;
  const g = out.getContext("2d");
  if (!g) return image;
  g.shadowColor = "#06101a";
  for (const [x, y] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) {
    g.shadowOffsetX = x;
    g.shadowOffsetY = y;
    g.drawImage(image, 0, 0);
  }
  g.shadowColor = "transparent";
  g.drawImage(image, 0, 0);
  return out;
}
function lay(g, sprites, points, height, active, light = () => 0) {
  const at = (i) => {
    const p = points[i] ?? [0, 0, 0];
    return [p[0], height - p[1], p[2]];
  };
  const wrist = at(0), middle2 = at(9), knuckle = at(5);
  const size = Math.hypot(...sub(middle2, wrist));
  if (size < 8) return;
  const across = size / sprites.hand;
  const side = (knuckle[0] - wrist[0]) * -(middle2[1] - wrist[1]) + (knuckle[1] - wrist[1]) * (middle2[0] - wrist[0]);
  const mirror = (Math.sign(side) || 1) === sprites.index ? 1 : -1;
  g.save();
  if (!active) g.globalAlpha *= 0.62;
  for (const bone of [...sprites.bones].sort((p, q) => at(p.from)[2] + at(p.to)[2] - at(q.from)[2] - at(q.to)[2])) {
    const a = at(bone.from), b = at(bone.to), dx = b[0] - a[0], dy = b[1] - a[1];
    const along = Math.min(across * 1.6, Math.max(across * 0.45, Math.hypot(dx, dy) / (bone.length || 1)));
    g.save();
    g.translate(a[0], a[1]);
    g.rotate(Math.atan2(dy, dx) + Math.PI / 2);
    g.scale(across * mirror, along);
    const face = mirror > 0 ? 0 : 1;
    g.drawImage(bone.image[face], -bone.ax, -bone.ay);
    const lit = active ? light(bone.at) : 0;
    if (lit > 0.04) {
      g.globalCompositeOperation = "lighter";
      g.globalAlpha *= Math.min(1, lit);
      g.drawImage(bone.light[face], -bone.ax, -bone.ay);
    }
    g.restore();
  }
  g.restore();
}

// plugins/hand-looks/rune-fx.ts
var PRESETS = {
  ember: { label: "Ember", tint: "#ffb347", mix: 1, breath: 3.2, motes: 16, pull: -70 },
  frost: { label: "Frost", tint: "#d8f6ff", mix: 0.6, breath: 5, motes: 12, pull: 45 },
  gold: { label: "Gold", tint: "#ffd24a", mix: 0.8, breath: 4, motes: 14, pull: -40 },
  still: { label: "Still", tint: "#ffe2b0", mix: 0.2, breath: 0, motes: 0, pull: 0 }
};
var DEFAULT_PRESET = "ember";
function choose(address, reducedMotion) {
  const asked = new URL(address).searchParams.get("handfx") ?? DEFAULT_PRESET;
  return reducedMotion ? PRESETS["still"] : PRESETS[asked] ?? PRESETS[DEFAULT_PRESET];
}
var RGB = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) || 0);
function mixColour(a, b, share) {
  const x = RGB(a), y = RGB(b);
  return "#" + x.map((v, i) => Math.round(v + ((y[i] ?? v) - v) * share).toString(16).padStart(2, "0")).join("");
}
var far = (a, b) => a && b ? Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) : 0;
function fist(hand) {
  let total = 0;
  for (const base of [6, 11, 16, 21]) {
    const p = [0, 1, 2, 3, 4].map((k) => hand.joints[base + k]);
    const bones = far(p[1], p[2]) + far(p[2], p[3]) + far(p[3], p[4]);
    const reach = bones ? far(p[1], p[4]) / bones : 1;
    total += Math.min(1, Math.max(0, (0.9 - reach) / 0.45));
  }
  return total / 4;
}
var WAKE = 0.8;
var SLEEP = 0.6;
var MOST = 90;
function mind(preset, random = Math.random) {
  let active = false, touching = false, woke = -1e9, slept = -1e9, pressed = -1e9, released = -1e9, last = null;
  const motes = [];
  return {
    motes,
    step(hand, seconds) {
      const still = preset.breath === 0;
      const dt = last === null ? 0 : Math.min(0.1, Math.max(0, seconds - last));
      last = seconds;
      if (hand.active !== active) {
        if (hand.active) woke = seconds;
        else slept = seconds;
        active = hand.active;
      }
      const down = hand.active && hand.touching;
      if (down !== touching) {
        if (down) {
          pressed = seconds;
          const tip = hand.joints[10];
          if (tip) for (let i = 0; i < preset.motes; i++) {
            const a = random() * Math.PI * 2, v = 30 + random() * 110;
            motes.push({ x: tip.x, y: tip.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, born: seconds, life: 0.55 + random() * 0.5, glyph: Math.floor(random() * 16), size: 9 + random() * 9 });
          }
          if (motes.length > MOST) motes.splice(0, motes.length - MOST);
        } else released = seconds;
        touching = down;
      }
      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        if (!m) continue;
        if (seconds - m.born > m.life) {
          motes.splice(i, 1);
          continue;
        }
        m.vy += preset.pull * dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.vx *= 1 - 1.8 * dt;
        m.vy *= 1 - 1.2 * dt;
      }
      const closed = fist(hand);
      if (!active) {
        const left = still ? 0 : Math.max(0, 1 - (seconds - slept) / SLEEP);
        return { base: left ? 0.35 : 0, front: -1, amp: 0, reach: left * 1.1, press: 0, fist: closed };
      }
      if (still) return { base: touching ? 1.15 : 0.45 * (1 - 0.6 * closed), front: -1, amp: 0, reach: 2, press: touching ? 1 : 0, fist: closed };
      const breath = 0.5 - 0.5 * Math.cos(seconds / preset.breath * Math.PI * 2);
      let base = (0.2 + 0.3 * breath) * (1 - 0.65 * closed), front = -1, amp = 0;
      front = seconds / preset.breath % 1 * 1.5 - 0.2;
      amp = 0.45 * (1 - closed);
      const waking = (seconds - woke) / WAKE;
      if (waking < 1) {
        front = waking * 1.25;
        amp = 1.6;
        base *= waking;
      }
      const sincePress = seconds - pressed;
      let press = 0;
      if (touching) {
        press = 0.55 + 0.45 * Math.exp(-sincePress / 0.25);
        base = 0.75 + 0.55 * Math.exp(-sincePress / 0.25);
        if (sincePress < 0.3) {
          front = sincePress / 0.25;
          amp = 1.6;
        }
      } else press = Math.max(0, 0.55 * (1 - (seconds - released) / 0.3));
      if (press && !touching) base += press;
      return { base, front, amp, reach: 2, press, fist: closed };
    }
  };
}

// plugins/hand-looks/looks/rune.ts
var sub4 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
var dot4 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var cross4 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var unit2 = (a) => {
  const l = Math.hypot(...a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
var point = (P, i) => [P[i * 3] ?? 0, P[i * 3 + 1] ?? 0, P[i * 3 + 2] ?? 0];
function middle(parts) {
  let sum = [0, 0, 0], n = 0;
  for (const p of parts) for (let i = 0; i < p.positions.length / 3; i++, n++) sum = add(sum, point(p.positions, i));
  return add([0, 0, 0], sum, 1 / (n || 1));
}
function facing(rest, along) {
  const wrist = rest[0] ?? [0, 0, 0];
  const palm = unit2(cross4(sub4(rest[5] ?? [0, 0, 0], wrist), sub4(rest[17] ?? [0, 0, 0], wrist)));
  return unit2(add(palm, along, -dot4(palm, along)));
}
function frameOfBone(part, rest) {
  const n = part.positions.length / 3, centre = middle([part]);
  let along = [0.3, 0.9, 0.2];
  for (let turn = 0; turn < 40; turn++) {
    let next = [0, 0, 0];
    for (let i = 0; i < n; i++) {
      const d = sub4(point(part.positions, i), centre);
      next = add(next, d, dot4(d, along));
    }
    along = unit2(next);
  }
  if (dot4(sub4(centre, rest[0] ?? [0, 0, 0]), along) < 0) along = [-along[0], -along[1], -along[2]];
  const palm = facing(rest, along), across = cross4(along, palm);
  let low = Infinity, high = -Infinity, wide = 0;
  for (let i = 0; i < n; i++) {
    const d = sub4(point(part.positions, i), centre);
    low = Math.min(low, dot4(d, along));
    high = Math.max(high, dot4(d, along));
    wide += Math.hypot(dot4(d, across), dot4(d, palm)) / n;
  }
  const p = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    const d = sub4(point(part.positions, i), centre), a = dot4(d, along);
    p.set([dot4(d, across), (a - low) / (high - low || 1), dot4(d, palm), a], i * 4);
  }
  return { p, length: high - low, round: 2 * Math.PI * wide };
}
var VERTEX = "attribute vec4 runeP; varying vec4 vRune;\n";
var FRAGMENT = `
uniform sampler2D runeMap; uniform vec3 runeGlow, runeSide; uniform float runeBase, runeFront, runeAmp, runeReach, runePress, runeFrom, runeTo;
varying vec4 vRune;
float runeHash(vec3 p) { return fract(sin(dot(p, vec3(12.99, 78.23, 37.72))) * 43758.55); }
float runeNoise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(runeHash(i), runeHash(i + vec3(1,0,0)), f.x), mix(runeHash(i + vec3(0,1,0)), runeHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(runeHash(i + vec3(0,0,1)), runeHash(i + vec3(1,0,1)), f.x), mix(runeHash(i + vec3(0,1,1)), runeHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
`;
var READ = `
float runeTurn = 0.5 - atan(vRune.z, vRune.x) / 6.2831853, runeA = fract(runeTurn), runeB = fract(runeTurn + 0.5) - 0.5;
vec3 runeInk = texture2D(runeMap, vec2(fwidth(runeA) <= fwidth(runeB) + 0.0001 ? runeA : runeB, vRune.y), -0.5).rgb;
// The cuts are what is redder than the bone.
float runeMark = smoothstep(0.12, 0.3, runeInk.r - runeInk.g);
`;
var CARVE = `
float runeAge = runeNoise(vec3(vRune.x, vRune.w, vRune.z) * 260.0) * 0.65 + runeNoise(vec3(vRune.x, vRune.w, vRune.z) * 1100.0) * 0.35;
float runeWall = dFdx(runeInk.g) - dFdy(runeInk.g);
diffuseColor.rgb = pow(runeInk, vec3(2.2)) * mix(vec3(0.95, 0.92, 0.86), vec3(1.06, 1.05, 1.03), smoothstep(0.2, 0.8, runeAge));
diffuseColor.rgb *= mix(vec3(0.92, 0.86, 0.74), vec3(1.0), smoothstep(0.0, 0.12, vRune.y) * smoothstep(1.0, 0.9, vRune.y));
diffuseColor.rgb *= 1.0 + clamp(runeWall * 1.1, -0.4, 0.4);
`;
var LIGHT = `
float runeAt = mix(runeFrom, runeTo, vRune.y);
float runeWave = runeBase + runeAmp * exp(-pow((runeAt - runeFront) / 0.14, 2.0));
runeWave *= 1.0 - smoothstep(runeReach - 0.08, runeReach + 0.02, runeAt);
// Squared, so that a resting hand shows red carving and only a passing wave, a waking hand or a press lights it up.
totalEmissiveRadiance += runeGlow * (runeMark * (0.02 + runeWave * runeWave * 0.9));
// Bone keeps a little light of its own, so it stays ivory over dark paint.
totalEmissiveRadiance += diffuseColor.rgb * 0.14;
float runeRim = pow(1.0 - clamp(abs(normal.z), 0.0, 1.0), 2.5);
// The rim carries the hand's own colour, so left and right stay apart; a press warms it with the glow.
totalEmissiveRadiance += runeSide * runeRim * 0.3 + runeGlow * runeRim * 0.5 * runePress;
`;
var look = {
  port: PORT,
  async load(env) {
    const font = new FontFace(FONT, `url(${JSON.stringify(env.asset("NotoSansRunic.woff2"))})`);
    const [stage, asset] = await Promise.all([openStage(env), scans(env, "upper-limb"), font.load()]);
    const parts = asset.filter((p) => p.system === "skeletal");
    document.fonts.add(font);
    const { T } = stage;
    const preset = choose(window.location.href, window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const nameOf = new Map(Object.entries(SEGMENT_INDEX).map(([name, i]) => [i, name]));
    const rigs = { Right: buildRig(parts, "right"), Left: buildRig(parts, "left") };
    const textures = [];
    const sheet = (width, height, paint) => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const g = canvas.getContext("2d");
      if (!g) throw Error("no 2d canvas");
      paint(g);
      const map = new T.CanvasTexture(canvas);
      map.colorSpace = T.NoColorSpace;
      map.wrapS = T.RepeatWrapping;
      textures.push(map);
      return map;
    };
    const BONE = "#eadfc2";
    const carve = (side) => {
      const rig = rigs[side], text = carving(side);
      const arm = /* @__PURE__ */ new Set([SEGMENT_INDEX.forearm, SEGMENT_INDEX.upperarm]);
      const shared = /* @__PURE__ */ new Map();
      const wide = 384;
      const coil = sheet(wide, wide, (g) => {
        g.fillStyle = BONE;
        g.fillRect(0, 0, wide, wide);
        for (const at of FACE_AT) {
          g.save();
          g.translate((at - FACE / 2) * wide, 0);
          paintWrist(g, FACE * wide, wide, side);
          g.restore();
        }
      });
      return rig.parts.filter((p) => !arm.has(p.seg)).map((part) => {
        const name = nameOf.get(part.seg) ?? "", bone = text[name], spot = frameOfBone(part, rig.rest);
        if (name === "palm" || !bone) return { part, p: spot.p, map: coil, from: 0, to: 0.12 };
        let map = shared.get(name);
        if (!map) {
          const tall = Math.max(128, Math.min(1400, Math.round(wide * spot.length / (spot.round || 1))));
          map = sheet(wide, tall, (g) => {
            g.fillStyle = BONE;
            g.fillRect(0, 0, wide, tall);
            for (const at of FACE_AT) {
              g.save();
              g.translate((at - FACE / 2) * wide, 0);
              paintSerpent(g, FACE * wide, tall, bone, null, 2);
              g.restore();
            }
          });
          shared.set(name, map);
        }
        return { part, p: spot.p, map, from: bone.from, to: bone.to };
      });
    };
    const dress = (material, bone, carved, key, uniforms) => {
      material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, uniforms, { runeMap: { value: bone.map }, runeFrom: { value: bone.from }, runeTo: { value: bone.to } });
        shader.vertexShader = VERTEX + shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvRune = runeP;");
        shader.fragmentShader = FRAGMENT + shader.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n" + READ + carved).replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n" + LIGHT);
      };
      material.customProgramCacheKey = () => key;
    };
    const sides = { Right: carve("Right"), Left: carve("Left") };
    textures.forEach((t) => stage.warm(t));
    const pictured = (side) => picture(rigs[side], nameOf, (bones, width, height) => {
      const made = bones.map(({ at, placed }) => {
        const part = rigs[side].parts[at];
        const material = new T.MeshLambertMaterial({ color: 15392706, side: T.DoubleSide, transparent: true });
        const mesh = stage.mesh(placed.positions, placed.normals, part.indices, material).mesh;
        mesh.visible = true;
        return mesh;
      });
      const image = stage.bake(width, height);
      made.forEach((mesh) => {
        stage.scene.remove(mesh);
        mesh.geometry.dispose();
        mesh.material.dispose();
      });
      return image;
    }, (name) => {
      if (name === "palm") return { at: 0.06, cut: (g, w, h, glow) => paintWrist(g, w, h, side, glow ? preset.tint : null) };
      const bone = carving(side)[name];
      return bone ? { at: (bone.from + bone.to) / 2, cut: (g, w, h, glow) => paintSerpent(g, w, h, bone, glow ? preset.tint : null) } : null;
    });
    const sprites = { Right: pictured("Right"), Left: pictured("Left") };
    const tier = new URL(window.location.href).searchParams.get("handtier");
    const light = tier !== "full";
    let strength = NaN, asked = 0, surface = null;
    const build = (side) => {
      const zero = () => ({ value: 0 });
      const state = { runeBase: zero(), runeFront: zero(), runeAmp: zero(), runeReach: zero(), runePress: zero() };
      const colour = { value: new T.Color("#ffc36b") };
      const own = { value: new T.Color("#969696") };
      const draws = sides[side].map((bone) => {
        const material = new T.MeshStandardMaterial({ color: 15392706, roughness: 0.58, metalness: 0, side: T.DoubleSide, transparent: true });
        dress(material, bone, CARVE, "posepointer-rune-serpent", { ...state, runeGlow: colour, runeSide: own });
        const made = stage.mesh(new Float32Array(bone.part.positions.length), new Float32Array(bone.part.positions.length), bone.part.indices, material);
        made.mesh.geometry.setAttribute("runeP", new T.BufferAttribute(bone.p, 4));
        return { ...made, part: bone.part };
      });
      return { draws, state, colour, own };
    };
    if (!light) {
      const first = build("Right");
      first.draws.forEach((d) => {
        d.mesh.visible = true;
      });
      stage.bake(4, 4);
      first.draws.forEach((d) => {
        stage.scene.remove(d.mesh);
        d.mesh.geometry.dispose();
        d.mesh.material.dispose();
      });
    }
    const slots = [];
    const release = (slot) => slot?.draws.forEach((d) => {
      stage.scene.remove(d.mesh);
      d.mesh.geometry.dispose();
      d.mesh.material.dispose();
    });
    return {
      draw(g, frame2) {
        const seconds = performance.now() / 1e3;
        if (asked-- <= 0) {
          asked = 30;
          strength = parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue("--drawn-hand"));
        }
        surface = g.canvas;
        const solid = Number.isFinite(strength) ? (0.85 + 0.15 * Math.min(1, strength)).toFixed(2) : "";
        if (surface.style && surface.style.opacity !== solid) surface.style.opacity = solid;
        let press = 0, pressColour = "";
        const shown = [], snakes = [];
        for (let i = 0; i < 2; i++) {
          const hand = frame2.hands[i];
          let slot = slots[i];
          slot?.draws.forEach((d) => {
            d.mesh.visible = false;
          });
          if (!hand) continue;
          if (!slot || slot.side !== hand.side || slot.id !== hand.id) {
            release(slot);
            slot = slots[i] = { side: hand.side, id: hand.id, mind: mind(preset), ...build(hand.side) };
          }
          const glow = slot.mind.step(hand, seconds);
          const moved = solve(rigs[hand.side].rest, { hand: rigPoints(hand, frame2.height), stretchY: hand.stretchY });
          if (!moved) continue;
          slot.own.value.set(hand.active ? hand.color : "#969696");
          const lit = mixColour(hand.active ? hand.color : "#969696", preset.tint, preset.mix);
          const colour = mixColour(lit, "#9a1f0a", hand.active ? glow.fist * 0.8 : 0);
          slot.colour.value.set(colour);
          const set = slot.state;
          set.runeBase.value = glow.base;
          set.runeFront.value = glow.front;
          set.runeAmp.value = glow.amp;
          set.runeReach.value = glow.reach;
          set.runePress.value = glow.press;
          if (glow.press > press) {
            press = glow.press;
            pressColour = colour;
          }
          if (!light) for (const d of slot.draws) {
            d.mesh.visible = true;
            d.mesh.material.color.set(hand.active ? "#eadfc2" : "#9aa0a6");
            d.mesh.material.opacity = hand.active ? 1 : 0.62;
            skinPart(d.part, moved.mats, d.position.array, d.normal.array);
            d.position.needsUpdate = d.normal.needsUpdate = true;
          }
          shown.push(slot);
          snakes.push({ slot, hand, glow });
        }
        if (light) for (const { slot, hand, glow } of snakes) lay(
          g,
          sprites[slot.side],
          rigPoints(hand, frame2.height),
          frame2.height,
          hand.active,
          (at) => at > glow.reach ? 0 : glow.base * 0.5 + glow.amp * Math.exp(-(((at - glow.front) / 0.14) ** 2)) + glow.press
        );
        else stage.render(g, frame2, press > 0.3 ? { width: 9, color: pressColour } : { width: 6, color: "#06101a" });
        if (shown.length) {
          g.save();
          g.globalCompositeOperation = "lighter";
          g.textAlign = "center";
          g.textBaseline = "middle";
          for (const slot of shown) for (const m of slot.mind.motes) {
            g.globalAlpha = Math.max(0, 1 - (seconds - m.born) / m.life);
            g.fillStyle = preset.tint;
            g.font = `${m.size}px ${FONT}`;
            g.fillText(runes("fuþorkhniastbmlR"[m.glyph] ?? "a"), m.x, m.y);
          }
          g.restore();
        }
      },
      dispose() {
        if (surface?.style) surface.style.opacity = "";
        slots.forEach(release);
        textures.forEach((t) => t.dispose());
        stage.dispose();
      }
    };
  }
};
var rune_default = look;
export {
  carving,
  rune_default as default,
  frameOfBone,
  splitLine
};
