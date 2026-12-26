// Made from plugins/hand-looks/looks/layers.ts by scripts/plugins.mjs. Do not edit here.
/* eslint-disable @typescript-eslint/no-unused-vars */
/* global document, fetch, performance */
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
  const ends = (words) => {
    const { ends: [e0, e1] } = boneAxis(need(words).positions);
    return len2(sub2(e0, lunate)) <= len2(sub2(e1, lunate)) ? [e0, e1] : [e1, e0];
  };
  const J = {};
  const radius = ends(["radius"]), ulna = ends(["ulna"]);
  J[0] = lerp2(mid(radius[0], ulna[0]), capitate, 0.35);
  const mc1 = ends(["first metacarpal"]), pp1 = ends(["proximal phalanx", "thumb"]), dp1 = ends(["distal phalanx", "thumb"]);
  J[1] = mc1[0];
  J[2] = mid(mc1[1], pp1[0]);
  J[3] = mid(pp1[1], dp1[0]);
  J[4] = dp1[1];
  for (const f of FINGERS3) {
    const mc = ends([f.mc]), pp = ends(["proximal phalanx", `${f.key} finger`]);
    const mp = ends(["middle phalanx", `${f.key} finger`]), dp = ends(["distal phalanx", `${f.key} finger`]);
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
  const sky = new T.HemisphereLight(16777215, 4608786, 2);
  scene.add(sky);
  const light = new T.DirectionalLight(16777215, 2.2);
  light.position.set(-0.4, 0.7, 1);
  scene.add(light);
  let boxW = 0, boxH = 0, sharp = 1, spent = 0, frames = 0;
  return {
    T,
    scene,
    /**
     * Renders what is in the scene once, in picture pixels, onto a canvas of its own, `fine` times as large. With a `lamp` the light comes
     * low from one side (-1 the left), with less all round, so that carved walls show a lit and a shaded side.
     */
    bake(width, height, fine = 1, lamp = 0) {
      renderer.setSize(width * fine, height * fine, false);
      boxW = width * fine;
      boxH = height * fine;
      camera.left = 0;
      camera.right = width;
      camera.top = height;
      camera.bottom = 0;
      camera.updateProjectionMatrix();
      if (lamp) {
        sky.intensity = 1.35;
        light.intensity = 2.6;
        light.position.set(lamp * 0.62, 0.6, 0.62);
      }
      renderer.render(scene, camera);
      if (lamp) {
        sky.intensity = 2;
        light.intensity = 2.2;
        light.position.set(-0.4, 0.7, 1);
      }
      const out = document.createElement("canvas");
      out.width = width * fine;
      out.height = height * fine;
      out.getContext("2d")?.drawImage(canvas, 0, 0);
      return out;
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
      const before = performance.now(), scale = (g.getTransform().a || 1) * sharp;
      const w = Math.ceil(box.width / 96) * 96, h = Math.ceil(box.height / 96) * 96;
      if (boxW !== Math.round(w * scale) || boxH !== Math.round(h * scale)) {
        boxW = Math.round(w * scale);
        boxH = Math.round(h * scale);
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
          g.shadowOffsetX = dx * scale;
          g.shadowOffsetY = dy * scale;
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

// plugins/hand-looks/looks/layers.ts
var sheathVertex = "varying vec3 vN; void main() { vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";
var sheathFragment = `uniform vec3 tint; varying vec3 vN;
void main() {
  float rim = pow(1.0 - abs(normalize(vN).z), 1.4);
  gl_FragColor = vec4(mix(tint, vec3(1.0, 0.82, 0.74), rim), 0.22 + 0.72 * rim);
}`;
var LAYERS = [
  { system: "skeletal", color: 16772305, opacity: 1 },
  { system: "arterial", color: 16724821, opacity: 1 },
  { system: "venous", color: 4037631, opacity: 1 },
  { system: "muscular", color: 14700607, opacity: 0.5 }
];
function handOnly(part, wristY) {
  const keep = [];
  for (let i = 0; i < part.indices.length; i += 3) {
    const corners = [part.indices[i] ?? 0, part.indices[i + 1] ?? 0, part.indices[i + 2] ?? 0];
    if (corners.every((v) => (part.positions[v * 3 + 1] ?? 0) <= wristY + 0.025)) keep.push(...corners);
  }
  return keep.length ? { ...part, indices: Uint32Array.from(keep) } : null;
}
var look = {
  port: PORT,
  async load(env) {
    const [stage, limb, vessels] = await Promise.all([openStage(env), scans(env, "upper-limb"), scans(env, "vessels")]);
    const { T } = stage;
    const arm = /* @__PURE__ */ new Set([SEGMENT_INDEX.forearm, SEGMENT_INDEX.upperarm]);
    const all = [...limb, ...vessels];
    const side = (name) => {
      const rig = buildRig(all, name);
      const wristY = rig.rest[0]?.[1] ?? 0;
      return { rest: rig.rest, layers: LAYERS.map((layer) => {
        const parts = rig.parts.filter((p) => p.system === layer.system && !arm.has(p.seg)).map((p) => handOnly(p, wristY)).filter((p) => !!p);
        let points = 0;
        const starts = parts.map((p) => {
          const at = points;
          points += p.positions.length;
          return at;
        });
        const indices = Uint32Array.from(parts.flatMap((p, i) => Array.from(p.indices, (v) => v + (starts[i] ?? 0) / 3)));
        return { layer, parts, starts, points, indices };
      }) };
    };
    const models = { Right: side("right"), Left: side("left") };
    const build = (which) => models[which].layers.map((l, order) => {
      const see = l.layer.opacity < 1;
      const material = see ? new T.ShaderMaterial({ uniforms: { tint: { value: new T.Color(`#${l.layer.color.toString(16).padStart(6, "0")}`) } }, vertexShader: sheathVertex, fragmentShader: sheathFragment, transparent: true, depthWrite: false }) : new T.MeshStandardMaterial({ color: l.layer.color, roughness: 0.6, metalness: 0, side: T.DoubleSide, transparent: true, opacity: l.layer.opacity, depthWrite: true });
      const made = stage.mesh(new Float32Array(l.points), new Float32Array(l.points), l.indices, material);
      made.mesh.renderOrder = order;
      return { ...made, ...l };
    });
    const slots = [];
    const release = (slot) => slot?.draws.forEach((d) => {
      stage.scene.remove(d.mesh);
      d.mesh.geometry.dispose();
      d.mesh.material.dispose();
    });
    return {
      draw(g, frame2) {
        for (let i = 0; i < 2; i++) {
          const hand = frame2.hands[i];
          let slot = slots[i];
          slot?.draws.forEach((d) => {
            d.mesh.visible = !!hand;
          });
          if (!hand) continue;
          if (!slot || slot.side !== hand.side) {
            release(slot);
            slot = slots[i] = { side: hand.side, draws: build(hand.side) };
          }
          const moved = solve(models[hand.side].rest, { hand: rigPoints(hand, frame2.height), stretchY: hand.stretchY });
          for (const d of slot.draws) {
            d.mesh.visible = !!moved;
            if (!moved) continue;
            const painted = d.mesh.material;
            (painted.uniforms?.tint.value ?? painted.color)?.set(hand.active ? `#${d.layer.color.toString(16).padStart(6, "0")}` : "#969696");
            d.parts.forEach((part, n) => {
              const from = d.starts[n] ?? 0, to = from + part.positions.length;
              skinPart(part, moved.mats, d.position.array.subarray(from, to), d.normal.array.subarray(from, to));
            });
            d.position.needsUpdate = d.normal.needsUpdate = true;
          }
        }
        stage.render(g, frame2);
      },
      dispose() {
        slots.forEach(release);
        stage.dispose();
      }
    };
  }
};
var layers_default = look;
export {
  layers_default as default
};
