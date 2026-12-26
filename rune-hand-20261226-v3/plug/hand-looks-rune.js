// Made from plugins/hand-looks/looks/rune.ts by scripts/plugins.mjs. Do not edit here.
/* eslint-disable @typescript-eslint/no-unused-vars */
/* global FontFace, URL, document, fetch, performance, screen, window */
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
  return mul2(c, 1 / n);
}
function boneAxis(pos) {
  const c = centroid(pos), C = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  for (let i = 0; i < pos.length; i += 3) {
    const d = [pos[i] - c[0], pos[i + 1] - c[1], pos[i + 2] - c[2]];
    for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) C[r * 3 + k] += d[r] * d[k];
  }
  let v = [0.3, 0.9, 0.2];
  for (let it = 0; it < 60; it++) v = norm([dot2(C.slice(0, 3), v), dot2(C.slice(3, 6), v), dot2(C.slice(6, 9), v)]);
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < pos.length; i += 3) {
    const t = (pos[i] - c[0]) * v[0] + (pos[i + 1] - c[1]) * v[1] + (pos[i + 2] - c[2]) * v[2];
    if (t < lo) lo = t;
    if (t > hi) hi = t;
  }
  return { c, axis: v, ends: [add2(c, mul2(v, lo)), add2(c, mul2(v, hi))] };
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
var sub2;
var add2;
var mul2;
var dot2;
var cross2;
var len2;
var norm;
var mid;
var lerp2;
var FINGERS3;
var CARPALS;
sub2 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
add2 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
mul2 = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
dot2 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
cross2 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
len2 = (a) => Math.hypot(a[0], a[1], a[2]);
norm = (a) => {
  const l = len2(a);
  return l > 1e-12 ? mul2(a, 1 / l) : [0, 0, 0];
};
mid = (a, b) => mul2(add2(a, b), 0.5);
lerp2 = (a, b, t) => add2(a, mul2(sub2(b, a), t));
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
  const get = async (file) => {
    const r = await fetch(env.board(`anatomy/${file}`));
    if (!r.ok) throw Error(`anatomy ${r.status}`);
    return r;
  };
  const [doc, bin] = await Promise.all([get(`${name}.json`).then((r) => r.json()), get(`${name}.bin`).then((r) => r.arrayBuffer())]);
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
function bounds(frame) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const hand of frame.hands) for (const j of hand.joints) {
    const pad = j.radius * 2 + 12;
    x0 = Math.min(x0, j.x - pad);
    y0 = Math.min(y0, j.y - pad);
    x1 = Math.max(x1, j.x + pad);
    y1 = Math.max(y1, j.y + pad);
  }
  x0 = Math.max(0, Math.floor(x0));
  y0 = Math.max(0, Math.floor(y0));
  x1 = Math.min(frame.width, x1);
  y1 = Math.min(frame.height, y1);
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
  let boxW = 0, boxH = 0, sharp = 1, spent = 0, frames2 = 0;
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
    render(g, frame, edge) {
      const box = bounds(frame);
      if (!box) return;
      const before = performance.now(), scale = (g.getTransform().a || 1) * sharp;
      const w = Math.ceil(box.width / 96) * 96, h = Math.ceil(box.height / 96) * 96;
      if (boxW !== Math.round(w * scale) || boxH !== Math.round(h * scale)) {
        boxW = Math.round(w * scale);
        boxH = Math.round(h * scale);
        renderer.setSize(boxW, boxH, false);
      }
      const top = frame.height - box.y;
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
      if (++frames2 === 10) {
        if (spent / frames2 > 10 && sharp === 1) sharp = 0.6;
        spent = frames2 = 0;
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
var SMALL_TEXT = "deyr fé, deyja frændr · def fe(n): return n  # · theorem fe (n : Nat) : n = n := rfl · echo 'hluti rís' · ";
var EMBER = "#ff5a14";
var SKIN = "#a3301a";
var SKIN_LIGHT = "#bf5030";
var EDGE = "#43120a";
var RUNE_CUT = "#3d170b";
var SMALL = "#8a7150";
var GROOVE = "#3c3c3c";
var DEEP = "#202020";
function speckle(g, w, h, height, seed) {
  let x = Math.floor(seed * 1e3) % 2147483646 + 1;
  const next = () => (x = x * 48271 % 2147483647) / 2147483647;
  const count = Math.round(w * h / 14);
  for (let i = 0; i < count; i++) {
    const size = 0.6 + next() * next() * 3.2;
    g.fillStyle = next() < 0.55 ? height ? "rgba(40,40,40,0.20)" : "rgba(110,84,48,0.16)" : height ? "rgba(220,220,220,0.14)" : "rgba(255,250,232,0.22)";
    g.fillRect(next() * w, next() * h, size, size);
  }
}
function trace(g, points) {
  g.beginPath();
  points.forEach(([x, y], i) => {
    if (i) g.lineTo(x, y);
    else g.moveTo(x, y);
  });
}
function stroke(g, points, width, colour) {
  g.lineCap = "round";
  g.lineJoin = "round";
  g.strokeStyle = colour;
  g.lineWidth = width;
  trace(g, points);
  g.stroke();
}
function steps(points, every) {
  const out = [];
  let left = every / 2;
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1], [bx, by] = points[i], length = Math.hypot(bx - ax, by - ay);
    if (!length) continue;
    const dx = (bx - ax) / length, dy = (by - ay) / length;
    for (; left <= length; left += every) out.push({ x: ax + dx * left, y: ay + dy * left, dx, dy });
    left -= length;
  }
  return out;
}
function bezier(a, b, c, d, n = 16) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, u = 1 - t;
    return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]];
  });
}
function strand(g, sheet, points, width, dots, mine) {
  if (sheet === "runes" || (sheet === "up" || sheet === "down") && sheet !== mine) return;
  const marks = steps(points, width * 0.66);
  const chevrons = (colour, thick) => {
    g.strokeStyle = colour;
    g.lineWidth = thick;
    g.lineCap = "round";
    g.lineJoin = "round";
    for (const m of marks) {
      const sx = -m.dy, sy = m.dx, r = width * 0.4;
      g.beginPath();
      g.moveTo(m.x + sx * r, m.y + sy * r);
      g.lineTo(m.x + m.dx * r * 0.8, m.y + m.dy * r * 0.8);
      g.lineTo(m.x - sx * r, m.y - sy * r);
      g.stroke();
    }
  };
  const pits = (colour) => {
    const dot3 = Math.max(0.7, width * 0.085);
    g.fillStyle = colour;
    marks.forEach((m, n) => {
      for (let i = 0; i < 9; i++) if (dots[(n * 9 + i) % Math.max(1, dots.length)]) g.fillRect(m.x - dot3 * 1.5 + i % 3 * dot3, m.y - dot3 * 1.5 + Math.floor(i / 3) * dot3, dot3, dot3);
    });
  };
  if (sheet === "colour") {
    stroke(g, points, width * 1.34, EDGE);
    stroke(g, points, width, SKIN);
    stroke(g, points, width * 0.36, SKIN_LIGHT);
    chevrons(EDGE, width * 0.1);
    pits("#f0c9a2");
  } else if (sheet === "height") {
    stroke(g, points, width * 1.5, GROOVE);
    for (const [share, grey] of [[1, "#8a8a8a"], [0.82, "#a6a6a6"], [0.6, "#c0c0c0"], [0.38, "#d2d2d2"], [0.16, "#dcdcdc"]]) stroke(g, points, width * share, grey);
    chevrons("#5a5a5a", width * 0.14);
    pits("#707070");
  } else {
    const colour = sheet === "ember" ? EMBER : null;
    g.save();
    g.globalAlpha = colour ? 0.85 : 0.5;
    stroke(g, points, width * 0.9, colour ?? glowing);
    g.restore();
    chevrons(colour ?? glowing, width * 0.14);
    pits("#fff2d0");
  }
}
var glowing = "#ffb347";
function setGlow(colour) {
  glowing = colour;
}
function rune(g, sheet, glyph, x, y, tall, backwards) {
  if (sheet === "up" || sheet === "down" || sheet === "ember") return;
  g.save();
  g.translate(x, y);
  if (backwards) g.scale(-1, 1);
  g.rotate(-Math.PI / 2);
  g.font = `${tall}px ${FONT}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineJoin = "round";
  g.lineCap = "round";
  const colour = sheet === "height" ? DEEP : sheet === "runes" ? glowing : RUNE_CUT;
  g.strokeStyle = g.fillStyle = colour;
  g.lineWidth = tall * (sheet === "height" ? 0.075 : 0.042);
  g.strokeText(glyph, 0, 0);
  g.fillText(glyph, 0, 0);
  g.restore();
}
var OUT = 0.73;
var THICK = 0.4;
function runs(fit, side, from, to) {
  const line = (s) => Array.from({ length: 25 }, (_, i) => {
    const y = from + (to - from) * i / 24;
    return [fit.mid(y) + s * fit.half(y) * OUT, y];
  });
  return { up: line(side), down: line(-side) };
}
function paintBone(g, sheet, bone, fit, side, backwards) {
  const shaft = fit.shaft, width = shaft * THICK, long = fit.bottom - fit.top, tip = bone.part === "tail";
  const from = tip ? fit.top + long * 0.3 : fit.top - width, to = fit.bottom + width;
  const tall = shaft * 1.4;
  if (sheet === "colour" || sheet === "height") {
    const small = Math.max(2.5, shaft * 0.15);
    g.font = `${small}px monospace`;
    g.textAlign = "left";
    g.textBaseline = "middle";
    g.fillStyle = sheet === "colour" ? SMALL : "#6c6c6c";
    for (const x of [-0.46, 0.46]) {
      g.save();
      g.translate(fit.mid((fit.top + fit.bottom) / 2) + x * shaft, fit.bottom);
      g.rotate(-Math.PI / 2);
      g.fillText(SMALL_TEXT.repeat(4).slice(bone.sway * 20 + x * 40 + 30 | 0), 0, 0, long);
      g.restore();
    }
  }
  const word = [...runes(bone.text.replace(/ /g, ""))];
  const low = fit.bottom - tall * 0.42, high = (tip ? fit.top + long * 0.34 : fit.top) + tall * 0.28;
  for (let i = 0, y = low; y >= high && word.length; y -= tall * 0.66) {
    const x = fit.mid(y), across = tall * 0.34, along = tall * 0.22;
    if (![[-across, -along], [across, -along], [-across, along], [across, along]].every(([dx, dy]) => fit.inside(x + (dx ?? 0), y + (dy ?? 0)))) continue;
    rune(g, sheet, word[i++ % word.length] ?? "", x, y, tall, backwards);
  }
  const dots = codeDots(bone.line), body = runs(fit, side, to, from);
  strand(g, sheet, body.up, width, dots, "up");
  strand(g, sheet, [...body.down].reverse(), width, dots, "down");
  if (tip) {
    const y = from, mid2 = fit.mid(y), reach = fit.half(y) * OUT, over = long * 0.3;
    strand(g, sheet, bezier([mid2 + side * reach, y], [mid2 + side * reach, y - over], [mid2 - side * reach, y - over], [mid2 - side * reach, y]), width * 0.92, dots, "up");
  }
}
function paintHead(g, sheet, at) {
  if (sheet === "runes" || sheet === "down") return;
  const L = at.long;
  const X = (u) => at.x + at.way * (0.5 - u) * L, Y = (v) => at.y + v * L;
  const skull = () => {
    g.beginPath();
    g.moveTo(X(1.02), Y(-0.2));
    g.bezierCurveTo(X(0.8), Y(-0.36), X(0.62), Y(-0.44), X(0.42), Y(-0.38));
    g.bezierCurveTo(X(0.3), Y(-0.34), X(0.18), Y(-0.24), X(0.05), Y(-0.3));
    g.bezierCurveTo(X(-0.08), Y(-0.34), X(-0.06), Y(-0.1), X(0.08), Y(-0.08));
    g.lineTo(X(0.46), Y(0.04));
    g.lineTo(X(0.08), Y(0.16));
    g.bezierCurveTo(X(-0.04), Y(0.2), X(0), Y(0.4), X(0.16), Y(0.34));
    g.bezierCurveTo(X(0.4), Y(0.3), X(0.7), Y(0.34), X(1.02), Y(0.18));
    g.closePath();
  };
  const ear = () => {
    g.beginPath();
    g.moveTo(X(0.62), Y(-0.36));
    g.bezierCurveTo(X(0.82), Y(-0.6), X(1.04), Y(-0.5), X(0.98), Y(-0.3));
    g.bezierCurveTo(X(0.92), Y(-0.42), X(0.8), Y(-0.4), X(0.76), Y(-0.3));
    g.closePath();
  };
  const eye = (r) => {
    g.beginPath();
    g.arc(X(0.44), Y(-0.17), L * r, 0, Math.PI * 2);
  };
  g.lineJoin = "round";
  g.lineCap = "round";
  if (sheet === "up" || sheet === "ember") {
    g.fillStyle = sheet === "ember" ? EMBER : glowing;
    g.save();
    g.globalAlpha = 0.45;
    skull();
    g.fill();
    g.restore();
    eye(0.11);
    g.fill();
    return;
  }
  const high = sheet === "height";
  for (const shape of [ear, skull]) {
    g.strokeStyle = high ? GROOVE : EDGE;
    g.lineWidth = L * 0.09;
    shape();
    g.stroke();
    g.fillStyle = high ? "#b4b4b4" : SKIN_LIGHT;
    shape();
    g.fill();
    g.strokeStyle = high ? "#6a6a6a" : EDGE;
    g.lineWidth = L * 0.035;
    shape();
    g.stroke();
  }
  g.fillStyle = high ? "#e0e0e0" : "#fbf0d0";
  eye(0.135);
  g.fill();
  g.strokeStyle = high ? DEEP : EDGE;
  g.lineWidth = L * 0.045;
  eye(0.135);
  g.stroke();
  g.fillStyle = high ? "#404040" : "#1c0804";
  eye(0.062);
  g.fill();
  g.strokeStyle = high ? GROOVE : EDGE;
  g.lineWidth = L * 0.035;
  g.beginPath();
  g.moveTo(X(0.22), Y(-0.2));
  g.quadraticCurveTo(X(0.44), Y(-0.4), X(0.68), Y(-0.24));
  g.stroke();
  g.beginPath();
  g.arc(X(0.07), Y(-0.2), L * 0.035, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.moveTo(X(0.5), Y(0.05));
  g.quadraticCurveTo(X(0.66), Y(0.22), X(0.92), Y(0.1));
  g.stroke();
}
function paintWrist(g, sheet, side, wrist) {
  const dots = codeDots(VERSE[side][3] ?? "");
  for (const run of wrist.runs) strand(g, sheet, run.points, wrist.width, dots, run.mine);
  paintHead(g, sheet, wrist.head);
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
var ANCHORS = [0, 1, 5, 9, 13, 17];
function frames(rig, names) {
  const rest = (i) => rig.rest[i] ?? [0, 0, 0];
  const wrist = rest(0), hand = Math.hypot(...sub(rest(9), wrist)) || 1, k = HAND / hand;
  const flat = unit(cross(sub(rest(5), wrist), sub(rest(17), wrist)));
  const ulnar = sub(rest(17), rest(5));
  const groups = /* @__PURE__ */ new Map();
  rig.parts.forEach((part, i) => {
    if (ends(names.get(part.seg) ?? "")) groups.set(part.seg, [...groups.get(part.seg) ?? [], i]);
  });
  const bones = [...groups].map(([segment, members]) => {
    const name = names.get(segment) ?? "";
    const [from, to] = ends(name);
    const a = rest(from), b = rest(to), along = unit(sub(b, a));
    const square = dot(flat, along), palm = unit([flat[0] - along[0] * square, flat[1] - along[1] * square, flat[2] - along[2] * square]);
    const across = cross(along, palm), viewer = cross(across, along);
    const parts = members.map((at) => {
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
    for (const { placed } of parts) for (let i = 0; i < placed.positions.length; i += 3) {
      const x = placed.positions[i] ?? 0, y = placed.positions[i + 1] ?? 0;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
    const width = Math.ceil(x1 - x0) + PAD * 2, height = Math.ceil(y1 - y0) + PAD * 2;
    for (const { placed } of parts) for (let i = 0; i < placed.positions.length; i += 3) {
      placed.positions[i] = (placed.positions[i] ?? 0) - x0 + PAD;
      placed.positions[i + 1] = (placed.positions[i + 1] ?? 0) - y0 + PAD;
    }
    const ax = PAD - x0, ay = height - (PAD - y0);
    return {
      segment,
      name,
      from,
      to,
      width,
      height,
      ax,
      ay,
      length: Math.hypot(...sub(b, a)) * k,
      side: Math.sign(dot(ulnar, across)) || 1,
      parts,
      onto: (p) => [ax + dot(sub(p, a), across) * k, ay - dot(sub(p, a), along) * k],
      back: ([x, y]) => [0, 1, 2].map((i) => (a[i] ?? 0) + (across[i] ?? 0) * (x - ax) / k + (along[i] ?? 0) * (ay - y) / k)
    };
  });
  const palmFrame = bones.find((bone) => bone.segment === SEGMENT_INDEX.palm);
  return { bones, anchors: new Map(ANCHORS.map((i) => [i, palmFrame ? palmFrame.onto(rest(i)) : [0, 0]])) };
}
var through = (m, [x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
var clamp = (v, low, high) => Math.min(high, Math.max(low, v));
function wristFit(anchors2, screen, size) {
  const pairs = ANCHORS.map((i) => [anchors2.get(i) ?? [0, 0], screen(i)]);
  const mean = (j, k) => pairs.reduce((sum, pair) => sum + (pair[j][k] ?? 0), 0) / pairs.length;
  const rx = mean(0, 0), ry = mean(0, 1), sx = mean(1, 0), sy = mean(1, 1);
  let xx = 0, xy = 0, yy = 0, ux = 0, uy = 0, vx = 0, vy = 0;
  for (const [[px, py], [qx, qy]] of pairs) {
    const x = px - rx, y = py - ry, X = qx - sx, Y = qy - sy;
    xx += x * x;
    xy += x * y;
    yy += y * y;
    ux += X * x;
    uy += X * y;
    vx += Y * x;
    vy += Y * y;
  }
  const det = xx * yy - xy * xy || 1;
  const across = [(ux * yy - uy * xy) / det, (vx * yy - vy * xy) / det];
  const down = [(uy * xx - ux * xy) / det, (vy * xx - vx * xy) / det];
  const long = Math.hypot(...down) || 1e-9, along = [down[0] / long, down[1] / long];
  const shear = across[0] * along[0] + across[1] * along[1];
  const wide = across[0] * along[1] - across[1] * along[0];
  const height = clamp(long, size * 0.75, size * 1.35), width = (Math.sign(wide) || 1) * clamp(Math.abs(wide), size * 0.5, size * 1.3), lean = clamp(shear, -size * 0.6, size * 0.6);
  const a = along[0] * lean + along[1] * width, b = along[1] * lean - along[0] * width, c = along[0] * height, d = along[1] * height;
  return { m: [a, b, c, d, sx - a * rx - c * ry, sy - b * rx - d * ry], mirrored: width < 0 };
}
function place(bones, anchors2, points, height) {
  const at = (i) => {
    const p = points[i] ?? [0, 0, 0];
    return [p[0], height - p[1], p[2]];
  };
  const screen = (i) => {
    const [x, y] = at(i);
    return [x, y];
  };
  const wrist = at(0), middle = at(9);
  const size = Math.hypot(middle[0] - wrist[0], middle[1] - wrist[1], middle[2] - wrist[2]);
  if (size < 8) return [];
  const unit_ = size / HAND, fit = wristFit(anchors2, screen, unit_), mirror = fit.mirrored ? -1 : 1;
  return bones.map((bone, i) => {
    const depth = at(bone.from)[2] + at(bone.to)[2];
    if (bone.segment === SEGMENT_INDEX.palm) return { bone: i, m: fit.m, mirrored: fit.mirrored, depth };
    const start = bone.from === 0 || bone.from === 1 ? through(fit.m, anchors2.get(bone.from) ?? [0, 0]) : screen(bone.from);
    const end = screen(bone.to), dx = end[0] - start[0], dy = end[1] - start[1], reach = Math.hypot(dx, dy);
    const stem = bone.from === 0 || bone.from === 1;
    const long = clamp(reach / (bone.length || 1), unit_ * (stem ? 0.35 : 0.45), unit_ * (stem ? 2.2 : 1.6));
    const angle = reach > 1e-6 ? Math.atan2(dy, dx) + Math.PI / 2 : 0, cos = Math.cos(angle), sin = Math.sin(angle);
    const a = cos * unit_ * mirror, b = sin * unit_ * mirror, c = -sin * long, d = cos * long;
    return { bone: i, m: [a, b, c, d, start[0] - a * bone.ax - c * bone.ay, start[1] - b * bone.ax - d * bone.ay], mirrored: fit.mirrored, depth };
  }).sort((p, q) => p.depth - q.depth);
}
var FINE = 2;
function canvasOf(width, height) {
  const out = document.createElement("canvas");
  out.width = width;
  out.height = height;
  return out;
}
function fitOf(alpha, width, height) {
  const solid = (x, y) => x >= 0 && y >= 0 && x < width && y < height && (alpha[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] ?? 0) > 128;
  const rows = Array.from({ length: height }, (_, y) => {
    let low = -1, high = -1;
    for (let x = 0; x < width; x++) if (solid(x, y)) {
      if (low < 0) low = x;
      high = x;
    }
    return low < 0 ? null : [(low + high) / 2, (high - low) / 2];
  });
  const filled = rows.flatMap((row, y) => row ? [y] : []);
  const top = filled[0] ?? 0, bottom = filled[filled.length - 1] ?? height;
  const waist = rows.slice(Math.floor(top + (bottom - top) * 0.25), Math.ceil(top + (bottom - top) * 0.75)).flatMap((r) => r ? [r[1]] : []).sort((a, b) => a - b);
  const shaft = waist[waist.length >> 1] ?? width / 2;
  const average = (y, k) => {
    let sum = 0, n = 0;
    for (let d = -7; d <= 7; d++) {
      const row = rows[clamp(Math.round(y) + d, top, bottom)];
      if (row) {
        sum += row[k];
        n++;
      }
    }
    return n ? sum / n : k ? shaft : width / 2;
  };
  return { mid: (y) => average(y, 0), half: (y) => clamp(average(y, 1), shaft * 0.7, shaft * 1.3), inside: solid, shaft, top, bottom };
}
function column(fit, x) {
  let first = -1, last = -1;
  for (let y = fit.top; y <= fit.bottom; y++) if (fit.inside(x, y)) {
    if (first < 0) first = y;
    last = y;
  }
  return first < 0 ? null : [first, last];
}
function crossings(palm, fit, bases, mix) {
  const top = (p) => {
    const found = column(fit, p[0]);
    return [p[0], found ? clamp(p[1], found[0] + 7, found[1] - 7) : p[1]];
  };
  const order = ["mc5", "mc4", "mc3", "mc2", "mc1"].flatMap((name) => {
    const base = bases.get(name);
    return base ? [{ ...base, name }] : [];
  });
  const width = order.length ? order.reduce((sum, b) => sum + b.width, 0) / order.length : fit.shaft * 0.2;
  const deep = (fit.bottom - fit.top) * 0.2;
  const runsOut = [];
  const stub = (from, mine) => runsOut.push({ points: [from, top(from)], mine });
  order.forEach((base) => {
    stub(base.up, "up");
    stub(base.down, "down");
  });
  for (let i = 0; i + 1 < order.length; i++) {
    const a = top(order[i].down), b = top(order[i + 1].up);
    runsOut.push({ points: mix(a, [a[0], a[1] + deep], [b[0], b[1] + deep], b), mine: "up" });
  }
  const little = order[0], thumb = order[order.length - 1];
  const long = fit.bottom - fit.top, centre = fit.mid(fit.top + long * 0.62);
  const way = thumb ? Math.sign(thumb.down[0] - centre) || 1 : 1;
  const size = Math.min(fit.half(fit.top + long * 0.55) * 1.14, long * 0.95);
  const head = { x: centre - way * size * 0.04, y: fit.top + long * 0.55, long: size, way };
  if (little && thumb) {
    const neck = [head.x - way * size * 0.48, head.y], jaws = [head.x + way * size * 0.3, head.y + size * 0.06];
    const rise = top(little.up), fall = top(thumb.down);
    runsOut.push({ points: mix(rise, [rise[0], rise[1] + deep * 1.4], [neck[0] - way * size * 0.2, neck[1]], neck), mine: "up" });
    runsOut.push({ points: mix(fall, [fall[0] + way * size * 0.2, fit.bottom - 4], [jaws[0] + way * size * 0.3, jaws[1] + size * 0.3], jaws), mine: "down" });
  }
  return { runs: runsOut, width: width * 1.05, head };
}
function picture(rig, names, studio, carver, span, bezier2) {
  const { bones, anchors: anchors2 } = frames(rig, names);
  const bases = /* @__PURE__ */ new Map();
  const palm = bones.find((b) => b.segment === SEGMENT_INDEX.palm);
  const made = [...bones].sort((a, b) => (a === palm ? 1 : 0) - (b === palm ? 1 : 0)).map((frame) => {
    const { width, height } = frame, plain = studio.plain(frame);
    const read = canvasOf(width, height).getContext("2d", { willReadFrequently: true });
    read?.drawImage(plain, 0, 0);
    const fit = fitOf(read?.getImageData(0, 0, width, height).data ?? new Uint8ClampedArray(width * height * 4), width, height);
    let wrist = null;
    if (frame === palm) wrist = crossings(frame, fit, bases, bezier2);
    else if (frame.name.startsWith("mc")) {
      const y = fit.bottom - 8, mid2 = fit.mid(y), reach = fit.half(y) * carver.out;
      const onWrist = (x) => palm ? palm.onto(frame.back([x, y])) : [x, y];
      bases.set(frame.name, { up: onWrist(mid2 + frame.side * reach), down: onWrist(mid2 - frame.side * reach), width: fit.shaft * carver.thick });
    }
    const sheet = (kind, backwards, scale) => {
      const out = canvasOf(width * scale, height * scale), g = out.getContext("2d");
      if (!g) return out;
      g.scale(scale, scale);
      if (kind === "colour" || kind === "height") carver.ground(g, kind, width, height, frame.segment + 1);
      if (wrist) carver.wrist(g, kind, wrist);
      else carver.bone(g, kind, frame.name, fit, frame.side, backwards);
      return out;
    };
    const carved = (backwards) => {
      const height_ = sheet("height", backwards, FINE);
      return outlined(studio.carved(frame, sheet("colour", backwards, FINE), soft(height_), backwards), width, height);
    };
    let image = [carved(false), carved(true)];
    if (wrist) {
      const bed = bound(plain, sheet("colour", false, 1));
      image = [laid(bed, image[0]), laid(bed, image[1])];
    }
    const lit = (kind, backwards) => {
      const out = sheet(kind, backwards, 1), g = out.getContext("2d");
      if (g) {
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.globalCompositeOperation = "destination-in";
        g.drawImage(plain, 0, 0);
      }
      return out;
    };
    const long = span(frame.name), at = long ? (long.from + long.to) / 2 : 0;
    const ray = { "5": 0, "4": 1, "3": 2, "2": 3, "1": 4 }[frame.name.slice(-1)] ?? 0;
    return {
      segment: frame.segment,
      from: frame.from,
      to: frame.to,
      ax: frame.ax,
      ay: frame.ay,
      length: frame.length,
      image,
      runes: wrist ? null : [lit("runes", false), lit("runes", true)],
      up: lit("up", false),
      down: lit("down", false),
      ember: lit("ember", false),
      at,
      upAt: wrist ? 0 : ray * 0.2 + at * 0.1,
      downAt: wrist ? 0.98 : ray * 0.2 + 0.2 - at * 0.1
    };
  });
  return { bones: made, anchors: anchors2, hand: HAND };
}
function bound(plain, sheet) {
  const reach = Math.round(HAND * 0.022), edge = reach * 2;
  const width = plain.width + edge * 2, height = plain.height + edge * 2;
  const grown = (from) => {
    const out2 = canvasOf(width, height), g2 = out2.getContext("2d");
    for (let i = 0; i < 16 && g2; i++) g2.drawImage(from, Math.cos(i * Math.PI / 8) * reach, Math.sin(i * Math.PI / 8) * reach);
    g2?.drawImage(from, 0, 0);
    return out2;
  };
  const framed = canvasOf(width, height);
  framed.getContext("2d")?.drawImage(plain, edge, edge);
  const wide = grown(framed), outside = canvasOf(width, height), o = outside.getContext("2d");
  if (o) {
    o.fillRect(0, 0, width, height);
    o.globalCompositeOperation = "destination-out";
    for (let i = 0; i < 4; i++) o.drawImage(wide, 0, 0);
  }
  const filled = canvasOf(width, height), f = filled.getContext("2d");
  if (f) {
    f.drawImage(wide, 0, 0);
    f.globalCompositeOperation = "destination-out";
    const shrink = grown(outside);
    for (let i = 0; i < 4; i++) f.drawImage(shrink, 0, 0);
  }
  const out = canvasOf(plain.width, plain.height), g = out.getContext("2d");
  if (!g) return out;
  g.drawImage(filled, -edge, -edge);
  g.globalCompositeOperation = "source-in";
  g.drawImage(sheet, 0, 0);
  g.globalCompositeOperation = "source-atop";
  g.fillStyle = "rgba(30,14,4,0.38)";
  g.fillRect(0, 0, plain.width, plain.height);
  return out;
}
function laid(under, over) {
  const out = canvasOf(over.width, over.height), g = out.getContext("2d");
  g?.drawImage(under, 0, 0);
  g?.drawImage(over, 0, 0);
  return out;
}
function soft(sheet) {
  const out = canvasOf(sheet.width, sheet.height), g = out.getContext("2d");
  if (!g) return sheet;
  g.fillStyle = "#8c8c8c";
  g.fillRect(0, 0, out.width, out.height);
  g.filter = `blur(${FINE * 0.8}px)`;
  g.drawImage(sheet, 0, 0);
  return out;
}
function outlined(image, width, height) {
  const out = canvasOf(width, height), g = out.getContext("2d");
  if (!g) return image;
  g.imageSmoothingQuality = "high";
  g.shadowColor = "rgba(8,14,24,0.75)";
  g.shadowBlur = 1.5;
  g.drawImage(image, 0, 0, width, height);
  g.shadowColor = "transparent";
  g.drawImage(image, 0, 0, width, height);
  return out;
}
function lay(g, sprites, points, height, active, light = null) {
  g.save();
  if (!active) g.globalAlpha *= 0.62;
  for (const lie of place(sprites.bones, sprites.anchors, points, height)) {
    const bone = sprites.bones[lie.bone], face = lie.mirrored ? 1 : 0;
    g.save();
    g.transform(...lie.m);
    g.drawImage(bone.image[face], 0, 0);
    if (active && light) {
      g.globalCompositeOperation = "lighter";
      const glow = (picture_, strength) => {
        if (!picture_ || strength <= 0.04) return;
        g.globalAlpha = Math.min(1, strength);
        g.drawImage(picture_, 0, 0);
      };
      glow(bone.runes?.[face], light.runes(bone.at));
      glow(bone.up, light.body(bone.upAt));
      glow(bone.down, light.body(bone.downAt));
      glow(bone.ember, light.ember);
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
  let active = false, touching = false, clenched = false, woke = -1e9, slept = -1e9, pressed = -1e9, released = -1e9, last = null;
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
      const tight = hand.active && (clenched ? closed > 0.5 : closed > 0.75);
      if (tight && !clenched && preset.motes) for (const at of [7, 12, 17, 22]) {
        const knuckle = hand.joints[at];
        if (knuckle) for (let i = 0; i < 6; i++) motes.push({ x: knuckle.x + (random() - 0.5) * 16, y: knuckle.y, vx: (random() - 0.5) * 70, vy: -60 - random() * 120, born: seconds, life: 0.6 + random() * 0.7, glyph: Math.floor(random() * 16), size: 8 + random() * 8, ember: true });
      }
      clenched = tight;
      if (motes.length > MOST) motes.splice(0, motes.length - MOST);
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
var BONE = "#eadfc2";
function lights(glow, seconds) {
  const band = (from, width) => Math.exp(-((from / width) ** 2));
  return {
    runes: (at) => at > glow.reach ? 0 : glow.base * 0.12 + glow.amp * band(at - glow.front, 0.14) + glow.press * 0.1,
    body(at) {
      const fromHead = Math.min(at, 1 - at);
      if (fromHead * 2 > glow.reach) return 0;
      const apart = Math.abs(at - glow.front);
      return glow.base * 0.1 + Math.min(1, glow.amp * 2.2) * band(Math.min(apart, Math.abs(1 - apart)), 0.07) + glow.press * 0.45;
    },
    ember: glow.fist > 0.55 ? glow.fist * (0.55 + 0.45 * (0.5 + 0.5 * Math.sin(seconds * 5.5)) ** 2) : 0
  };
}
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
    setGlow(preset.tint);
    const bare = new T.MeshLambertMaterial({ color: 15392706, side: T.DoubleSide, transparent: true });
    let cut = null;
    const pictured = (side) => {
      const rig = rigs[side], text = carving(side);
      const shoot = (frame, material, fine, lamp) => {
        const made = frame.parts.map(({ at, placed }) => {
          const part = rig.parts[at];
          const mesh = stage.mesh(placed.positions, placed.normals, part.indices, material);
          const uv = new Float32Array(placed.positions.length / 3 * 2);
          for (let i = 0; i < uv.length / 2; i++) uv.set([(placed.positions[i * 3] ?? 0) / frame.width, (placed.positions[i * 3 + 1] ?? 0) / frame.height], i * 2);
          mesh.mesh.geometry.setAttribute("uv", new T.BufferAttribute(uv, 2));
          mesh.mesh.visible = true;
          return mesh;
        });
        const image = stage.bake(frame.width, frame.height, fine, lamp);
        made.forEach(({ mesh }) => {
          stage.scene.remove(mesh);
          mesh.geometry.dispose();
        });
        return image;
      };
      const studio = {
        plain: (frame) => shoot(frame, bare, 1, 0),
        carved(frame, colour, height, backwards) {
          const map = new T.CanvasTexture(colour), bump = new T.CanvasTexture(height);
          map.colorSpace = T.SRGBColorSpace;
          bump.colorSpace = T.NoColorSpace;
          cut ??= new T.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 5, roughness: 0.6, metalness: 0, side: T.DoubleSide, transparent: true });
          cut.map = map;
          cut.bumpMap = bump;
          const image = shoot(frame, cut, FINE, backwards ? 1 : -1);
          map.dispose();
          bump.dispose();
          return image;
        }
      };
      const carver = {
        bone(g, kind, name, fit, up, backwards) {
          const bone = text[name];
          if (bone) paintBone(g, kind, bone, fit, up, backwards);
          return !!bone;
        },
        wrist: (g, kind, wrist) => paintWrist(g, kind, side, wrist),
        ground(g, kind, width, height, seed) {
          g.fillStyle = kind === "height" ? "#8c8c8c" : BONE;
          g.fillRect(0, 0, width, height);
          speckle(g, width, height, kind === "height", seed);
        },
        thick: THICK,
        out: OUT
      };
      return picture(rig, nameOf, studio, carver, (name) => text[name] ?? null, (a, b, c, d) => bezier(a, b, c, d));
    };
    const sprites = { Right: pictured("Right"), Left: pictured("Left") };
    bare.dispose();
    cut?.dispose();
    stage.dispose();
    let strength = NaN, asked = 0, surface = null;
    const slots = [];
    return {
      draw(g, frame) {
        const seconds = performance.now() / 1e3;
        if (asked-- <= 0) {
          asked = 30;
          strength = parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue("--drawn-hand"));
        }
        surface = g.canvas;
        const solid = Number.isFinite(strength) ? (0.85 + 0.15 * Math.min(1, strength)).toFixed(2) : "";
        if (surface.style && surface.style.opacity !== solid) surface.style.opacity = solid;
        const shown = [];
        for (let i = 0; i < 2; i++) {
          const hand = frame.hands[i];
          if (!hand) continue;
          let slot = slots[i];
          if (!slot || slot.side !== hand.side || slot.id !== hand.id) slot = slots[i] = { side: hand.side, id: hand.id, mind: mind(preset) };
          const glow = slot.mind.step(hand, seconds);
          lay(g, sprites[slot.side], rigPoints(hand, frame.height), frame.height, hand.active, lights(glow, seconds));
          shown.push(slot.mind);
        }
        if (!shown.length) return;
        g.save();
        g.globalCompositeOperation = "lighter";
        g.textAlign = "center";
        g.textBaseline = "middle";
        for (const each of shown) for (const m of each.motes) {
          g.globalAlpha = Math.max(0, 1 - (seconds - m.born) / m.life);
          g.fillStyle = m.ember ? EMBER : preset.tint;
          g.font = `${m.size}px ${FONT}`;
          g.fillText(runes("fuþorkhniastbmlR"[m.glyph] ?? "a"), m.x, m.y);
        }
        g.restore();
      },
      dispose() {
        if (surface?.style) surface.style.opacity = "";
      }
    };
  }
};
var rune_default = look;
export {
  carving,
  rune_default as default,
  lights,
  splitLine
};
