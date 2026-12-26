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
  scene.add(new T.HemisphereLight(16777215, 4608786, 2));
  const light = new T.DirectionalLight(16777215, 2.2);
  light.position.set(-0.4, 0.7, 1);
  scene.add(light);
  let boxW = 0, boxH = 0, sharp = 1, spent = 0, frames = 0;
  return {
    T,
    scene,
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
  const thumb = VERSE[side][3] ?? "";
  out["mc1"] = { text: "alu", line: thumb, tail: false, from: 0.12, to: 0.45 };
  out["pp1"] = { text: "alu", line: thumb, tail: false, from: 0.45, to: 0.72 };
  out["dp1"] = { text: "", line: thumb, tail: true, from: 0.72, to: 1 };
  ["5", "4", "3", "2"].forEach((finger, i) => {
    const line = VERSE[side][i] ?? "", [palm, first, second] = splitLine(line);
    out[`mc${finger}`] = { text: palm, line, tail: false, from: 0.12, to: 0.45 };
    out[`pp${finger}`] = { text: first, line, tail: false, from: 0.45, to: 0.68 };
    out[`mp${finger}`] = { text: second, line, tail: false, from: 0.68, to: 0.85 };
    out[`dp${finger}`] = { text: "", line, tail: true, from: 0.85, to: 1 };
  });
  return out;
}
var FONT = "PosePointerRunes";
var BAND_HALF = 0.155;
var BAND_AT = [0.25, 0.75];
var ink = (cut, ochre = 0, glow = 0) => `rgb(${cut},${ochre},${glow})`;
function stroke(g, width, colour, path) {
  g.lineWidth = width;
  g.strokeStyle = colour;
  g.beginPath();
  path();
  g.stroke();
}
function scale(g, cx, cy, half, dots) {
  g.save();
  g.translate(cx, cy);
  g.rotate(Math.PI / 4);
  const side = half * Math.SQRT2, dot4 = side * 0.86 / CODE_SIZE, start = -dot4 * CODE_SIZE / 2;
  g.fillStyle = ink(110, 0);
  for (let y = 0; y < CODE_SIZE; y++) for (let x = 0; x < CODE_SIZE; x++) if (dots[y * CODE_SIZE + x]) g.fillRect(start + x * dot4, start + y * dot4, dot4, dot4);
  g.strokeStyle = ink(210, 0);
  g.lineWidth = side * 0.07;
  g.strokeRect(-side / 2, -side / 2, side, side);
  g.restore();
}
function paintBone(g, W, H, bone) {
  g.globalCompositeOperation = "source-over";
  g.fillStyle = "#000";
  g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "lighter";
  const half = BAND_HALF * W, edge = 0.03 * W;
  const dots = codeDots(bone.line);
  const flank = (0.5 - 2 * BAND_HALF - 0.06) * W / 2, rows = Math.max(1, Math.round(H / (flank * 1.9)));
  const tall = H / rows;
  for (const x of [0, W / 2, W]) for (let r = 0; r < rows; r++) {
    const taper = bone.tail ? 1 - 0.6 * (rows === 1 ? 0.5 : (rows - 1 - r) / (rows - 1)) : 1;
    scale(g, x, (r + 0.5) * tall, Math.min(flank, tall / 2) * taper, dots);
  }
  for (const at of BAND_AT) {
    const cx = at * W;
    const top = bone.tail ? H * 0.16 : -8, topHalf = bone.tail ? half * 0.12 : half;
    for (const sgn of [-1, 1]) {
      stroke(g, W * 0.028, ink(255, 255, 40), () => {
        g.moveTo(cx + sgn * half, H + 8);
        g.bezierCurveTo(cx + sgn * half, H * 0.6, cx + sgn * topHalf, H * 0.45, cx + sgn * topHalf, top);
      });
      stroke(g, W * 0.012, ink(230, 0), () => {
        g.moveTo(cx + sgn * (half + edge), H + 8);
        g.bezierCurveTo(cx + sgn * (half + edge), H * 0.6, cx + sgn * (topHalf + edge), H * 0.45, cx + sgn * (topHalf + edge), top);
      });
    }
    if (bone.tail) {
      stroke(g, W * 0.022, ink(255, 230, 110), () => {
        for (let i = 0; i <= 40; i++) {
          const t = i / 40, a = Math.PI / 2 + t * Math.PI * 3, rad = half * 0.95 * (1 - 0.82 * t);
          const x = cx + Math.cos(a) * rad, y = H * 0.16 + half * 0.95 - Math.sin(a) * rad;
          if (i) g.lineTo(x, y);
          else g.moveTo(x, y);
        }
      });
      for (let i = 0; i < 3; i++) stroke(g, W * 0.014, ink(230, 180, 60), () => {
        const y = H * (0.55 + 0.13 * i), w = half * (0.8 - 0.1 * (2 - i));
        g.moveTo(cx - w, y - w * 0.6);
        g.lineTo(cx, y);
        g.lineTo(cx + w, y - w * 0.6);
      });
    }
    if (bone.text) {
      g.save();
      g.translate(cx, H / 2);
      g.rotate(-Math.PI / 2);
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.lineJoin = "round";
      g.lineCap = "round";
      const word = runes(bone.text), tallest = half * 1.9, room = H * 0.94;
      g.font = `${tallest}px ${FONT}`;
      const size = Math.min(tallest, tallest * room / Math.max(1, g.measureText(word).width));
      const height = Math.max(size, tallest * 0.82);
      g.font = `${height}px ${FONT}`;
      const squeeze = Math.min(1, room / Math.max(1, g.measureText(word).width));
      g.scale(squeeze, 1);
      g.fillStyle = g.strokeStyle = ink(255, 210, 255);
      g.lineWidth = height * 0.085;
      g.strokeText(word, 0, 0);
      g.fillText(word, 0, 0);
      g.restore();
      g.save();
      g.translate(cx + half + edge * 0.5, H / 2);
      g.rotate(-Math.PI / 2);
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillStyle = ink(110, 0);
      g.font = `${Math.max(5, edge * 0.62)}px monospace`;
      g.fillText(`${bone.line} · ${bone.line}`, 0, 0, H * 0.96);
      g.restore();
    }
  }
}
function paintHead(g, W, H, line) {
  g.globalCompositeOperation = "source-over";
  g.fillStyle = "#000";
  g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "lighter";
  const X = (x) => x / 100 * W, Y = (y) => y / 100 * H, U = W / 100;
  g.lineCap = "round";
  g.lineJoin = "round";
  const dots = codeDots(line);
  for (const [x, y, s] of [[10, 88, 9], [28, 92, 9], [46, 90, 8], [9, 10, 8], [29, 7, 8], [90, 84, 8], [72, 92, 8], [92, 8, 8]]) scale(g, X(x), Y(y), s * U, dots);
  const skull = () => {
    g.moveTo(X(2), Y(30));
    g.bezierCurveTo(X(20), Y(12), X(40), Y(8), X(56), Y(18));
    g.bezierCurveTo(X(68), Y(25), X(82), Y(22), X(92), Y(20));
    g.bezierCurveTo(X(103), Y(20), X(101), Y(42), X(91), Y(41));
    g.bezierCurveTo(X(84), Y(40), X(85), Y(31), X(92), Y(32));
    g.moveTo(X(93), Y(41));
    g.bezierCurveTo(X(78), Y(47), X(62), Y(48), X(48), Y(55));
    g.bezierCurveTo(X(62), Y(64), X(76), Y(68), X(89), Y(65));
    g.bezierCurveTo(X(100), Y(64), X(100), Y(82), X(89), Y(81));
    g.bezierCurveTo(X(82), Y(80), X(83), Y(72), X(89), Y(73));
    g.moveTo(X(89), Y(81));
    g.bezierCurveTo(X(68), Y(86), X(46), Y(82), X(30), Y(76));
    g.bezierCurveTo(X(20), Y(72), X(10), Y(74), X(2), Y(76));
  };
  g.fillStyle = ink(70, 135);
  g.beginPath();
  g.moveTo(X(2), Y(30));
  g.bezierCurveTo(X(20), Y(12), X(40), Y(8), X(56), Y(18));
  g.bezierCurveTo(X(68), Y(25), X(82), Y(22), X(92), Y(20));
  g.bezierCurveTo(X(103), Y(20), X(101), Y(42), X(91), Y(41));
  g.bezierCurveTo(X(78), Y(47), X(62), Y(48), X(48), Y(55));
  g.bezierCurveTo(X(62), Y(64), X(76), Y(68), X(89), Y(65));
  g.bezierCurveTo(X(100), Y(64), X(100), Y(82), X(89), Y(81));
  g.bezierCurveTo(X(68), Y(86), X(46), Y(82), X(30), Y(76));
  g.bezierCurveTo(X(20), Y(72), X(10), Y(74), X(2), Y(76));
  g.closePath();
  g.fill();
  stroke(g, 5 * U, ink(255, 60, 60), skull);
  g.globalCompositeOperation = "source-over";
  g.fillStyle = "#000";
  for (const [x, y, d] of [[82, 45, 9], [69, 49, 8], [76, 66, -8], [63, 62, -7]]) {
    g.beginPath();
    g.moveTo(X(x - 4.5), Y(y));
    g.lineTo(X(x), Y(y + d));
    g.lineTo(X(x + 4.5), Y(y - 1));
    g.closePath();
    g.fill();
  }
  const eye = () => {
    g.moveTo(X(26), Y(38));
    g.quadraticCurveTo(X(52), Y(4), X(78), Y(32));
    g.quadraticCurveTo(X(54), Y(66), X(26), Y(38));
  };
  g.beginPath();
  eye();
  g.fill();
  g.globalCompositeOperation = "lighter";
  stroke(g, 4 * U, ink(255, 60, 60), eye);
  g.fillStyle = ink(230, 60, 255);
  g.beginPath();
  g.ellipse(X(54), Y(35), 11 * U, 13 * U, 0, 0, Math.PI * 2);
  g.fill();
  g.globalCompositeOperation = "source-over";
  g.fillStyle = ink(255);
  g.beginPath();
  g.ellipse(X(54), Y(35), 3 * U, 10 * U, 0, 0, Math.PI * 2);
  g.fill();
  g.globalCompositeOperation = "lighter";
  stroke(g, 2.4 * U, ink(200, 255, 140), () => {
    g.moveTo(X(50), Y(55));
    g.bezierCurveTo(X(66), Y(52), X(80), Y(58), X(88), Y(54));
    g.bezierCurveTo(X(95), Y(50), X(99), Y(57), X(94), Y(59));
  });
  stroke(g, 2.4 * U, ink(240, 220, 50), () => {
    g.moveTo(X(32), Y(30));
    g.bezierCurveTo(X(20), Y(36), X(14), Y(50), X(22), Y(56));
    g.bezierCurveTo(X(30), Y(61), X(33), Y(49), X(26), Y(48));
  });
  stroke(g, 2.6 * U, ink(240, 220, 40), () => {
    g.moveTo(X(9), Y(25));
    g.quadraticCurveTo(X(15), Y(50), X(8), Y(75));
    g.moveTo(X(15), Y(21));
    g.quadraticCurveTo(X(22), Y(46), X(15), Y(72));
  });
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
var sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
var dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var unit = (a) => {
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
  const palm = unit(cross(sub(rest[5] ?? [0, 0, 0], wrist), sub(rest[17] ?? [0, 0, 0], wrist)));
  return unit(add(palm, along, -dot(palm, along)));
}
function frameOfBone(part, rest) {
  const n = part.positions.length / 3, centre = middle([part]);
  let along = [0.3, 0.9, 0.2];
  for (let turn = 0; turn < 40; turn++) {
    let next = [0, 0, 0];
    for (let i = 0; i < n; i++) {
      const d = sub(point(part.positions, i), centre);
      next = add(next, d, dot(d, along));
    }
    along = unit(next);
  }
  if (dot(sub(centre, rest[0] ?? [0, 0, 0]), along) < 0) along = [-along[0], -along[1], -along[2]];
  const palm = facing(rest, along), across = cross(along, palm);
  let low = Infinity, high = -Infinity, wide = 0;
  for (let i = 0; i < n; i++) {
    const d = sub(point(part.positions, i), centre);
    low = Math.min(low, dot(d, along));
    high = Math.max(high, dot(d, along));
    wide += Math.hypot(dot(d, across), dot(d, palm)) / n;
  }
  const p = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    const d = sub(point(part.positions, i), centre), a = dot(d, along);
    p.set([dot(d, across), (a - low) / (high - low || 1), dot(d, palm), a], i * 4);
  }
  return { p, length: high - low, round: 2 * Math.PI * wide };
}
function frameOfWrist(parts, rest) {
  const wrist = rest[0] ?? [0, 0, 0], centre = middle(parts);
  const along = unit(sub(rest[9] ?? [0, 1, 0], wrist)), palm = facing(rest, along);
  let across = cross(along, palm);
  if (dot(sub(rest[1] ?? [0, 0, 0], centre), across) < 0) across = [-across[0], -across[1], -across[2]];
  const all = parts.map((part) => Array.from({ length: part.positions.length / 3 }, (_, i) => {
    const d = sub(point(part.positions, i), centre);
    return [dot(d, across), dot(d, along), dot(d, palm)];
  }));
  const flat = all.flat();
  const span = (k) => {
    const all_ = flat.map((v) => v[k]);
    return { low: Math.min(...all_), size: Math.max(...all_) - Math.min(...all_) || 1 };
  };
  const x = span(0), y = span(1), w = x.size, h = y.size;
  const spots = all.map((pts) => new Float32Array(pts.flatMap((v) => [(v[0] - x.low) / w, (v[1] - y.low) / h, v[2], v[1]])));
  return { spots, aspect: w / h };
}
var VERTEX = "attribute vec4 runeP; varying vec4 vRune;\n";
var FRAGMENT = `
uniform sampler2D runeMap; uniform vec3 runeGlow, runeSide; uniform float runeBase, runeFront, runeAmp, runeReach, runePress, runeFrom, runeTo, runeFlat;
varying vec4 vRune;
float runeHash(vec3 p) { return fract(sin(dot(p, vec3(12.99, 78.23, 37.72))) * 43758.55); }
float runeNoise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(runeHash(i), runeHash(i + vec3(1,0,0)), f.x), mix(runeHash(i + vec3(0,1,0)), runeHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(runeHash(i + vec3(0,0,1)), runeHash(i + vec3(1,0,1)), f.x), mix(runeHash(i + vec3(0,1,1)), runeHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
`;
var READ = `
vec2 runeUv;
if (runeFlat > 0.5) runeUv = vRune.xy;
else runeUv = vec2(fract(0.5 - atan(vRune.z, vRune.x) / 6.2831853), vRune.y);
vec2 runeDx = dFdx(runeUv), runeDy = dFdy(runeUv);
runeDx.x -= floor(runeDx.x + 0.5); runeDy.x -= floor(runeDy.x + 0.5);
vec3 runeInk = textureGrad(runeMap, runeUv, runeDx * 0.8, runeDy * 0.8).rgb;
// The head is laid flat over the wrist bones, so it fades on the faces turned sideways, where it would smear into streaks.
if (runeFlat > 0.5) runeInk *= smoothstep(0.2, 0.6, abs(normalize(vNormal).z));
// Old bone: broad mottling, fine grain, darker toward the joints.
float runeAge = runeNoise(vec3(vRune.x, vRune.w, vRune.z) * 260.0) * 0.65 + runeNoise(vec3(vRune.x, vRune.w, vRune.z) * 1100.0) * 0.35;
diffuseColor.rgb *= mix(vec3(0.9, 0.82, 0.68), vec3(1.12, 1.1, 1.04), smoothstep(0.2, 0.8, runeAge));
if (runeFlat < 0.5) diffuseColor.rgb *= mix(vec3(0.84, 0.73, 0.57), vec3(1.0), smoothstep(0.0, 0.16, vRune.y) * smoothstep(1.0, 0.86, vRune.y));
// Carved: the floor of a cut is dark, red ochre lies in it, and one wall catches the light while the other is in shade.
float runeWall = dFdx(runeInk.r) - dFdy(runeInk.r);
diffuseColor.rgb *= 1.0 - 0.34 * runeInk.r;
float runeMark = smoothstep(0.25, 0.9, runeInk.b);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.34, 0.028, 0.01), smoothstep(0.12, 0.7, runeInk.g));
diffuseColor.rgb *= 1.0 - clamp(runeWall * 0.7, 0.0, 0.45);
diffuseColor.rgb += vec3(0.55, 0.5, 0.4) * clamp(-runeWall * 0.9, 0.0, 0.5);
// A rune that can glow lies deep and dark, so that its light stands out against the ivory.
diffuseColor.rgb *= 1.0 - 0.55 * runeMark;
`;
var LIGHT = `
float runeAt = mix(runeFrom, runeTo, vRune.y);
float runeWave = runeBase + runeAmp * exp(-pow((runeAt - runeFront) / 0.14, 2.0));
runeWave *= 1.0 - smoothstep(runeReach - 0.08, runeReach + 0.02, runeAt);
// Squared, so that a resting hand shows red carving and only a passing wave, a waking hand or a press lights it up.
totalEmissiveRadiance += runeGlow * (runeMark * (0.02 + runeWave * runeWave * 0.9) + smoothstep(0.4, 1.0, runeInk.g) * runeWave * runeWave * 0.05);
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
      map.anisotropy = 4;
      map.wrapS = T.RepeatWrapping;
      textures.push(map);
      return map;
    };
    const carve = (side) => {
      const rig = rigs[side], text = carving(side);
      const arm = /* @__PURE__ */ new Set([SEGMENT_INDEX.forearm, SEGMENT_INDEX.upperarm]);
      const hand = rig.parts.filter((p) => !arm.has(p.seg));
      const wrist = hand.filter((p) => nameOf.get(p.seg) === "palm"), flat = frameOfWrist(wrist, rig.rest);
      const head = sheet(512, Math.round(512 / flat.aspect), (g) => paintHead(g, g.canvas.width, g.canvas.height, VERSE[side][3] ?? ""));
      const shared = /* @__PURE__ */ new Map();
      return hand.map((part) => {
        const name = nameOf.get(part.seg) ?? "", onWrist = name === "palm", bone = text[name];
        if (onWrist || !bone) return { part, p: flat.spots[wrist.indexOf(part)] ?? new Float32Array(part.positions.length / 3 * 4), map: head, flat: 1, from: 0, to: 0.12 };
        const spot = frameOfBone(part, rig.rest);
        let map = shared.get(name);
        if (!map) {
          const wide = 320, tall = Math.max(96, Math.min(896, Math.round(wide * spot.length / (spot.round || 1))));
          map = sheet(wide, tall, (g) => paintBone(g, wide, tall, bone));
          shared.set(name, map);
        }
        return { part, p: spot.p, map, flat: 0, from: bone.from, to: bone.to };
      });
    };
    const sides = { Right: carve("Right"), Left: carve("Left") };
    textures.forEach((t) => stage.warm(t));
    const build = (side) => {
      const zero = () => ({ value: 0 });
      const state = { runeBase: zero(), runeFront: zero(), runeAmp: zero(), runeReach: zero(), runePress: zero() };
      const colour = { value: new T.Color("#ffc36b") };
      const own = { value: new T.Color("#969696") };
      const draws = sides[side].map((bone) => {
        const material = new T.MeshStandardMaterial({ color: 15392706, roughness: 0.58, metalness: 0, side: T.DoubleSide, transparent: true });
        material.onBeforeCompile = (shader) => {
          Object.assign(shader.uniforms, state, { runeGlow: colour, runeSide: own, runeMap: { value: bone.map }, runeFrom: { value: bone.from }, runeTo: { value: bone.to }, runeFlat: { value: bone.flat } });
          shader.vertexShader = VERTEX + shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvRune = runeP;");
          shader.fragmentShader = FRAGMENT + shader.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n" + READ).replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n" + LIGHT);
        };
        material.customProgramCacheKey = () => "posepointer-rune-serpent";
        const made = stage.mesh(new Float32Array(bone.part.positions.length), new Float32Array(bone.part.positions.length), bone.part.indices, material);
        made.mesh.geometry.setAttribute("runeP", new T.BufferAttribute(bone.p, 4));
        return { ...made, part: bone.part };
      });
      return { draws, state, colour, own };
    };
    const slots = [];
    const release = (slot) => slot?.draws.forEach((d) => {
      stage.scene.remove(d.mesh);
      d.mesh.geometry.dispose();
      d.mesh.material.dispose();
    });
    return {
      draw(g, frame2) {
        const seconds = performance.now() / 1e3;
        let press = 0, pressColour = "";
        const shown = [];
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
          for (const d of slot.draws) {
            d.mesh.visible = true;
            d.mesh.material.color.set(hand.active ? "#eadfc2" : "#9aa0a6");
            d.mesh.material.opacity = hand.active ? 1 : 0.62;
            skinPart(d.part, moved.mats, d.position.array, d.normal.array);
            d.position.needsUpdate = d.normal.needsUpdate = true;
          }
          shown.push(slot);
        }
        stage.render(g, frame2, press > 0.3 ? { width: 9, color: pressColour } : { width: 6, color: "#06101a" });
        if (!shown.length) return;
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
      },
      dispose() {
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
  frameOfWrist,
  splitLine
};
