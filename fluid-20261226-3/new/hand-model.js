// Made from core/hand-model by scripts/one-hand/bundle.mjs. Do not edit here.
// flagship/whiteboard/shell-look.json
var shell_look_default = { handModel: { bones: { usual: { thumb: 1, index: 0.88, middle: 1, ring: 0.93, little: 0.76 }, over: 1.2, most: 1.4, shortest: 0.95, longest: 1.2, learnPerS: 0.09, rememberMs: 1e3 }, cue: { point: { indexMax: 30, outerMin: 44, keepIndexMax: 42, keepOuterMin: 31 }, open: { indexMax: 30, outerMax: 23, keepMax: 39 }, fist: { min: 70, keepMin: 55 }, press: { closeSpeedMin: 70, indexSpeedMax: 65, indexSpeedBeforeMax: 85, indexLookAheadS: 0.05, indexMax: 35, jumpCurlMin: 55, jumpSpeedMin: 140, jumpReopenSpeedMax: 650 }, lift: { indexMax: 30, outerMax: 38, openSpeedMin: 75 } }, shapes: { pointReach: 1.15, armPointReach: 1.25, foldReach: 1.15, palmThumbGap: 0.065, palmFingerReach: 0.07, palmThumbGapOfHand: 0.36, palmFingerReachOfHand: 0.39, thumbBendMax: 45, thumbUpright: 0.65, nearlyStraight: 39 }, stroke: { indexMax: 42, outerMin: 44, indexChangeMax: 25, outerChangeMax: 55, sizeMin: 0.75, sizeMax: 1.33, jumpHandSizes: 2, shapeSlack: 0.6, carryMs: 100, farShare: 0.5 }, learn: { steady: 0.03, openMax: 0.02, pointMin: 0.09, spanMin: 0.05, downShare: 0.72, raiseMax: 0.02, keep: 9, forgetMs: 150 }, ownFold: { steady: 0.05, steadyMs: 90, spanMin: 0.45, apartMax: 0.35, down: 0.55, lift: 0.3, paceMin: 0.3, keep: 12, forgetMs: 1e3 }, range: { leadMs: 50, leadMaxMs: 75, horizonMs: 33, horizonMaxMs: 50, aligned: 0.9, finishStepMax: 0.15, previewOfHand: 0.5 }, cursor: { restSpeed: 0.0225, rampSpeed: 0.0525, speedMax: 3, straight: 0.76, hoverMaxMs: 33, forgetMs: 140, holdMs: 120, glideFps: 15, moveMinPx: 1.5, quietMaxPx: 1.5, quietBasePx: 0.65, noiseStartPx: 0.75, noiseShare: 0.15, holdBackPx: 0.72, rampBasePx: 2, rampQuiet: 2 }, drawn: { minCutoff: 1, beta: 10, alpha: 0.5, leadMs: 40, maxLead: 0.08 }, ahead: { desp: { alpha: 0.5, maxLead: 0.08 }, mass: { memoryMs: 60, maxLead: 0.08 }, kalman: { accelNoise: 2e-8, measureNoise: 2e-5, maxLead: 0.08 }, rapier: { alpha: 0.75, maxLead: 0.08, dampingPerS: 1, accelMs: 15, speedGate: 0.08, brakeGain: 5, stepMs: 8 } }, reading: { scoreMin: 0.5, settle: 0.5, backwardDeg: -40 }, clinical: { on: true, moves: false, study: { name: "Gu 2026, 59 people, 118 hands, hand goniometer", link: "https://doi.org/10.1177/00368504261460247", within: 10, from: "published" }, spreads: 1.64, fullBarAt: 0.6, cantTellOver: 40, rough: { over: 20, reach: 1.96, words: "Rough guess, wide range" }, steepest: 2.8, leastNearer: 2, mostWorse: 0.5, leastMovement: 0.9, view: { front: 0.87, edge: 0.5, turnedTimes: 2 }, fist: { knuckle: { from: 30, to: 60 }, middle: { from: 50, to: 80 }, half: 45 }, joints: { "thumb.mcp": { straight: { miss: -1.18, spread: 2.88 }, bent: { miss: -0.22, spread: 2.98 }, reach: 50, leastStraight: 10, leastBent: 20, low: -40, high: 90 }, "thumb.ip": { straight: { miss: -3.07, spread: 3.78 }, bent: { miss: -2.44, spread: 4.29 }, reach: 80, leastStraight: 10, leastBent: 20, low: -60, high: 100 }, "index.mcp": { straight: { miss: 1.71, spread: 2.17 }, bent: { miss: -12, spread: 10.64 }, reach: 90, leastStraight: 10, leastBent: 20, low: -45, high: 110 }, "index.pip": { straight: { miss: 1.46, spread: 2.42 }, bent: { miss: 14.28, spread: 16.44 }, reach: 100, leastStraight: 10, leastBent: 25, low: -60, high: 130 }, "index.dip": { straight: { miss: -0.98, spread: 3.12 }, bent: { miss: -3.66, spread: 11.07 }, reach: 70, leastStraight: 10, leastBent: 20, low: -60, high: 100 }, "middle.mcp": { straight: { miss: 1.4, spread: 1.56 }, bent: { miss: -12.98, spread: 11.91 }, reach: 90, leastStraight: 10, leastBent: 20, low: -45, high: 110 }, "middle.pip": { straight: { miss: 1.83, spread: 2.92 }, bent: { miss: 17.68, spread: 15.57 }, reach: 100, leastStraight: 10, leastBent: 25, low: -60, high: 130 }, "middle.dip": { straight: { miss: -1.15, spread: 3.05 }, bent: { miss: -6.04, spread: 11.73 }, reach: 70, leastStraight: 10, leastBent: 20, low: -60, high: 100 }, "ring.mcp": { straight: { miss: 1.3, spread: 2 }, bent: { miss: -10.17, spread: 11.45 }, reach: 90, leastStraight: 10, leastBent: 20, low: -45, high: 110 }, "ring.pip": { straight: { miss: 1.45, spread: 3.25 }, bent: { miss: 26.99, spread: 17.48 }, reach: 100, leastStraight: 10, leastBent: 25, low: -60, high: 130 }, "ring.dip": { straight: { miss: -3.17, spread: 3.39 }, bent: { miss: -2.33, spread: 15.32 }, reach: 70, leastStraight: 10, leastBent: 20, low: -60, high: 100 }, "little.mcp": { straight: { miss: 1.57, spread: 2.35 }, bent: { miss: -17.79, spread: 16.72 }, reach: 90, leastStraight: 10, leastBent: 20, low: -45, high: 110 }, "little.pip": { straight: { miss: -3.21, spread: 3.5 }, bent: { miss: 36.95, spread: 22.41 }, reach: 100, leastStraight: 10, leastBent: 25, low: -60, high: 130 }, "little.dip": { straight: { miss: -5.08, spread: 4.22 }, bent: { miss: 2.64, spread: 17.75 }, reach: 70, leastStraight: 10, leastBent: 20, low: -60, high: 100 } } }, repeat: { closedAt: 0.6, openAt: 0.4, fingers: 3, cantTellOver: 40 }, path: { carryOnLostLine: true, endAtRest: { stillPx: 6, stepPx: 20, restMs: 60, leastMs: 30, waitMs: 90 }, steadyPress: false, betweenPoints: false, boundedHand: false } } };

// core/hand-model/settings.ts
var written = shell_look_default.handModel;
var tune = JSON.parse(JSON.stringify(written));
function useHandSettings(next) {
  const check = (want, got, path2) => {
    if (typeof got !== "object" || !got) throw new Error(`Setting ${path2} is missing`);
    for (const key of Object.keys(got)) if (!Object.hasOwn(want, key)) throw new Error(`Setting ${path2}.${key} is not known`);
    for (const [key, v] of Object.entries(want)) {
      const has = got[key];
      if (typeof v === "object") check(v, has, `${path2}.${key}`);
      else if (typeof has !== typeof v || typeof has === "number" && !Number.isFinite(has)) throw new Error(`Setting ${path2}.${key} is missing or not a ${typeof v}`);
    }
  };
  check(written, next, "handModel");
  const copy = (to, from) => {
    for (const [key, v] of Object.entries(from)) if (typeof v === "object") copy(to[key], v);
    else to[key] = v;
  };
  copy(tune, next);
}
var path = () => tune.path;

// core/hand-model/reading.ts
var FINGERS = ["thumb", "index", "middle", "ring", "little"];
var n = (a, i) => a[i];
var sub = (a, b) => [n(a, 0) - n(b, 0), n(a, 1) - n(b, 1), n(a, 2) - n(b, 2)];
var add = (a, b, k = 1) => [n(a, 0) + k * n(b, 0), n(a, 1) + k * n(b, 1), n(a, 2) + k * n(b, 2)];
var dot = (a, b) => n(a, 0) * n(b, 0) + n(a, 1) * n(b, 1) + n(a, 2) * n(b, 2);
var len = (a) => Math.hypot(...a);
var unit = (a) => {
  const l = len(a) || 1;
  return [n(a, 0) / l, n(a, 1) / l, n(a, 2) / l];
};
var cross = (a, b) => [n(a, 1) * n(b, 2) - n(a, 2) * n(b, 1), n(a, 2) * n(b, 0) - n(a, 0) * n(b, 2), n(a, 0) * n(b, 1) - n(a, 1) * n(b, 0)];
var DEG = 180 / Math.PI;
var RAD = Math.PI / 180;
var between = (a, b) => Math.acos(Math.max(-1, Math.min(1, dot(a, b)))) * DEG;
var blank = () => Object.fromEntries(FINGERS.map((f, i) => [f, i ? { mcp: null, pip: null, dip: null } : { mcp: null, ip: null }]));
function palmNormal(p, label) {
  const [wrist, index, little] = [p?.[0], p?.[5], p?.[17]];
  if (!wrist || !index || !little || label !== "Left" && label !== "Right") return null;
  const c = cross(sub(index, wrist), sub(little, wrist));
  return len(c) > 0 ? unit(label === "Right" ? c : [-n(c, 0), -n(c, 1), -n(c, 2)]) : null;
}
function oneHandModel(input = {}) {
  const { label, mirroredInput, score = 1, image, world } = input;
  const side = label === "Left" || label === "Right" ? mirroredInput ? label === "Left" ? "Right" : "Left" : label : null, angles2 = blank();
  const read = { side, angles: angles2, image: image ?? null, world: world ?? null };
  if (!world?.length || !image?.length || score < tune.reading.scoreMin) return read;
  const p = world.map((q, i) => {
    const s = image[i];
    return q && s && [q.x, q.y, q.z].every(Number.isFinite) && s.x >= 0 && s.x <= 1 && s.y >= 0 && s.y <= 1 ? [q.x, q.y, q.z] : null;
  });
  const palm2 = palmNormal(p, label);
  FINGERS.forEach((f, i) => {
    const ids = i ? [0, 4 * i + 1, 4 * i + 2, 4 * i + 3, 4 * i + 4] : [1, 2, 3, 4];
    Object.keys(angles2[f]).forEach((name, k) => {
      const [a, j, b] = ids.slice(k, k + 3).map((id) => p[id]);
      if (!a || !j || !b || !palm2) return;
      const u0 = unit(sub(j, a)), u = unit(sub(b, j));
      if (i && !k) {
        const along = unit(add(u0, palm2, -dot(u0, palm2))), out = dot(u, palm2), flat = add(u, palm2, -out);
        angles2[f][name] = Math.atan2(out, len(flat) * (dot(flat, along) < 0 ? -1 : 1)) * DEG;
        return;
      }
      let axis;
      if (i) {
        const mcp = p[4 * i + 1], wrist = p[0];
        if (!mcp || !wrist) return;
        axis = cross(unit(add(sub(mcp, wrist), palm2, -dot(sub(mcp, wrist), palm2))), palm2);
      } else {
        const little = p[17];
        if (!little) return;
        axis = cross(u0, unit(add(palm2, unit(sub(little, j)))));
      }
      const signed = (v) => between(u0, v) * (dot(cross(u0, v), axis) < 0 ? -1 : 1), bend2 = signed(u);
      const turned = name === "dip" && bend2 < tune.reading.backwardDeg ? signed([n(u, 0), n(u, 1), -n(u, 2)]) : bend2;
      angles2[f][name] = turned > 0 ? turned : bend2;
    });
  });
  return read;
}
function settle(shown, angles2) {
  return Object.fromEntries(FINGERS.map((f) => [f, Object.fromEntries(Object.entries(angles2[f]).map(([j, v]) => {
    const was = shown?.[f]?.[j];
    return [j, v === null ? null : was == null ? v : was + (v - was) * tune.reading.settle];
  }))]));
}
var START = { index: 5, middle: 9, ring: 13, little: 17 };
function curl(points, finger2, aspect) {
  const k = START[finger2], at5 = (i) => {
    const q = points[i];
    return [q.x * aspect, q.y, (q.z ?? 0) * aspect];
  };
  const bone2 = (i) => sub(at5(k + i + 1), at5(k + i));
  const turn2 = (a, b) => Math.acos(Math.max(-1, Math.min(1, dot(a, b) / (len(a) * len(b))))) * 180 / Math.PI;
  return turn2(bone2(0), bone2(1)) + turn2(bone2(1), bone2(2));
}
var rotate = (v, k, a) => add(add(add([0, 0, 0], v, Math.cos(a)), cross(k, v), Math.sin(a)), k, dot(k, v) * (1 - Math.cos(a)));
var INSIDE = Array.from({ length: 21 }, () => ({ x: 0.5, y: 0.5 }));
var asWorld = (points) => points.map(([x, y, z]) => ({ x, y, z }));
var restAngles = (rest, side) => oneHandModel({ label: side, mirroredInput: false, image: INSIDE, world: asWorld(Array.from({ length: 21 }, (_, i) => rest[i])) }).angles;
function posed(rest, side, angles2) {
  const r = (i) => rest[i];
  const p = Array.from({ length: 21 }, (_, i) => [...r(i)]);
  if (!angles2) return p;
  const at5 = (i) => p[i], base = restAngles(rest, side);
  const bend2 = (f, j) => (angles2[f]?.[j] ?? base[f][j]) * RAD;
  const palm2 = palmNormal(p, side);
  FINGERS.forEach((f, i) => {
    if (!i) return;
    const k = 4 * i + 1, d = sub(r(k + 1), r(k)), flat = unit(add(d, palm2, -dot(d, palm2)));
    let a = 0;
    ["mcp", "pip", "dip"].forEach((j, m) => {
      a += bend2(f, j);
      p[k + m + 1] = add(at5(k + m), add(add([0, 0, 0], flat, Math.cos(a)), palm2, Math.sin(a)), len(sub(r(k + m + 1), r(k + m))));
    });
  });
  let u = unit(sub(r(2), r(1)));
  [["mcp", 2], ["ip", 3]].forEach(([j, k]) => {
    const toward = unit(add(palm2, unit(sub(r(17), at5(k)))));
    u = rotate(u, unit(cross(u, toward)), bend2("thumb", j));
    p[k + 1] = add(at5(k), u, len(sub(r(k + 1), r(k))));
  });
  return p;
}

// core/hand-model/pace.ts
var KEPT = 9;
var ENOUGH = 3;
var SPARE = 2.5;
var MOST = 3;
var PAUSE_MS = 1e3;
function createGapLimit(settingMs) {
  let gaps = [], ms = settingMs, usual = 0;
  return {
    get ms() {
      return ms;
    },
    get usual() {
      return usual;
    },
    tooLong(gapMs) {
      const broken = !(gapMs <= ms);
      if (!(gapMs > 0 && gapMs <= PAUSE_MS)) return broken;
      gaps = [...gaps, gapMs].slice(-KEPT);
      usual = gaps.length < ENOUGH ? 0 : [...gaps].sort((a, b) => a - b)[gaps.length - 1 >> 1];
      ms = Math.min(MOST * settingMs, Math.max(settingMs, SPARE * usual));
      return broken;
    }
  };
}

// core/hand-model/curl.ts
var delta = (a, b, aspect) => [(b.x - a.x) * aspect, b.y - a.y, ((b.z ?? 0) - (a.z ?? 0)) * aspect];
var length = (v) => Math.hypot(...v);
var angle = (a, b) => {
  const cosine = (0 + a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (length(a) * length(b));
  return Math.acos(Math.max(-1, Math.min(1, cosine))) * 180 / Math.PI;
};
var validPoint = (p) => !!p && Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z ?? 0);
var bone = (hand, i, j, aspect) => delta(hand[i], hand[j], aspect);
var bones = (hand, k, aspect) => [bone(hand, k, k + 1, aspect), bone(hand, k + 1, k + 2, aspect), bone(hand, k + 2, k + 3, aspect)];
var fingerBend = (hand, knuckle, aspect) => {
  const [a, b, c] = bones(hand, knuckle, aspect);
  return angle(a, b) + angle(b, c);
};
function fingerCurl(hand, k, scale3, useWorld) {
  for (let i = k; i < k + 4; i++) if (!validPoint(hand[i]) || useWorld && !Number.isFinite(hand[i].z)) return NaN;
  const [a, b, c] = bones(hand, k, scale3);
  if ([a, b, c].some((v) => length(v) <= 1e-9)) return NaN;
  return useWorld ? angle(a, b) + angle(b, c) : length(bone(hand, k, k + 3, scale3)) / (length(a) + length(b) + length(c));
}
function thumbDirection(hand, aspect) {
  const [a, b, c] = bones(hand, 1, aspect), axis = bone(hand, 1, 4, aspect);
  if (angle(a, b) + angle(b, c) > tune.shapes.thumbBendMax || ![a, b, c].every((v) => length(v) > 1e-9) || Math.abs(axis[1]) < tune.shapes.thumbUpright * length(axis)) return null;
  return axis[1] < 0 ? "up" : "down";
}
var timeTo = (distance2, speed) => Math.max(0, distance2) * 1e3 / speed;
function createCurlSignal(config) {
  const ring = new Array(config.samples), at5 = (i) => ring[i % ring.length];
  const limit = createGapLimit(config.maxGapMs);
  let count = 0, next = 0;
  const moving = { index: false, outer: false };
  const reset = () => {
    count = next = 0;
    moving.index = moving.outer = false;
  };
  function push(sample) {
    const before = count ? at5(next + ring.length - 1) : void 0, earlier = count >= 2 ? at5(next + ring.length - 2) : void 0;
    const gap3 = before ? sample.t - before.t : Infinity;
    const broken = !Number.isFinite(sample.t) || gap3 <= 0 || limit.tooLong(gap3);
    if (broken) reset();
    ring[next] = sample;
    next = (next + 1) % ring.length;
    count = Math.min(count + 1, ring.length);
    const oldest = at5(next + ring.length - count), continuous = count === ring.length;
    const motion = (key) => {
      const slope = continuous ? (sample[key] - oldest[key]) * 1e3 / (sample.t - oldest.t) : 0;
      const tail = before && !broken ? (sample[key] - before[key]) * 1e3 / gap3 : 0;
      const finished = continuous && moving[key] && Math.abs(slope) <= config.settleRate && Math.abs(tail) <= config.settleRate;
      const prior = before && earlier ? (before[key] - earlier[key]) * 1e3 / (before.t - earlier.t) : 0;
      const rate = slope * tail > 0 && tail * prior > 0 ? Math.sign(slope) * Math.min(Math.abs(slope), Math.abs(tail), Math.abs(prior)) : 0;
      if (finished) moving[key] = false;
      else if (Math.abs(rate) >= config.minRate) moving[key] = true;
      return { level: sample[key], rate, recentRate: tail, finished };
    };
    return { index: motion("index"), outer: motion("outer"), continuous };
  }
  return { push, reset };
}
var KNUCKLES = [5, 9, 13, 17];
var OTHERS = [1, 2, 3];
function createJointAngleCue(maxGapMs) {
  const gap3 = createGapLimit(maxGapMs);
  let last, prior, pose = null;
  const reset = () => {
    last = prior = void 0;
    pose = null;
  };
  function push(hand, aspect, t) {
    const bends2 = KNUCKLES.map((k) => fingerBend(hand, k, aspect));
    if (!Number.isFinite(t) || !bends2.every(Number.isFinite)) {
      reset();
      return null;
    }
    const dt = last ? t - last.t : 0;
    if (last && (gap3.tooLong(dt) || !(dt > 0))) reset();
    const slope = (a, b) => a.bends.map((x, i) => (x - b.bends[i]) * 1e3 / (a.t - b.t));
    const now = { t, bends: bends2 }, v = last ? slope(now, last) : null, pv = prior && last ? slope(last, prior) : null;
    const { point, open, fist, press, lift: raise } = tune.cue, ix = bends2[0], outer = bends2.slice(1);
    if (pose === "point" && (ix > point.keepIndexMax || !outer.every((x) => x >= point.keepOuterMin))) pose = null;
    if (pose === "open" && (ix > open.keepMax || !outer.every((x) => x <= open.keepMax))) pose = null;
    if (pose === "fist" && !bends2.every((x) => x >= fist.keepMin)) pose = null;
    if (bends2.every((x) => x >= fist.min)) pose = "fist";
    else if (ix <= open.indexMax && outer.every((x) => x <= open.outerMax)) pose = "open";
    else if (ix <= point.indexMax && outer.every((x) => x >= point.outerMin)) pose = "point";
    let commit = false, lift = false;
    if (v && pv && last) {
      const fast = (sign, min) => OTHERS.every((i) => sign * v[i] >= min && sign * pv[i] >= min / 2), was = last.bends.slice(1);
      const quietIndex = v[0] <= press.indexSpeedMax && pv[0] <= press.indexSpeedBeforeMax && ix + Math.max(0, v[0]) * press.indexLookAheadS <= press.indexMax;
      const entered = was.every((x) => x >= press.jumpCurlMin) && pv.slice(1).every((x) => x >= press.jumpSpeedMin);
      const holdsPoint = outer.every((x) => x >= press.jumpCurlMin) && v.slice(1).every((x) => x >= -press.jumpReopenSpeedMax);
      commit = pose === "point" && quietIndex && (fast(1, press.closeSpeedMin) && was.every((x) => x >= point.outerMin) || entered && holdsPoint);
      lift = ix <= raise.indexMax && outer.every((x) => x <= raise.outerMax) && fast(-1, raise.openSpeedMin);
    }
    prior = last;
    last = now;
    return { pose, commit, lift };
  }
  return { push, reset };
}

// core/hand-model/hand-readings.ts
var CURLS = ["index", "middle", "ring", "little"];
var readHands = (hands, aspect) => hands.flatMap(({ label, score, image, world, predicted = false, camera }) => {
  const bends2 = (picture, solid) => {
    const read = (points) => oneHandModel({ label, mirroredInput: false, score, image: picture, world: points });
    const first = read(solid), flat2 = read(picture.map((q) => ({ x: q.x * aspect, y: q.y, z: q.z * aspect }))), palm2 = palmNormal(solid.map((q) => [q.x, q.y, q.z]), label);
    return first?.angles && flat2?.angles ? { side: first.side, angles: first.angles, flat: flat2.angles, square: palm2 ? Math.abs(palm2[2]) : 1 } : null;
  };
  const mine = bends2(image, world), seen2 = camera ? bends2(camera.image, camera.world) : null;
  if (!mine) return [];
  const { side, angles: angles2, flat, square } = mine, wrist = image[0], middle8 = image[9];
  const size4 = Math.hypot((middle8.x - wrist.x) * aspect, middle8.y - wrist.y);
  const curls = CURLS.map((f, i) => {
    const k = 4 * i + 5, bend2 = image.slice(k, k + 4).every(validPoint) ? fingerBend(image, k, aspect) : NaN;
    return [f, Number.isFinite(bend2) ? bend2 : null];
  });
  return [{
    side,
    predicted,
    angles: angles2,
    flat,
    curl: Object.fromEntries(curls),
    square,
    share: size4,
    at: { x: (wrist.x + middle8.x) / 2 * aspect, y: (wrist.y + middle8.y) / 2, size: size4 },
    image,
    ...camera && seen2 ? { camera: { angles: seen2.angles, flat: seen2.flat, square: seen2.square } } : {}
  }];
});

// core/hand-model/openxr.ts
var OPENXR_JOINTS = [
  "PALM",
  "WRIST",
  "THUMB_METACARPAL",
  "THUMB_PROXIMAL",
  "THUMB_DISTAL",
  "THUMB_TIP",
  ...["INDEX", "MIDDLE", "RING", "LITTLE"].flatMap((f) => ["METACARPAL", "PROXIMAL", "INTERMEDIATE", "DISTAL", "TIP"].map((j) => `${f}_${j}`))
];
var SOURCE = [null, 0, 1, 2, 3, 4, null, 5, 6, 7, 8, null, 9, 10, 11, 12, null, 13, 14, 15, 16, null, 17, 18, 19, 20];
var RADIUS_RATIO = [0.3, 0.22, 0.15, 0.14, 0.12, 0.1, 0.15, 0.115, 0.1, 0.09, 0.085, 0.15, 0.115, 0.1, 0.09, 0.085, 0.14, 0.11, 0.095, 0.085, 0.08, 0.13, 0.1, 0.09, 0.08, 0.075];
var FINGERS2 = [{ mcp: 5, along: 0.22 }, { mcp: 9, along: 0.18 }, { mcp: 13, along: 0.2 }, { mcp: 17, along: 0.25 }];
var sub2 = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
var add2 = (a, b) => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z });
var mul = (a, k) => ({ x: a.x * k, y: a.y * k, z: a.z * k });
var dot2 = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
var cross2 = (a, b) => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x });
var len2 = (a) => Math.hypot(a.x, a.y, a.z);
var lerp = (a, b, t) => add2(a, mul(sub2(b, a), t));
var unit2 = (a) => {
  const l = len2(a);
  return l > 1e-9 ? mul(a, 1 / l) : null;
};
function quatFromAxes(x, y, z) {
  const tr = x.x + y.y + z.z;
  let q;
  if (tr > 0) {
    const s = Math.sqrt(tr + 1) * 2;
    q = { w: 0.25 * s, x: (y.z - z.y) / s, y: (z.x - x.z) / s, z: (x.y - y.x) / s };
  } else if (x.x > y.y && x.x > z.z) {
    const s = Math.sqrt(1 + x.x - y.y - z.z) * 2;
    q = { w: (y.z - z.y) / s, x: 0.25 * s, y: (y.x + x.y) / s, z: (z.x + x.z) / s };
  } else if (y.y > z.z) {
    const s = Math.sqrt(1 + y.y - x.x - z.z) * 2;
    q = { w: (z.x - x.z) / s, x: (y.x + x.y) / s, y: 0.25 * s, z: (z.y + y.z) / s };
  } else {
    const s = Math.sqrt(1 + z.z - x.x - y.y) * 2;
    q = { w: (x.y - y.x) / s, x: (z.x + x.z) / s, y: (z.y + y.z) / s, z: 0.25 * s };
  }
  const n2 = Math.hypot(q.x, q.y, q.z, q.w);
  return { x: q.x / n2, y: q.y / n2, z: q.z / n2, w: q.w / n2 };
}
function imageToMetric(points, o) {
  if (points.length !== 21) return null;
  const raw = points.map((p) => ({ x: (o.mirrored ? -1 : 1) * (p.x - 0.5) * o.aspect, y: -(p.y - 0.5), z: -(p.z ?? 0) * (o.depthScale ?? 1) * o.aspect }));
  const w = raw[0], m = raw[9];
  if (!w || !m) return null;
  const size4 = len2(sub2(m, w));
  if (!(size4 > 1e-6)) return null;
  const k = (o.handSizeMeters ?? 0.095) / size4;
  return raw.map((p) => mul(p, k));
}
function adaptHand(points, o) {
  const no = (reason) => ({ ok: false, reason });
  if (points.length !== 21) return no("needs 21 points");
  if (!points.every((q) => Number.isFinite(q.x) && Number.isFinite(q.y) && Number.isFinite(q.z))) return no("non-finite point");
  const p = (i) => points[i];
  const wrist = p(0), handSize = len2(sub2(p(9), wrist));
  if (!(handSize > 1e-6)) return no("hand has no size (wrist and middle knuckle coincide)");
  const sign = o.handedness === "Right" ? 1 : -1;
  const palmNormal2 = unit2(mul(cross2(sub2(p(5), wrist), sub2(p(17), wrist)), sign));
  if (!palmNormal2) return no("palm is degenerate (wrist, index and little knuckles are collinear)");
  const lateral = unit2(sub2(p(5), p(17)));
  if (!lateral) return no("knuckle line is degenerate");
  const knuckleMean = mul(add2(add2(p(5), p(9)), add2(p(13), p(17))), 0.25);
  const pos = SOURCE.map((s, j) => {
    if (s !== null) return p(s);
    const f = j ? FINGERS2[(j - 6) / 5] : void 0;
    return f ? lerp(wrist, p(f.mcp), f.along) : lerp(wrist, knuckleMean, 0.5);
  });
  const at5 = (j) => pos[j];
  const next = (a, b) => unit2(sub2(at5(b), at5(a)));
  const dir = [next(0, 12), next(1, 0), next(2, 3), next(3, 4), next(4, 5), next(4, 5)];
  for (let b = 6; b < 26; b += 5) dir.push(next(b, b + 1), next(b + 1, b + 2), next(b + 2, b + 3), next(b + 3, b + 4), next(b + 3, b + 4));
  if (dir.some((d) => d === null)) return no("zero-length bone (two landmarks coincide)");
  const way = (j) => dir[j];
  const outOfPalm = (d, finger2) => {
    let out = palmNormal2;
    if (finger2 >= 0) {
      const b = 6 + finger2 * 5, axis = cross2(way(b + 1), way(b + 3)), s = len2(axis);
      if (s > 0.08) {
        let lat = mul(axis, 1 / s);
        if (dot2(lat, lateral) < 0) lat = mul(lat, -1);
        out = mul(cross2(lat, d), sign);
      }
    }
    return unit2(sub2(out, mul(d, dot2(out, d)))) ?? palmNormal2;
  };
  const joints = pos.map((position, j) => {
    const d = way(j), z = mul(d, -1), y = mul(outOfPalm(d, j >= 6 ? Math.floor((j - 6) / 5) : -1), -1);
    const yo = unit2(sub2(y, mul(z, dot2(y, z)))) ?? y;
    return {
      name: OPENXR_JOINTS[j],
      index: j,
      position,
      orientation: quatFromAxes(cross2(yo, z), yo, z),
      radius: RADIUS_RATIO[j] * handSize,
      origin: SOURCE[j] === null ? "estimated" : "tracked"
    };
  });
  return { ok: true, hand: { handedness: o.handedness, handSize, joints } };
}

// core/hand-model/bones.ts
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

// core/hand-model/bone-motion.ts
var at = (a, i) => a[i];
var THREE = [0, 1, 2];
var digits = Object.freeze(["thumb", "index", "middle", "ring", "little"]);
var starts = [1, 5, 9, 13, 17];
var normalRange = [[0, 1.5708], [0, 1.5708], [0, 1.5708]];
var thumbRange = [[-0.785, 0.785], [-0.524, 1.047], [-0.349, 1.396]];
var rangeOf = (digit, joint) => at(digit ? normalRange : thumbRange, joint);
var diff = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var dp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var cross4 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var scale = (a, v) => [a[0] * v, a[1] * v, a[2] * v];
var size = (a) => Math.sqrt(dp(a, a));
var unit3 = (a) => size(a) > 1e-7 ? scale(a, 1 / size(a)) : null;
var reject = (v, n2) => diff(v, scale(n2, dp(v, n2)));
var clamp = (v, [lo, hi]) => Math.max(lo, Math.min(hi, v));
var wrap = (v) => Math.atan2(Math.sin(v), Math.cos(v));
var bounded = (digit, i, v) => clamp(v, rangeOf(digit, i));
var validId = (id) => typeof id === "number" && Number.isSafeInteger(id) && id >= 0 || typeof id === "string" && id.length > 0 && id.length <= 96;
function measurements(hand, aspect, mirrored) {
  const { landmarks: l, handedness: side } = hand;
  if (!["Right", "Left"].includes(side) || !Array.isArray(l) || l.length !== 21) return null;
  const p = [];
  for (const v of l) {
    if (![v?.x, v?.y, v?.z].every(Number.isFinite) || Math.max(Math.abs(v.x), Math.abs(v.y), Math.abs(v.z)) > 4) return null;
    p.push([v.x, v.y / aspect, v.z]);
  }
  const axis = diff(at(p, 9), at(p, 0)), width = diff(at(p, 5), at(p, 17));
  const span2 = size(axis), plane = unit3(cross4(axis, width));
  if (!plane || span2 < 4e-3 || size(width) < 0.12 * span2 || size(cross4(axis, width)) < 0.08 * span2 * size(width)) return null;
  const normal = scale(plane, (side === "Right" ? 1 : -1) * (mirrored ? 1 : -1));
  const obs = [];
  for (let d = 0; d < 5; d++) {
    const k = at(starts, d), bone2 = (i) => diff(at(p, k + i + 1), at(p, k + i)), bones2 = [bone2(0), bone2(1), bone2(2)];
    const lengths = [size(bones2[0]), size(bones2[1]), size(bones2[2])];
    if (lengths.some((v) => v < 8e-3 * span2 || v > 2 * span2)) return null;
    let x, y;
    if (d === 0) {
      x = unit3(diff(at(p, 1), at(p, 0)));
      if (!x) return null;
      y = unit3(reject(diff(at(p, 17), at(p, 1)), x)) ?? unit3(reject(normal, x));
    } else {
      const tangent = reject(bones2[0], normal);
      x = unit3(size(tangent) > 0.16 * lengths[0] ? tangent : reject(diff(at(p, k), at(p, 0)), normal));
      y = normal;
    }
    if (!x || !y) return null;
    const target = [0, 0, 0];
    let last = 0, clipped = 0;
    for (const j of THREE) {
      const u = dp(bones2[j], x), v = dp(bones2[j], y);
      if (Math.hypot(u, v) < 0.025 * lengths[j]) return null;
      const a = Math.atan2(v, u), raw = wrap(a - last);
      target[j] = bounded(d, j, raw);
      clipped += Number(Math.abs(raw - target[j]) > 1e-6);
      last = a;
    }
    obs.push({ x, y, root: at(p, k), lengths, target, clipped });
  }
  return obs;
}
function build(R, sample) {
  const world = new R.World({ x: 0, y: 0 });
  world.numSolverIterations = 6;
  const palm2 = world.createRigidBody(R.RigidBodyDesc.fixed());
  const chains = digits.map((_, d) => {
    let parent = palm2, x = 0, y = d * 3, angle2 = 0, prevLength = 0;
    const bodies = [], joints = [];
    for (const j of THREE) {
      const len4 = [1, 0.67, 0.47][j];
      angle2 += at(sample, d).target[j];
      const dx = Math.cos(angle2) * len4 / 2, dy = Math.sin(angle2) * len4 / 2;
      const b = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x + dx, y + dy).setRotation(angle2).setAngularDamping(1.8).setCanSleep(false));
      world.createCollider(R.ColliderDesc.cuboid(len4 / 2, 0.04).setMass(len4).setSensor(true), b);
      const hinge = world.createImpulseJoint(R.JointData.revolute(j ? { x: prevLength / 2, y: 0 } : { x, y }, { x: -len4 / 2, y: 0 }), parent, b, true);
      hinge.setLimits(...rangeOf(d, j));
      hinge.configureMotorModel(R.MotorModel.ForceBased);
      hinge.setMotorMaxForce([6e3, 3e3, 1500][j]);
      parent = b;
      prevLength = len4;
      x += 2 * dx;
      y += 2 * dy;
      bodies.push(b);
      joints.push(hinge);
    }
    return { bodies, joints };
  });
  function step(dt, obs, aspect, hand) {
    const n2 = dt ? Math.ceil(dt * 0.18 - 1e-8) : 1;
    world.timestep = dt ? dt / (1e3 * n2) : 1 / 180;
    const drive = {}, angles2 = {};
    let clamps = 0, inputClamps = 0, peakRawExcess = 0;
    for (let d = 0; d < 5; d++) {
      const motor = at(chains, d), q = at(obs, d).target;
      let prev = 0;
      inputClamps += at(obs, d).clipped;
      drive[at(digits, d)] = motor.bodies.map((body, i) => {
        const a = body.rotation(), error = at(q, i) - wrap(a - prev);
        prev = a;
        at(motor.joints, i).configureMotorPosition(at(q, i), 8e3, 350);
        return clamp(error * 4, [-1, 1]);
      });
    }
    for (let j = 0; j < n2; j++) world.step();
    const landmarks = hand.landmarks.map(({ x, y, z }) => ({ x, y, z }));
    for (let d = 0; d < 5; d++) {
      const { x, y, root, lengths } = at(obs, d), name = at(digits, d);
      let prev = 0, a = 0;
      const pos = [...root];
      angles2[name] = at(chains, d).bodies.map((b, i) => {
        const r = b.rotation();
        if (!Number.isFinite(r)) throw Error("nonfinite physics");
        const raw = wrap(r - prev), q = bounded(d, i, raw);
        prev = r;
        a += q;
        const excess = Math.abs(raw - q);
        clamps += Number(excess > 1e-6);
        peakRawExcess = Math.max(peakRawExcess, excess);
        for (const j of THREE) pos[j] += at(lengths, i) * (Math.cos(a) * x[j] + Math.sin(a) * y[j]);
        landmarks[at(starts, d) + i + 1] = { x: pos[0], y: pos[1] * aspect, z: pos[2] };
        return q;
      });
    }
    return {
      id: hand.id,
      handedness: hand.handedness,
      landmarks,
      angles: angles2,
      drive,
      inputClamps,
      clamps,
      peakRawExcess,
      substeps: n2,
      joints: world.impulseJoints.len(),
      fresh: !dt
    };
  }
  return { step, dispose: () => world.free() };
}
function createSolver(R) {
  if (R.version() !== "0.21.0") throw Error("Initialize pinned Rapier2D 0.21.0 first");
  const slots = /* @__PURE__ */ new Map();
  let last = -Infinity, closed = false;
  function drop(id) {
    slots.get(id)?.rig.dispose();
    slots.delete(id);
  }
  function reset() {
    for (const id of slots.keys()) drop(id);
    last = -Infinity;
  }
  function update({ t = NaN, aspect = 1, hands = [], mirrored = true } = {}) {
    if (closed) throw Error("disposed");
    const out = { t, hands: [], actionable: false };
    if (!Number.isFinite(t) || t < 0 || t <= last || !Number.isFinite(aspect) || aspect <= 0 || aspect > 16 || typeof mirrored !== "boolean" || !Array.isArray(hands) || hands.length > 2 || !hands.every((h) => validId(h?.id)) || new Set(hands.map((h) => h.id)).size !== hands.length) {
      for (const id of slots.keys()) drop(id);
      return out;
    }
    last = t;
    for (const id of slots.keys()) if (!hands.some((h) => h.id === id)) drop(id);
    for (const hand of hands) {
      const sample = measurements(hand, aspect, mirrored);
      if (!sample) {
        drop(hand.id);
        continue;
      }
      let s = slots.get(hand.id);
      if (s && (s.side !== hand.handedness || s.aspect !== aspect || s.mirror !== mirrored || t - s.t > 150)) {
        drop(hand.id);
        s = void 0;
      }
      if (!s) {
        s = { side: hand.handedness, aspect, mirror: mirrored, t, rig: build(R, sample) };
        slots.set(hand.id, s);
      }
      try {
        out.hands.push(s.rig.step(t - s.t, sample, aspect, hand));
        s.t = t;
      } catch (e) {
        drop(hand.id);
        throw e;
      }
    }
    return out;
  }
  return { update, reset, dispose() {
    reset();
    closed = true;
  } };
}

// core/hand-model/bone-fit.ts
var at2 = (a, i) => a[i];
function fitHandIK(hand, referenceLengths, motorAngles, stats) {
  const finite3 = (p) => Array.isArray(p) && p.length >= 3 && p.slice(0, 3).every(Number.isFinite);
  if (!Array.isArray(hand) || hand.length !== 21 || !hand.every(finite3)) return hand;
  const out = hand.map((p) => [...p]);
  const sub7 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const dot9 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const add6 = (a, b, x) => [a[0] + x * b[0], a[1] + x * b[1], a[2] + x * b[2]];
  const mul4 = (a, x) => [x * a[0], x * a[1], x * a[2]];
  const len4 = (a) => Math.sqrt(dot9(a, a));
  const unit7 = (v) => mul4(v, 1 / len4(v));
  const reject2 = (a, b) => add6(a, b, -dot9(a, b));
  const clamp5 = (n2, lo, hi) => Math.max(lo, Math.min(hi, n2));
  const angle2 = (a, b) => Math.acos(clamp5(dot9(unit7(a), unit7(b)), -1, 1));
  const mark = (key) => {
    if (stats) stats[key] = (stats[key] ?? 0) + 1;
  };
  const lateral = sub7(at2(hand, 5), at2(hand, 17));
  const names = ["thumb", "index", "middle", "ring", "little"];
  function finger2(i) {
    const k = 1 + i * 4, root = at2(hand, k), tip = at2(hand, k + 3), ray = sub7(tip, root);
    const link = (j) => sub7(at2(hand, k + j + 1), at2(hand, k + j)), links = [link(0), link(1), link(2)];
    const dist = len4(ray), ref = referenceLengths?.[i];
    if (!finite3(ref) || !ref.slice(0, 3).every((x) => x > 0)) return false;
    const [a, b, c] = ref, total = a + b + c;
    if (!(dist > total * 0.01 && dist <= total * 1.25)) return false;
    const axis = unit7(ray);
    const plausible = links.map(len4).every((v, j) => v > 0.48 * at2(ref, j) && v < 1.6 * at2(ref, j));
    const maxP = i ? Math.PI / 2 : Math.PI / 4, maxD = i ? Math.PI / 2 : Math.PI * 5 / 12;
    const p = plausible ? angle2(links[0], links[1]) : 0;
    const d = plausible ? angle2(links[1], links[2]) : 0;
    let split = plausible && p + d > 0.07 ? clamp5(d / (p + d), 0.15, 0.85) : i ? 0.4 : 0.55;
    const motor = motorAngles?.[at2(names, i)];
    let guided = false;
    if (finite3(motor)) {
      const u2 = clamp5(motor[1], 0, maxP), v = clamp5(motor[2], 0, maxD);
      if (u2 + v > 0.07) {
        const weight = plausible ? 0.18 : 0.45;
        split += weight * (clamp5(v / (u2 + v), 0.15, 0.85) - split);
        guided = true;
      }
    }
    function chord(q2, r2) {
      return Math.sqrt(Math.max(0, a * a + b * b + c * c + 2 * (a * b * Math.cos(q2) + b * c * Math.cos(r2) + a * c * Math.cos(q2 + r2))));
    }
    const shortest = chord(maxP, maxD);
    if (dist < shortest * 0.86) return false;
    const across = reject2(lateral, axis);
    const lat = i && len4(across) > 0.25 * len4(lateral) ? unit7(across) : null;
    const hinge = (v) => lat ? add6(v, lat, -0.85 * dot9(v, lat)) : v;
    const arc = links.reduce((sum, v) => sum + len4(hinge(v)), 0);
    const u = clamp5((arc / dist - 1 - 0.02) / 0.1, 0, 1);
    const blend = u * u * (3 - 2 * u);
    const desired = 1 - (1 - blend) * Math.max(0, 1 - arc / total);
    if (desired < 0.86 && arc / dist < 1.02) return false;
    const scale3 = clamp5(desired, Math.max(0.86, dist / total), Math.min(1.25, dist / shortest));
    const goal = dist / scale3;
    if (goal >= total * (1 - 1e-8)) {
      out[k + 1] = add6(root, ray, a / total);
      out[k + 2] = add6(root, ray, (a + b) / total);
      return true;
    }
    const h1 = reject2(sub7(at2(hand, k + 1), root), axis), h2 = reject2(sub7(at2(hand, k + 2), root), axis);
    const residual = hinge(add6(h1, h2, 1));
    if (len4(residual) < 1e-6 * total) return false;
    const pole = unit7(residual);
    let lo = 0, hi = maxP + maxD, q = 0, r = 0;
    for (let step = 0; step < 19; step++) {
      const t = (lo + hi) / 2;
      r = clamp5(t * split, Math.max(0, t - maxP), Math.min(t, maxD));
      q = t - r;
      if (chord(q, r) > goal) lo = t;
      else hi = t;
    }
    const phi = Math.atan2(b * Math.sin(q) + c * Math.sin(q + r), a + b * Math.cos(q) + c * Math.cos(q + r));
    const point = (l, x, origin) => add6(add6(origin, axis, l * Math.cos(x)), pole, l * Math.sin(x));
    out[k + 1] = point(scale3 * a, phi, root);
    out[k + 2] = point(scale3 * b, phi - q, at2(out, k + 1));
    return guided ? "guided" : true;
  }
  const span2 = len4(sub7(at2(hand, 9), at2(hand, 0)));
  for (let i = 0; i < 5; i++) {
    const k = 1 + 4 * i, ray = sub7(at2(hand, k + 3), at2(hand, k));
    const candidate = finger2(i), ref = referenceLengths?.[i];
    if (!candidate || !ref || !(span2 > 0)) {
      mark("skipped");
      continue;
    }
    const axis = unit7(ray), across = reject2(lateral, axis);
    const hinge = i && len4(across) > 0.55 * len4(lateral) ? unit7(across) : null;
    let corrected = 0;
    for (let j = 1; j <= 2; j++) {
      const point = at2(hand, k + j), delta2 = sub7(at2(out, k + j), point), dist = len4(delta2);
      out[k + j] = [...point];
      if (dist < 1e-8 * span2) continue;
      const a = sub7(point, at2(hand, k + j - 1)), b = sub7(at2(hand, k + j + 1), point);
      const link = Math.min(at2(ref, j - 1), at2(ref, j));
      const turn2 = len4(a) > 0 && len4(b) > 0 ? angle2(a, b) : 0;
      const kink = Math.max(0, turn2 - (Math.PI / 2 + 0.12)) * link;
      let lateralError = 0;
      if (hinge) {
        const off = dot9(sub7(point, at2(hand, k)), hinge);
        const adjacent = dot9(sub7(at2(hand, k + 3 - j), at2(hand, k)), hinge);
        if (off * dot9(delta2, hinge) < 0) {
          lateralError = Math.max(0, Math.abs(off) - Math.abs(adjacent) - 0.14 * link);
        }
      }
      const evidence = Math.max(lateralError, kink);
      if (!evidence) continue;
      const lateralSpike = hinge ? Math.max(0, -dot9(a, hinge) * dot9(b, hinge)) : 0;
      const excessLength = Math.max(0, len4(a) + len4(b) - 1.15 * (at2(ref, j - 1) + at2(ref, j)));
      const severe = Math.max(Math.min(lateralError, Math.sqrt(lateralSpike)), Math.min(kink, excessLength));
      const u = clamp5((severe / link - 0.26) / 0.42, 0, 1);
      const trust = u * u * (3 - 2 * u);
      const mild = Math.min(0.04 * span2, 0.78 * evidence, 0.65 * dist);
      const move = mild + trust * (Math.min(0.68 * span2, dist) - mild);
      out[k + j] = add6(point, delta2, move / dist);
      corrected++;
    }
    if (corrected && candidate === "guided") mark("motor");
    mark(corrected ? "fit" : "skipped");
  }
  return out;
}

// core/hand-model/drawn.ts
function observations(cursors, w) {
  const rows = /* @__PURE__ */ new Map();
  for (const c of cursors) {
    const id = c.pointerId, side = c.meshSide ?? c.handedness, points = c.landmarks;
    if (!Number.isSafeInteger(id) || id < 0 || c.absent || c.ignored || c.inCrop === false || side !== "Right" && side !== "Left" || !Array.isArray(points) || points.length !== 21) continue;
    if (rows.has(id)) {
      rows.set(id, null);
      continue;
    }
    const stretch = c.stretchY ?? 1, seen2 = points;
    if (!Number.isFinite(stretch) || stretch <= 0 || !seen2.every((p) => [p?.x, p?.y, p?.z].every(Number.isFinite))) continue;
    rows.set(id, { id, stretch, handedness: side, sourceSide: c.handedness, inactive: c.armed === false || c.dwellOff === true, landmarks: seen2.map((p) => ({ x: p.x, y: p.y, z: -p.z / w })) });
  }
  return [...rows.values()].filter((r) => r !== null).sort((a, b) => a.id - b.id).slice(0, 2);
}
function createDrawnHand(R, rest, counts = () => void 0, fit = fitHandIK) {
  const solver = createSolver(R), base = palmSize(rest);
  const length2 = (a, b) => {
    const p = rest[a], q = rest[b];
    return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  };
  const refs = [1, 5, 9, 13, 17].map((k) => [length2(k, k + 1) / base, length2(k + 1, k + 2) / base, length2(k + 2, k + 3) / base]);
  let previous = -Infinity, lastSolved = [], lastKey = "";
  function update({ t, cursors, size: { width: w, height: h } }) {
    const output = [], stats = { fit: 0, skipped: 0, motor: 0 }, rows = observations(cursors, w), first = rows[0];
    const key = rows.map((r) => r.id + ":" + r.handedness).join(",");
    if (!first || !Number.isFinite(t) || t < 0 || t < previous || t === previous && key !== lastKey) {
      solver.reset();
      lastSolved = [];
      previous = -Infinity;
    }
    if (first && Number.isFinite(t) && t >= 0) {
      if (t !== previous) {
        lastSolved = solver.update({ t, hands: rows, aspect: w * first.stretch / h, mirrored: false }).hands;
        previous = t;
        lastKey = key;
      }
      for (const row of rows) {
        const solved = lastSolved.find((s) => s.id === row.id), wrist = row.landmarks[0];
        if (!solved || !wrist) continue;
        const { landmarks, stretch } = row, sign = row.handedness === "Right" ? 1 : -1;
        const observed = landmarks.map((p) => [sign * (p.x - wrist.x) * w, (wrist.y - p.y) * h / stretch, (wrist.z - p.z) * w]);
        const scale3 = Math.hypot(...observed[9]) / 82;
        if (!(scale3 > 0)) continue;
        for (const p of observed) {
          p[0] /= scale3;
          p[1] /= scale3;
          p[2] /= scale3;
        }
        const span2 = palmSize(observed);
        const hand = fit(observed, refs.map((r) => [span2 * r[0], span2 * r[1], span2 * r[2]]), solved.angles, stats);
        output.push({ ...row, solved, hand, scale: scale3, sign });
      }
    }
    counts(stats.fit + "/" + stats.skipped + "/" + stats.motor);
    return output;
  }
  return { update, dispose() {
    solver.dispose();
    lastSolved = [];
  } };
}
function createDrawnPoints(R, rest, counts) {
  const drawn = createDrawnHand(R, rest, counts);
  return {
    dispose: drawn.dispose,
    update(frame3) {
      const { width: w, height: h } = frame3.size, hands = /* @__PURE__ */ new Map();
      for (const { id, hand, sign, stretch, scale: scale3, landmarks } of drawn.update(frame3)) {
        const wrist = landmarks[0];
        hands.set(id, hand.map(([x, y, z]) => [wrist.x * w + sign * x * scale3, (1 - wrist.y) * h + y * scale3 * stretch, z * scale3 - wrist.z * w]));
      }
      return hands;
    }
  };
}

// core/hand-model/motion.ts
var FALLBACK_DT_S = 1 / 60;
var alphaFor = (cutoffHz, dtS) => 1 / (1 + 1 / (2 * Math.PI * Math.max(cutoffHz, 1e-6)) / dtS);
function oneEuro({ minCutoff = 1, beta = 0, dCutoff = 1 } = {}) {
  let s = null;
  return {
    filter(value, tMs) {
      const v = Number(value);
      if (!Number.isFinite(v)) return s ? s.x : v;
      const t = Number.isFinite(tMs) ? tMs : s ? s.t + FALLBACK_DT_S * 1e3 : 0;
      if (!s) {
        s = { x: v, dx: 0, raw: v, t };
        return v;
      }
      let dt = (t - s.t) / 1e3;
      if (!(dt > 0)) dt = FALLBACK_DT_S;
      const aD = alphaFor(dCutoff, dt), dx = aD * ((v - s.raw) / dt) + (1 - aD) * s.dx;
      const a = alphaFor(minCutoff + beta * Math.abs(dx), dt), x = a * v + (1 - a) * s.x;
      s = { x, dx, raw: v, t };
      return x;
    },
    reset() {
      s = null;
    }
  };
}
function oneEuro2D(options = {}) {
  const fx = oneEuro(options), fy = oneEuro(options);
  return { filter: (p, tMs) => ({ x: fx.filter(p.x, tMs), y: fy.filter(p.y, tMs) }), reset() {
    fx.reset();
    fy.reset();
  } };
}
var WAY_CUTOFF = 1;
var TURN_MS = 60;
var NEWEST = 0.15;
var ONE_WAY = [0.25, 0.5];
var CARRIES_ON = [-0.2, 0.1];
var ramp = (v, [from, to]) => Math.min(1, Math.max(0, (v - from) / (to - from)));
function oneEuroAlong({ minCutoff = 1, beta = 0, dCutoff = 1, shakePart = 0 } = {}) {
  let s = null;
  return {
    filter(raw, t) {
      if (!s) {
        s = { x: raw, dx: { x: 0, y: 0 }, way: { x: 0, y: 0 }, raw, t, along: 0, across: 0, net: { x: 0, y: 0 }, gone: 0, on: 0, most: 0, step: { x: 0, y: 0 } };
        return raw;
      }
      const before = s, dt = t > before.t ? (t - before.t) / 1e3 : FALLBACK_DT_S, aD = alphaFor(dCutoff, dt), aW = alphaFor(WAY_CUTOFF, dt);
      const dx = { x: aD * (raw.x - before.raw.x) / dt + (1 - aD) * before.dx.x, y: aD * (raw.y - before.raw.y) / dt + (1 - aD) * before.dx.y };
      const way = { x: aW * dx.x + (1 - aW) * before.way.x, y: aW * dx.y + (1 - aW) * before.way.y }, n2 = Math.hypot(way.x, way.y), u = n2 > 0 ? { x: way.x / n2, y: way.y / n2 } : { x: 1, y: 0 };
      const kept2 = Math.exp(-dt * 1e3 / TURN_MS), along = Math.max(Math.abs(dx.x * u.x + dx.y * u.y), kept2 * before.along), across = Math.max(Math.abs(dx.y * u.x - dx.x * u.y), kept2 * before.across);
      const step = { x: raw.x - before.x.x, y: raw.y - before.x.y };
      const moved2 = { x: raw.x - before.raw.x, y: raw.y - before.raw.y }, far2 = Math.hypot(moved2.x, moved2.y), recent = (now, was) => NEWEST * now + (1 - NEWEST) * was;
      const net = { x: recent(moved2.x, before.net.x), y: recent(moved2.y, before.net.y) }, gone = recent(far2, before.gone);
      const onward = recent(moved2.x * before.step.x + moved2.y * before.step.y, before.on), most = recent(far2 * Math.hypot(before.step.x, before.step.y), before.most);
      const oneWay = gone > 0 ? ramp(Math.hypot(net.x, net.y) / gone, ONE_WAY) : 0;
      const carriesOn = most > 0 ? ramp(onward / most, CARRIES_ON) : 0;
      const moves = shakePart > 0 ? Math.max(oneWay, carriesOn, ramp(Math.hypot(step.x, step.y), [shakePart, 2 * shakePart])) : 1;
      const on = alphaFor(minCutoff + beta * along * moves, dt) * (step.x * u.x + step.y * u.y), aside = alphaFor(minCutoff + beta * across * moves, dt) * (step.y * u.x - step.x * u.y);
      const x = { x: before.x.x + on * u.x - aside * u.y, y: before.x.y + on * u.y + aside * u.x };
      s = { x, dx, way, raw, t, along, across, net, gone, on: onward, most, step: moved2 };
      return x;
    },
    reset() {
      s = null;
    }
  };
}
function oneEuroTogether({ minCutoff = 1, beta = 0, dCutoff = 1 } = {}) {
  let s = null;
  return {
    filter(values, t) {
      const before = s;
      if (!before || before.raw.length !== values.length) {
        s = { x: values, dx: values.map(() => 0), raw: values, t };
        return values;
      }
      const dt = t > before.t ? (t - before.t) / 1e3 : FALLBACK_DT_S, aD = alphaFor(dCutoff, dt);
      const dx = values.map((v, i) => aD * ((v - before.raw[i]) / dt) + (1 - aD) * before.dx[i]);
      const a = alphaFor(minCutoff + beta * Math.max(...dx.map(Math.abs)), dt), x = values.map((v, i) => a * v + (1 - a) * before.x[i]);
      s = { x, dx, raw: values, t };
      return x;
    },
    reset() {
      s = null;
    }
  };
}
var signal = (frame3, point = frame3.point, state = point ? "valid" : "lost", v = { x: 0, y: 0 }) => ({ t: frame3.t, x: point?.x ?? 0, y: point?.y ?? 0, vx: v.x, vy: v.y, state });
function desp({ alpha = tune.ahead.desp.alpha, predict_ms = 0, brake = true, max_lead = tune.ahead.desp.maxLead } = {}) {
  let s = null, lag1 = 0, lag2 = 0, short = { x: 0, y: 0 };
  return {
    update(frame3) {
      const p = frame3.point;
      if (!p) return signal(frame3);
      if (!s) {
        const first = { x: p.x, y: p.y };
        s = { s1: first, s2: first, p: first, t: frame3.t };
        return signal(frame3);
      }
      const dt = Math.max(frame3.t - s.t, 1), keep = Math.pow(1 - alpha, dt / (1e3 / 60)), a = 1 - keep, ba = 1 - Math.pow(0.3, dt / (1e3 / 60));
      short = { x: short.x + ba * ((p.x - s.p.x) / (dt / 1e3) - short.x), y: short.y + ba * ((p.y - s.p.y) / (dt / 1e3) - short.y) };
      const s1 = { x: a * p.x + keep * s.s1.x, y: a * p.y + keep * s.s1.y }, s2 = { x: a * s1.x + keep * s.s2.x, y: a * s1.y + keep * s.s2.y };
      lag1 = keep * (dt / 1e3 + lag1);
      lag2 = a * lag1 + keep * (dt / 1e3 + lag2);
      const span2 = lag2 - lag1, v = span2 > 1e-9 ? { x: (s1.x - s2.x) / span2, y: (s1.y - s2.y) / span2 } : { x: 0, y: 0 };
      const pos = { x: s1.x + v.x * lag1, y: s1.y + v.y * lag1 };
      let pv = v;
      if (brake) {
        const speed = Math.hypot(v.x, v.y), along = speed > 1e-9 ? (short.x * v.x + short.y * v.y) / speed : 0;
        const k = along <= 0 ? 0 : Math.min(1, along / speed);
        pv = { x: v.x * k, y: v.y * k };
      }
      let lead = { x: pv.x * predict_ms / 1e3, y: pv.y * predict_ms / 1e3 };
      const n2 = Math.hypot(lead.x, lead.y);
      if (n2 > max_lead) lead = { x: lead.x * max_lead / n2, y: lead.y * max_lead / n2 };
      s = { s1, s2, p: { x: p.x, y: p.y }, t: frame3.t };
      return signal(frame3, { x: pos.x + lead.x, y: pos.y + lead.y }, "valid", v);
    },
    reset() {
      s = null;
      lag1 = lag2 = 0;
      short = { x: 0, y: 0 };
    }
  };
}
function pointSmoother({ leadMs = tune.drawn.leadMs } = {}) {
  return (n2) => {
    const one = () => oneEuro({ minCutoff: tune.drawn.minCutoff, beta: tune.drawn.beta });
    const make = () => Array.from({ length: n2 }, () => ({ x: one(), y: one(), z: one(), lead: desp({ alpha: tune.drawn.alpha, predict_ms: leadMs, max_lead: tune.drawn.maxLead, brake: true }) }));
    let filters = make();
    return {
      update(points, t) {
        return points.map((p, i) => {
          const f = filters[i], x = f.x.filter(p.x, t), y = f.y.filter(p.y, t), z = f.z.filter(p.z || 0, t);
          const q = f.lead.update({ t, point: { x, y } });
          return { ...p, x: q.x, y: q.y, z };
        });
      },
      reset() {
        filters = make();
      }
    };
  };
}
var depth = (p) => Number.isFinite(p.z) ? p.z : 0;
var seen = (p) => !!p && Number.isFinite(p.x) && Number.isFinite(p.y);
var capped = (p, q, maxLead) => {
  const dx = q.x - p.x, dy = q.y - p.y, n2 = Math.hypot(dx, dy);
  return n2 > maxLead ? { x: p.x + dx * maxLead / n2, y: p.y + dy * maxLead / n2, z: q.z } : q;
};
function leadEveryPoint(makePoint) {
  return (options = {}) => {
    const horizonMs = options.horizonMs ?? 0;
    let slots = [], key = null, lastId = null, lastOut = null;
    return {
      update(frame3) {
        const hands = frame3?.hands;
        if (!Array.isArray(hands) || !hands.length) {
          if (hands) {
            slots = [];
            key = null;
          }
          return frame3;
        }
        const list = hands, id = frame3.signalId ?? frame3.signalT ?? frame3.t;
        if (id === lastId && lastOut) return { ...frame3, hands: lastOut };
        const k = `${list.length}:${(frame3.handedness || []).join()}`;
        if (k !== key) {
          slots = [];
          key = k;
        }
        const t = frame3.signalT ?? frame3.t;
        const out = list.map((hand, h) => {
          const slot = slots[h] ??= hand.map(() => makePoint(options));
          return hand.map((p, i) => seen(p) ? { ...p, ...slot[i](p, t, horizonMs) } : p);
        });
        lastId = id;
        lastOut = out;
        return { ...frame3, hands: out };
      },
      reset() {
        slots = [];
        key = null;
        lastId = null;
        lastOut = null;
      }
    };
  };
}
var despLead = (o) => {
  const d = desp({ alpha: o.alpha ?? tune.ahead.desp.alpha, predict_ms: o.horizonMs ?? 0, brake: o.brake !== false, max_lead: o.maxLead ?? tune.ahead.desp.maxLead });
  let last = null, vz = 0;
  return (p, t) => {
    const s = d.update({ t, point: { x: p.x, y: p.y } }), z = depth(p);
    if (last && t > last.t) vz += 0.5 * ((z - last.z) / (t - last.t) - vz);
    last = { z, t };
    return { x: s.x, y: s.y, z: z + vz * (o.horizonMs ?? 0) };
  };
};
var massLead = (o) => {
  const memoryMs = o.memoryMs ?? tune.ahead.mass.memoryMs, maxLead = o.maxLead ?? tune.ahead.mass.maxLead;
  let s = null, last = 0;
  return (p, t, H) => {
    const m = { x: p.x, y: p.y, z: depth(p) };
    if (!s) {
      s = { x: { p: m.x, v: 0, a: 0 }, y: { p: m.y, v: 0, a: 0 }, z: { p: m.z, v: 0, a: 0 } };
      last = t;
      return m;
    }
    const dt = Math.max(1, t - last);
    last = t;
    const th = Math.exp(-dt / memoryMs), ka = 1 - th ** 3, kb = 1.5 * (1 - th * th) * (1 - th) / dt, kg = 2 * 0.5 * (1 - th) ** 3 / (dt * dt);
    for (const c of ["x", "y", "z"]) {
      const st = s[c], pp = st.p + st.v * dt + 0.5 * st.a * dt * dt, pv = st.v + st.a * dt, r = m[c] - pp;
      st.p = pp + ka * r;
      st.v = pv + kb * r;
      st.a += kg * r;
    }
    const { x, y, z } = s, sp = Math.hypot(x.v, y.v), along = sp > 1e-12 ? (x.a * x.v + y.a * y.v) / sp : 0;
    const brake = along < 0 ? -along : 0, tau = brake > 0 ? Math.min(H, sp / brake) : H;
    const go = (c) => c.p + c.v * tau - (brake > 0 && sp > 0 ? 0.5 * brake * tau * tau * c.v / sp : 0);
    return capped({ x: x.p, y: y.p }, { x: go(x), y: go(y), z: z.p + z.v * tau }, maxLead);
  };
};
var steadySpeed = (q, r) => {
  let x = null, v = 0, a = 1, b = 0, d = 1;
  return (m, dt) => {
    if (x === null) {
      x = m;
      a = r;
      b = 0;
      d = 1e-4;
      return [x, v];
    }
    x += v * dt;
    const q11 = q * dt ** 3 / 3, q12 = q * dt ** 2 / 2, q22 = q * dt;
    const p00 = a + 2 * dt * b + dt * dt * d + q11, p01 = b + dt * d + q12, p10 = b + dt * d + q12, p11 = d + q22;
    const S = p00 + r, k0 = p00 / S, k1 = p10 / S, y = m - x;
    x += k0 * y;
    v += k1 * y;
    a = (1 - k0) * p00;
    b = (1 - k0) * p01;
    d = p11 - k1 * p01;
    return [x, v];
  };
};
var kalmanLead = (o) => {
  const q = o.accelNoise ?? tune.ahead.kalman.accelNoise, r = o.measureNoise ?? tune.ahead.kalman.measureNoise, maxLead = o.maxLead ?? tune.ahead.kalman.maxLead;
  const fx = steadySpeed(q, r), fy = steadySpeed(q, r), fz = steadySpeed(q, r);
  let last = null;
  return (p, t, H) => {
    const dt = last === null ? 33 : Math.max(1, t - last);
    last = t;
    const [x, vx] = fx(p.x, dt), [y, vy] = fy(p.y, dt), [z, vz] = fz(depth(p), dt);
    return capped({ x, y }, { x: x + vx * H, y: y + vy * H, z: z + vz * H }, maxLead);
  };
};

// core/hand-model/rapier-lead.ts
var UNITS = 1e3;
var GHOST = 1;
var WALL = 2;
var TEST = { speed: 10, off: 0.02, slack: 1e-4 };
var FASTEST = 400;
var groups = (member, filter) => (member & 65535) << 16 | filter & 65535;
function rapierLead(RAPIER, createDesp, options = {}) {
  if (!RAPIER || typeof RAPIER.World !== "function") throw new Error("[DEGRADED] rapier-desp: Rapier is not loaded. Await RAPIER.init() first. No fallback predictor is used.");
  try {
    new RAPIER.World({ x: 0, y: 0 }).free();
  } catch (e) {
    throw new Error(`[DEGRADED] rapier-desp: Rapier WASM is not initialised (${String(e?.message ?? e)}). Await RAPIER.init() first. No fallback predictor is used.`);
  }
  const units = options.unitsPerPicture ?? UNITS;
  const H0 = Math.max(0, options.horizonMs ?? 0), ts = options.fromTimestamps ?? null, tsScale = ts?.scale ?? 1, tsOff = ts?.offsetMs ?? 0, tsMax = ts?.maxMs ?? 300;
  let H = H0, usedTs = 0, usedFixed = 0;
  const alpha = options.alpha ?? tune.ahead.rapier.alpha, maxLead = options.maxLead ?? tune.ahead.rapier.maxLead, damping = options.dampingPerS ?? tune.ahead.rapier.dampingPerS, brakeGain = options.brakeGain ?? tune.ahead.rapier.brakeGain;
  const accelMs = options.accelMs ?? tune.ahead.rapier.accelMs, gate = options.speedGate ?? tune.ahead.rapier.speedGate, stepMs = Math.max(2, options.stepMs ?? tune.ahead.rapier.stepMs), obstacles = options.obstacles ?? [];
  const B = options.bounds ?? { x0: 0, y0: 0, x1: 1, y1: 1 }, rad = 2 / UNITS;
  let world = null, tester = null, slots = [], key = null, lastId = null, lastOut = null;
  const build2 = () => {
    world?.free();
    const made = world = new RAPIER.World({ x: 0, y: 0 });
    slots = [];
    tester = made.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setLinearDamping(0).setGravityScale(0).setCanSleep(false));
    made.createCollider(RAPIER.ColliderDesc.ball(1e-3).setSensor(true).setMass(1).setCollisionGroups(0), tester);
    const wall = (cx2, cy2, hx, hy) => {
      const b = made.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(cx2 * units, cy2 * units));
      made.createCollider(RAPIER.ColliderDesc.cuboid(hx * units, hy * units).setCollisionGroups(groups(WALL, GHOST)).setRestitution(0).setFriction(0), b);
    };
    const T = 0.5, w = B.x1 - B.x0, h = B.y1 - B.y0, cx = (B.x0 + B.x1) / 2, cy = (B.y0 + B.y1) / 2;
    wall(B.x0 - T, cy, T, h / 2 + 2 * T);
    wall(B.x1 + T, cy, T, h / 2 + 2 * T);
    wall(cx, B.y0 - T, w / 2 + 2 * T, T);
    wall(cx, B.y1 + T, w / 2 + 2 * T, T);
    for (const o of obstacles) wall(o.x + o.w / 2, o.y + o.h / 2, o.w / 2, o.h / 2);
    return made;
  };
  const slotIn = (home) => {
    const body = home.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setLinearDamping(damping).setCcdEnabled(true).setGravityScale(0));
    home.createCollider(RAPIER.ColliderDesc.ball(rad * units).setDensity(1).setCollisionGroups(groups(GHOST, WALL)).setRestitution(0).setFriction(0), body);
    return { body, desp: createDesp({ alpha, predict_ms: 0, brake: false, max_lead: maxLead }), vx: 0, vy: 0, ax: 0, ay: 0, vz: 0, lastT: null, lastZ: 0 };
  };
  function aim(s, p, t, active) {
    const z = Number.isFinite(p.z) ? p.z : 0, d = s.desp.update({ t, point: { x: p.x, y: p.y } });
    if (s.lastT !== null) {
      const dt = Math.max(1, t - s.lastT), k = 1 - Math.exp(-dt / accelMs);
      s.ax += k * ((d.vx - s.vx) / (dt / 1e3) - s.ax);
      s.ay += k * ((d.vy - s.vy) / (dt / 1e3) - s.ay);
      s.vz += 0.5 * ((z - s.lastZ) / dt - s.vz);
    }
    s.vx = d.vx;
    s.vy = d.vy;
    s.lastT = t;
    s.lastZ = z;
    const q = { x: d.x, y: d.y, z };
    if (H <= 0) return q;
    const speed = Math.hypot(d.vx, d.vy);
    if (!(speed > gate * 0.5)) return q;
    const gain = Math.min(1, Math.max(0, (speed - gate * 0.5) / (gate * 0.5)));
    const ux = d.vx / speed, uy = d.vy / speed, along = s.ax * ux + s.ay * uy, brake = along < 0 ? -along * brakeGain : 0;
    const sx = Math.min(B.x1 - rad, Math.max(B.x0 + rad, d.x)), sy = Math.min(B.y1 - rad, Math.max(B.y0 + rad, d.y));
    s.body.setTranslation({ x: sx * units, y: sy * units }, true);
    s.body.setLinvel({ x: d.vx * units, y: d.vy * units }, true);
    s.body.resetForces(true);
    active.push({ slot: s, q, gain, ux, uy, brake, speed, sx, sy });
    return q;
  }
  function right(body, { ux, uy, brake, speed, sx, sy }, n2, dtS) {
    const p = body.translation(), dx = p.x - sx * units, dy = p.y - sy * units;
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) return false;
    const asked2 = speed * units, pull = brake * units * dtS, held2 = (v) => Math.min(FASTEST, Math.max(-FASTEST, v / (1 + dtS * damping)));
    let fast = asked2, slow = Math.min(FASTEST, asked2), least2 = 0, most = 0;
    for (let k = 0; k < n2; k++) {
      most += Math.min(FASTEST, fast) * dtS;
      fast = held2(Math.max(0, fast - pull));
      slow = held2(slow - Math.min(pull, k ? slow : asked2));
      least2 += slow * dtS;
      slow = Math.max(0, slow);
    }
    const off = TEST.off * most + TEST.slack * units, near = 2 * rad, x = sx + ux * most / units, y = sy + uy * most / units;
    if (obstacles.length || x < B.x0 + near || x > B.x1 - near || y < B.y0 + near || y > B.y1 - near) return true;
    const went = dx * ux + dy * uy;
    return went > least2 - off && went < most + off && Math.abs(dx * uy - dy * ux) < off;
  }
  function run(home, active) {
    const vmax = active.reduce((m, a) => Math.max(m, a.speed * units), 0);
    const n2 = Math.min(160, Math.max(1, Math.round(H / stepMs), Math.ceil(H / 1e3 * vmax / 2.5))), dtS = H / n2 / 1e3;
    home.timestep = dtS;
    tester?.setTranslation({ x: 0, y: 0 }, true);
    tester?.setLinvel({ x: TEST.speed, y: 0 }, true);
    for (let k = 0; k < n2; k++) {
      for (const { slot: { body }, ux, uy, brake } of active) {
        const v = body.linvel(), along = v.x * ux + v.y * uy;
        body.resetForces(true);
        if (brake > 0 && along > 0) {
          const F = Math.min(brake * units, along / dtS) * body.mass();
          body.addForce({ x: -ux * F, y: -uy * F }, true);
        }
      }
      home.step();
      for (const { slot: { body }, ux, uy } of active) {
        const v = body.linvel();
        if (v.x * ux + v.y * uy < 0) body.setLinvel({ x: 0, y: 0 }, true);
      }
    }
    const went = tester?.translation(), due = TEST.speed * H / 1e3;
    if (!went || !(Math.hypot(went.x - due, went.y) <= TEST.off * due)) throw new Error(`[DEGRADED] rapier-desp: Rapier did not move its test body as it was told (${went?.x}, ${went?.y} instead of ${due}, 0). No fallback predictor is used.`);
    for (const a of active) {
      const { slot, q, gain, sx, sy } = a, p = slot.body.translation();
      if (!right(slot.body, a, n2, dtS)) throw new Error(`[DEGRADED] rapier-desp: Rapier put a finger where it can't be (${p.x}, ${p.y}). No fallback predictor is used.`);
      let lx = (p.x / units - sx) * gain, ly = (p.y / units - sy) * gain;
      const ln = Math.hypot(lx, ly);
      if (ln > maxLead) {
        lx *= maxLead / ln;
        ly *= maxLead / ln;
      }
      if (options.reportLead === true) q.visualForecastDelta = { x: lx, y: ly };
      q.x += lx;
      q.y += ly;
      q.z += slot.vz * H * gain;
    }
  }
  function update(frame3) {
    const hands = frame3?.hands;
    if (!Array.isArray(hands) || !hands.length) {
      if (hands) {
        key = null;
        slots = [];
      }
      return frame3;
    }
    const list = hands, id = frame3.signalId ?? frame3.signalT ?? frame3.t;
    if (id === lastId && lastOut) return { ...frame3, hands: lastOut };
    const k = `${list.length}:${list.map((h) => h.length).join(",")}`, home = k !== key || !world ? build2() : world;
    key = k;
    const rows = list.map((hand, h) => slots[h] ??= hand.map(() => slotIn(home))), t = frame3.signalT ?? frame3.t;
    if (ts) {
      const lat = Number.isFinite(frame3.latencyMs) ? frame3.latencyMs : Number.isFinite(frame3.displayT) ? frame3.displayT - t : NaN;
      if (Number.isFinite(lat)) {
        H = Math.min(tsMax, Math.max(0, tsScale * lat + tsOff));
        usedTs++;
      } else {
        H = H0;
        usedFixed++;
      }
    }
    const active = [], out = list.map((hand, h) => hand.map((p, i) => seen(p) ? aim(rows[h][i], p, t, active) : p));
    if (H > 0) run(home, active);
    lastId = id;
    lastOut = out;
    return { ...frame3, hands: out };
  }
  let between4;
  function bracket(a, b) {
    const elapsed = b.t - a.t;
    if (!(elapsed > stepMs && elapsed <= 100)) return [];
    const n2 = Math.ceil(elapsed / stepMs), dx = b.x - a.x, dy = b.y - a.y, den = dx * dx + dy * dy;
    if (!Number.isFinite(den) || den === 0) return [];
    if (!between4) {
      const w = new RAPIER.World({ x: 0, y: 0 }), body = w.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setLinearDamping(0).setCanSleep(false));
      w.createCollider(RAPIER.ColliderDesc.ball(1e-3).setSensor(true).setMass(1), body);
      between4 = { world: w, body };
    }
    between4.body.setTranslation({ x: 0, y: 0 }, true);
    between4.body.setLinvel({ x: dx * 1e3 / elapsed, y: dy * 1e3 / elapsed }, true);
    between4.world.timestep = elapsed / (1e3 * n2);
    const result = [];
    let previous = 0;
    for (let k = 1; k < n2; k++) {
      between4.world.step();
      const q = between4.body.translation(), u = (q.x * dx + q.y * dy) / den;
      if (!(u > previous && u < 1)) return [];
      result.push({ ...b, x: a.x + u * dx, y: a.y + u * dy, interpolated: true, sourceSubstepT: a.t + elapsed * k / n2 });
      previous = u;
    }
    return result;
  }
  return {
    update,
    bracket,
    stats: () => ({ horizonMs: H, framesFromTimestamps: usedTs, framesFallback: usedFixed }),
    reset() {
      between4?.world.free();
      between4 = void 0;
      world?.free();
      world = tester = null;
      slots = [];
      key = null;
      lastId = null;
      lastOut = null;
    }
  };
}

// core/hand-model/cursor.ts
var SETTLE_MS = 50;
var FOLLOWED = 0.8;
var SPEEDING = 1.1;
var SURELY = 0.2;
var FORECAST_STEP_MS = 25;
var valid = (p) => Number.isFinite(p?.x) && Number.isFinite(p?.y);
var clip = (v) => Math.max(0, Math.min(1, v));
var clamp2 = (v) => Math.min(1, Math.max(0, v));
var dot4 = (a, b) => a.x * b.x + a.y * b.y;
var mag = (v) => Math.hypot(v.x, v.y);
var sub4 = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });
var add4 = (a, b) => ({ x: a.x + b.x, y: a.y + b.y });
var scale2 = (a, s) => ({ x: a.x * s, y: a.y * s });
var over = (p, q, dt) => ({ x: (p.x - q.x) / dt, y: (p.y - q.y) / dt });
var middle = (a) => a.sort((x, y) => x - y)[2];
var bulkOf = (now, was, move) => {
  const shifts = now.map((q, i) => move(q, was[i]));
  return { x: middle(shifts.map((d) => d.x)), y: middle(shifts.map((d) => d.y)) };
};
var isId = (id) => Number.isSafeInteger(id) || typeof id === "string" && !!id;
function visualLead(makeFilter, makePredictor, gapMs, { capPx }) {
  let previous, direction, latest, good = 0, repeated = false, heard;
  const gap3 = createGapLimit(gapMs);
  let model, filter;
  function reset() {
    model?.reset?.();
    filter?.reset?.();
    previous = direction = latest = heard = void 0;
    good = 0;
    repeated = false;
  }
  return {
    reset,
    sample(t, raw, size4) {
      if (!raw || ![t, raw.x, raw.y, size4.x, size4.y].every(Number.isFinite)) {
        reset();
        return void 0;
      }
      if (previous?.t === t) return latest;
      const dt = previous ? t - previous.t : 0, dx = previous ? (raw.x - previous.x) * size4.x : 0, dy = previous ? (raw.y - previous.y) * size4.y : 0;
      const span2 = Math.hypot(dx, dy), speed = dt > 0 ? span2 / dt : 0, unit7 = span2 > 0 ? { x: dx / span2, y: dy / span2 } : null;
      const whole4 = previous !== void 0 && !gap3.tooLong(dt) && dt > 0;
      if (direction && !repeated && span2 < 1 && whole4) {
        repeated = true;
        heard = t;
        return latest;
      }
      const going = previous && dt > 0 && (heard === void 0 ? whole4 : t - heard <= gap3.ms) && span2 >= 1 && speed <= tune.cursor.speedMax && unit7 && (!direction || unit7.x * direction.x + unit7.y * direction.y >= tune.cursor.straight) ? unit7 : void 0;
      if (!going) reset();
      previous = { t, x: raw.x, y: raw.y };
      repeated = false;
      heard = void 0;
      direction = going;
      if (!going) return void 0;
      filter ??= makeFilter();
      model ??= makePredictor();
      const smooth = filter.update({ t, hands: [[raw]] }).hands?.[0]?.[0];
      if (!smooth) {
        reset();
        return void 0;
      }
      const forecast = model.update({ t, hands: [[smooth]] }).hands?.[0]?.[0];
      latest = void 0;
      if (++good < 2 || !forecast) return void 0;
      const delta2 = forecast.visualForecastDelta, forward2 = delta2 ? delta2.x * size4.x * going.x + delta2.y * size4.y * going.y : 0;
      const lead = Math.max(0, Math.min(capPx, speed * FORECAST_STEP_MS, forward2));
      latest = { x: clamp2(raw.x + going.x * lead / size4.x), y: clamp2(raw.y + going.y * lead / size4.y) };
      return latest;
    }
  };
}
function hoverLead(options = {}, ahead) {
  const most = tune.cursor.hoverMaxMs, asked2 = options.horizonMs ?? most, horizon = ahead.on !== false && Number.isFinite(asked2) ? Math.max(0, Math.min(most, asked2)) : 0, tracks = /* @__PURE__ */ new Map();
  const cut = (id) => {
    tracks.delete(id);
  }, reset = () => {
    tracks.clear();
  };
  function sample({ id, t, side, tip, palm: palm2, forecast, confirmed, inside: inside2, allowed, geometry: g2 } = {}) {
    const hold = (reason) => ({ point: valid(tip) ? { x: tip.x, y: tip.y } : null, dx: 0, dy: 0, leadMs: 0, offsetPx: 0, reason });
    if (t === void 0 || !Number.isFinite(t) || t < 0 || !isId(id)) {
      reset();
      return hold("invalid");
    }
    if (!horizon || confirmed !== true || allowed !== true || inside2 !== true || !valid(tip) || !g2?.inside(tip, true)) {
      cut(id);
      return hold(!horizon ? "disabled" : "ineligible");
    }
    for (const [k, q] of tracks) if (t - q.t > tune.cursor.forgetMs) cut(k);
    const p = tracks.get(id), now = { side, t, g: g2, xy: g2.screen(tip) };
    if (Array.isArray(palm2) && palm2.length === 5 && palm2.every(valid)) now.palm = palm2.map((q) => g2.screen(q));
    tracks.set(id, now);
    if (!p || p.side !== side || p.g !== g2 || t <= p.t || t - p.t > tune.cursor.forgetMs) return hold("reset");
    const dt = t - p.t, v = now.v = over(now.xy, p.xy, dt), speed = mag(v);
    if (speed <= tune.cursor.restSpeed) return hold("rest");
    if (speed > tune.cursor.speedMax || dt < 1) {
      cut(id);
      return hold("jump");
    }
    const prior = p.v ? mag(p.v) : 0;
    let gain = clip((speed - tune.cursor.restSpeed) / tune.cursor.rampSpeed);
    if (p.v && prior > tune.cursor.restSpeed) {
      const cosine = dot4(v, p.v) / (speed * prior);
      if (cosine <= 0) return hold("reversal");
      gain *= Math.min(1, cosine * 2) * Math.min(1, speed / prior);
    }
    if (now.palm && p.palm) {
      const bulk = bulkOf(now.palm, p.palm, (a, b) => over(a, b, dt));
      if (mag(bulk) > tune.cursor.restSpeed && dot4(v, bulk) <= 0) return hold("conflict");
    }
    const leadMs = Math.min(Math.min(horizon, dt) * gain, ahead.capPx / speed);
    const aim = valid(forecast) ? over(g2.screen(forecast), now.xy, FORECAST_STEP_MS) : v, delta2 = scale2(aim, leadMs);
    const point = g2.inverse(add4(now.xy, delta2));
    if (!g2.inside(point, true)) return hold("edge");
    return { point, dx: point.x - tip.x, dy: point.y - tip.y, leadMs, offsetPx: mag(delta2), reason: leadMs < Math.min(dt, horizon) ? "bounded" : "lead" };
  }
  return { sample, cut, reset };
}
var TRAIL = 24;
function fluidLead({ on = true, horizonMs, capPx: cap2, slowPxS = 0, fastPxS = 0, fromPicture = false, screenMs = 0, mostMs = 0, catchUp = 0, brakePxS2 = 0 }) {
  const tracks = /* @__PURE__ */ new Map(), kept2 = createGapLimit(tune.cursor.holdMs), known = createGapLimit(tune.cursor.forgetMs);
  let lastT, lastWall = 0;
  const cut = (id) => {
    tracks.delete(id);
  }, reset = () => {
    tracks.clear();
  };
  function ahead(q, wall) {
    const glided = q.late + Math.min(wall - q.wall, q.duration), sure = fromPicture ? Math.min(mostMs, glided) : glided, glide = q.over * q.quick, ms = sure + glide, most = q.cap + mag(q.step) * glide, d = add4(q.bias, scale2(q.step, ms)), n2 = mag(d), k = n2 > most ? most / n2 : 1;
    return { off: scale2(d, k), ms, k };
  }
  const left = (q, wall) => q.over > 0 ? Math.exp((q.from - wall) / q.over) : 0;
  function drawn(q, wall) {
    const { off, ms, k } = ahead(q, wall), d = add4(off, scale2(q.behind, left(q, wall))), speed = mag(q.step), past = speed > 0 ? dot4(d, q.step) / speed - q.cap : 0;
    return { d: past > 0 ? sub4(d, scale2(q.step, past / speed)) : d, ms, k };
  }
  function reach(id) {
    const q = tracks.get(id);
    return q ? q.cap + mag(q.behind) + mag(sub4(q.xy, q.read)) : 0;
  }
  function paint(id, wall) {
    const q = tracks.get(id), age = q ? wall - q.wall : NaN;
    if (!q || !Number.isFinite(wall) || age < 0 || wall - (q.heard?.wall ?? q.wall) >= kept2.ms) {
      cut(id);
      return null;
    }
    q.drawn = wall;
    const { d, ms, k } = drawn(q, wall), point = q.g.inverse(add4(q.xy, d));
    if (!q.g.inside(point, true)) return { point: { ...q.tip }, offsetPx: 0, leadMs: 0, reason: "edge" };
    return { point, offsetPx: mag(d), leadMs: ms * q.gain * k, reason: q.reason };
  }
  function sample({ id, side, tip, palm: palm2, forecast, confirmed, inside: inside2, allowed, geometry: g2, t, wall, capturedAt } = {}) {
    if (t === void 0 || !Number.isFinite(t) || t < 0 || wall === void 0 || !Number.isFinite(wall) || !isId(id)) {
      reset();
      return null;
    }
    if (confirmed !== true || inside2 !== true || allowed !== true || !valid(tip) || !g2?.inside(tip, true)) {
      cut(id);
      return null;
    }
    if (t !== lastT) {
      if (lastT !== void 0) {
        known.tooLong(t - lastT);
        kept2.tooLong(wall - lastWall);
      }
      lastT = t;
      lastWall = wall;
    }
    for (const [k, h] of tracks) if (wall - (h.heard ?? h).wall >= kept2.ms || t - (h.heard ?? h).t > known.ms) cut(k);
    const p = tracks.get(id), xy = g2.screen(tip), taken = capturedAt !== void 0 && Number.isFinite(capturedAt) ? capturedAt : void 0;
    if (p?.trail && taken !== void 0 && side === p.side && g2 === p.g && wall >= p.wall && corrected(p, xy, taken, t, wall)) return paint(id, wall);
    const late = taken === void 0 ? 0 : headStart(taken, wall);
    const q = { tip: { x: tip.x, y: tip.y }, g: g2, side, t, wall, xy, noise: tune.cursor.noiseStartPx, step: { x: 0, y: 0 }, bias: { x: 0, y: 0 }, gain: 0, duration: 0, late, reason: "fresh", behind: { x: 0, y: 0 }, drawn: wall, from: wall, over: 0, quick: 1, cap: cap2, read: xy, ...taken === void 0 ? {} : { taken } };
    if (Array.isArray(palm2) && palm2.length === 5 && palm2.every(valid)) q.palm = palm2.map((x) => g2.screen(x));
    tracks.set(id, q);
    if (!p) return paint(id, wall);
    const dt = t - p.t;
    if (side !== p.side || g2 !== p.g || wall < p.wall || dt < 1 || t - (p.heard ?? p).t > known.ms) return paint(id, wall);
    if (repeats(p, xy)) {
      p.repeated = true;
      p.heard = { t, wall };
      tracks.set(id, p);
      return paint(id, wall);
    }
    goOn(p, q, dt, forecast, pauseShare(), p.drawn);
    return paint(id, wall);
  }
  const pauseShare = () => catchUp * kept2.usual;
  const headStart = (taken, wall) => fromPicture ? Math.max(0, Math.min(mostMs, wall - taken + screenMs)) : horizonMs;
  const repeats = (p, xy) => p.reason === "motion" && !p.repeated && mag(sub4(xy, p.xy)) < 1;
  function goOn(p, q, dt, forecast, glideMs, since) {
    const { xy, g: g2 } = q;
    const go = () => {
      if (on && catchUp > 0) glideFrom(drawnAt(p, since), q, since, Math.min(q.reason === "motion" ? kept2.ms : SETTLE_MS, glideMs));
    };
    const v = scale2(sub4(xy, p.xy), 1 / dt), speed = mag(v);
    if (speed > tune.cursor.speedMax) {
      q.reason = "jump";
      return;
    }
    q.v = v;
    q.noise = p.noise;
    const prior = p.v ? mag(p.v) : 0, travel = speed * (1e3 / tune.cursor.glideFps), quiet = Math.min(tune.cursor.quietMaxPx, tune.cursor.quietBasePx + p.noise);
    if (p.v && prior > tune.cursor.restSpeed && dot4(v, p.v) <= 0) {
      q.reason = "turn";
      return go();
    }
    if (travel <= tune.cursor.moveMinPx) {
      q.noise = p.noise + tune.cursor.noiseShare * (travel - p.noise);
      if (prior <= tune.cursor.restSpeed) {
        const error = sub4(add4(p.xy, p.bias), xy);
        q.bias = scale2(error, Math.min(tune.cursor.holdBackPx, quiet / Math.max(1e-3, mag(error))));
      }
      q.reason = "rest";
      return go();
    }
    if (q.palm && p.palm) {
      const bulk = bulkOf(q.palm, p.palm, sub4);
      if (mag(bulk) > tune.cursor.restSpeed * dt && dot4(v, bulk) <= 0) {
        q.reason = "conflict";
        return go();
      }
    }
    let gain = clamp2((travel - tune.cursor.moveMinPx) / (tune.cursor.rampBasePx + tune.cursor.rampQuiet * quiet));
    if (p.v && prior > tune.cursor.restSpeed) gain *= clamp2(2 * dot4(v, p.v) / (speed * prior)) * clamp2(speed / prior);
    q.step = scale2(valid(forecast) ? scale2(sub4(g2.screen(forecast), xy), 1 / FORECAST_STEP_MS) : v, on ? gain : 0);
    q.duration = Math.min(dt, 1e3 / tune.cursor.glideFps);
    q.gain = on ? gain : 0;
    q.reason = "motion";
    if (fastPxS > slowPxS) {
      const share2 = clamp2((speed * 1e3 - slowPxS) / (fastPxS - slowPxS));
      q.late *= share2;
      q.quick *= share2;
    }
    if (brakePxS2 > 0) q.cap = cap2 + (speed * 1e3) ** 2 / (2 * brakePxS2) * gain * (prior > 0 ? clamp2((speed / prior - SPEEDING) / SURELY) : 0);
    if (catchUp > 0) q.duration = Math.min(dt, kept2.ms);
    go();
  }
  const drawnAt = (q, wall) => add4(q.xy, drawn(q, wall).d);
  function glideFrom(from, q, since, ms, wall = q.wall) {
    q.over = Math.min(ms, kept2.ms);
    q.from = since;
    q.behind = sub4(from, add4(q.xy, ahead(q, wall).off));
  }
  function readAt(id) {
    const q = tracks.get(id);
    return q ? q.g.inverse(q.read) : null;
  }
  function followedAt(id, picture) {
    const q = tracks.get(id);
    return q?.trail && q.taken !== void 0 && q.taken > picture ? { x: q.tip.x, y: q.tip.y } : null;
  }
  function follow(id, tip, takenAt, wall, forecast) {
    const p = tracks.get(id);
    if (!on || p?.taken === void 0 || !valid(tip) || !p.g.inside(tip, true) || !Number.isFinite(takenAt) || !(wall >= p.wall) || takenAt > wall) return false;
    const dt = takenAt - p.taken, xy = p.g.screen(tip), heard = p.heard ?? { t: p.t, wall: p.wall };
    if (!(dt >= 1) || dt > known.ms || wall - heard.wall >= kept2.ms || mag(sub4(xy, p.xy)) > tune.cursor.speedMax * dt) return false;
    if (repeats(p, xy)) {
      p.repeated = true;
      return true;
    }
    const trail = [...p.trail ?? [{ at: p.taken, xy: p.xy }], { at: takenAt, xy }].slice(-TRAIL);
    const q = { tip: { x: tip.x, y: tip.y }, g: p.g, side: p.side, t: p.t + dt, wall, xy, noise: p.noise, step: { x: 0, y: 0 }, bias: { x: 0, y: 0 }, gain: 0, duration: 0, late: headStart(takenAt, wall), reason: "fresh", behind: { x: 0, y: 0 }, drawn: p.drawn, from: wall, over: 0, quick: 0, cap: cap2, read: p.read, heard, taken: takenAt, trail };
    goOn(p, q, dt, forecast, FOLLOWED * dt, wall);
    tracks.set(id, q);
    return true;
  }
  function corrected(p, xy, taken, t, wall) {
    const trail = p.trail, k = trail.findIndex((s) => s.at >= taken - 1), b = trail[k], a = trail[k - 1] ?? b;
    if (p.taken === void 0 || p.taken - taken < 1 || !a || !b || k === 0 && b.at - taken > 1) return false;
    const u = b.at > a.at ? clamp2((taken - a.at) / (b.at - a.at)) : 1, shift = sub4(xy, add4(a.xy, scale2(sub4(b.xy, a.xy), u))), at5 = add4(p.xy, shift), tip = p.g.inverse(at5);
    if (!p.g.inside(tip, true)) return false;
    const was = drawnAt(p, wall);
    p.trail = [{ at: taken, xy }, ...trail.filter((s) => s.at - taken >= 1).map((s) => ({ at: s.at, xy: add4(s.xy, shift) }))];
    Object.assign(p, { xy: at5, tip, read: xy, heard: { t, wall } });
    glideFrom(was, p, wall, pauseShare(), wall);
    return true;
  }
  return {
    sample,
    paint,
    follow,
    followedAt,
    readAt,
    cut,
    reset,
    cap: cap2,
    reach,
    /** How long after a reading its cursor is still drawn ahead. */
    get keptMs() {
      return kept2.ms;
    }
  };
}

// core/hand-model/steady-lead.ts
var SHARE = 0.5;
var SETTLE_MS2 = 40;
var FORGET_MS = 1e3;
function steadyLead() {
  const hands = /* @__PURE__ */ new Map();
  return {
    /** at: where the reading has the hand. lead: how far ahead the forecast wants it. Both in screen pixels, t in ms. Returns the lead to use. */
    next(id, at5, lead, t) {
      for (const [k, h] of hands) if (t < h.t || t - h.t > FORGET_MS) hands.delete(k);
      const was = hands.get(id);
      if (!was) {
        hands.set(id, { at: at5, lead: { x: 0, y: 0 }, t });
        return { x: 0, y: 0 };
      }
      if (t === was.t) return was.lead;
      const dx = at5.x - was.at.x, dy = at5.y - was.at.y, way = Math.hypot(dx, dy), against = way >= 1 ? Math.min(0, (was.lead.x * dx + was.lead.y * dy) / way ** 2) : 0;
      const from = { x: was.lead.x - against * dx, y: was.lead.y - against * dy }, x = lead.x - from.x, y = lead.y - from.y, change = Math.hypot(x, y);
      const most = Math.max(SHARE * way, Math.hypot(from.x, from.y) * (1 - Math.exp((was.t - t) / SETTLE_MS2)) - way);
      const share2 = change > most ? most / change : 1, now = { x: from.x + x * share2, y: from.y + y * share2 };
      hands.set(id, { at: at5, lead: now, t });
      return now;
    },
    reset() {
      hands.clear();
    }
  };
}

// core/hand-model/rapier-start.ts
var VERSION = "0.21.0";
var TRIES = 2;
var starting = /* @__PURE__ */ new WeakMap();
var ready = (R) => {
  try {
    return R.version() === VERSION;
  } catch {
    return false;
  }
};
async function startRapier(R) {
  for (let left = TRIES; !ready(R); ) {
    let start = starting.get(R);
    if (!start) {
      start = Promise.resolve().then(() => R.init()).finally(() => starting.delete(R));
      starting.set(R, start);
    }
    try {
      await start;
      return;
    } catch (e) {
      if (--left <= 0) throw e;
    }
  }
}

// core/hand-model/shapes.ts
var valid2 = (h) => Array.isArray(h) && h.length === 21 && h.every((p) => p && Number.isFinite(p.x) && Number.isFinite(p.y));
var gap = (h, i, j) => {
  const a = h[i], b = h[j];
  return Math.hypot(a.x - b.x, a.y - b.y);
};
var OUTER = [[12, 10], [16, 14], [20, 18]];
var ALL = [[8, 6], ...OUTER];
function isPointing(h, reach = tune.shapes.pointReach) {
  if (!valid2(h)) return false;
  const out = (tip, pip, k = tune.shapes.foldReach) => gap(h, tip, 0) > gap(h, pip, 0) * k;
  const curled = OUTER.filter(([tip, pip]) => !out(tip, pip)).length;
  return out(8, 6, reach) && curled >= 2;
}
var isPointingToArm = (h) => isPointing(h, tune.shapes.armPointReach);
var spread = (h, thumb, reach) => gap(h, 4, 8) > thumb && ALL.every(([tip, pip]) => gap(h, tip, 0) > gap(h, pip, 0) + reach);
function isOpenPalm(h) {
  return valid2(h) && spread(h, tune.shapes.palmThumbGap, tune.shapes.palmFingerReach);
}
function isOpenPalmScaled(h) {
  if (!valid2(h)) return false;
  const s = gap(h, 0, 5);
  return s > 0 && spread(h, tune.shapes.palmThumbGapOfHand * s, tune.shapes.palmFingerReachOfHand * s);
}
function isFist(h) {
  return valid2(h) && ALL.every(([tip, pip]) => gap(h, tip, 0) < gap(h, pip, 0));
}

// core/hand-model/own-range.ts
var isSide = (v) => v === "Left" || v === "Right";
var middle2 = (a) => [...a].sort((x, y) => x - y)[a.length >> 1];
var steady = (a) => a.length === 3 && Math.max(...a) - Math.min(...a) <= tune.learn.steady;
function createLearn(tuning = {}) {
  const maxRaise = Number.isFinite(tuning.maxRaise) ? Math.max(0, Math.min(tune.learn.raiseMax, tuning.maxRaise)) : 0;
  let side = null, last = -Infinity, phase = "", window = [], rest = [], point = [], collect = false;
  const reset = () => {
    side = null;
    last = -Infinity;
    phase = "";
    window = [];
    rest = [];
    point = [];
    collect = false;
  };
  function observe(v) {
    if (!v || v.inside !== true || !isSide(v.side) || !Number.isFinite(v.t) || v.t < 0 || !Number.isFinite(v.outerLevel) || v.outerLevel < 0 || v.outerLevel > 1) {
      reset();
      return;
    }
    if (v.side !== side || v.t <= last || v.t - last > tune.learn.forgetMs) reset();
    side = v.side;
    last = v.t;
    const clear = v.indexStraight === true && v.fist === false && v.victoryFlash === false;
    const kind = !clear ? "" : v.fullOpen === true && v.outerLevel <= tune.learn.openMax ? "rest" : v.fullOpen === false && v.canPoint === true && v.outerLevel >= tune.learn.pointMin ? "point" : "";
    if (!kind || phase !== kind) {
      window = [];
      phase = kind;
    }
    if (!kind) return;
    window.push(v.outerLevel);
    if (window.length > 3) window.shift();
    if (!steady(window)) return;
    if (kind === "rest" && !collect) {
      rest.push(middle2(window));
      collect = true;
    } else if (kind === "point" && collect) {
      point.push(middle2(window));
      collect = false;
    }
    if (rest.length > tune.learn.keep) rest.shift();
    if (point.length > tune.learn.keep) point.shift();
  }
  function limits(fixedDown, fixedLift) {
    const low = rest.length ? middle2(rest) : null, high = point.length ? middle2(point) : null;
    const span2 = low !== null && high !== null && high - low >= tune.learn.spanMin ? high - low : null, candidate = span2 !== null && low !== null ? low + tune.learn.downShare * span2 : fixedDown;
    return { down: Math.max(fixedDown, Math.min(fixedDown + maxRaise, candidate)), lift: fixedLift, ready: span2 !== null, open: low, point: high, pairs: point.length, span: span2 };
  }
  return { observe, limits, reset };
}
var BOUNDS = [1.65, 2.05, 1.4];
var ARMS = [0.5, 0.3, 0.14];
var LENGTHS = [1, 0.67, 0.47];
var FORCE = [6e3, 3e3, 1500];
var PALM = [0, 5, 9, 13, 17];
var KNUCKLES2 = [5, 9, 13, 17];
var clamp3 = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
var upTo = (v, fallback, most) => Number.isFinite(v) ? clamp3(v, 0, most) : fallback;
var minus = (x, y) => x.map((v, i) => v - y[i]);
var mag2 = (v) => Math.hypot(...v);
var dot5 = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
var angles = (v) => [v[1], v[2], v[3]];
var none = () => ({ ready: false, creditMs: 0, dx: 0, dy: 0, span: 0, observations: 0, modeled: false, braking: false, pairs: 0, excursion: null, angularReady: false, completion: 0, closing: false });
function bends(points) {
  const p = (i) => points[i];
  const fingers = KNUCKLES2.map((k) => {
    const bones2 = [minus(p(k), p(0)), ...[1, 2, 3].map((j) => minus(p(k + j), p(k + j - 1)))];
    return BOUNDS.map((bound, j) => {
      const a = bones2[j], b = bones2[j + 1], d = mag2(a) * mag2(b);
      return d > 1e-10 ? clamp3(Math.acos(clamp3(dot5(a, b) / d, -1, 1)), 0, bound) : NaN;
    });
  });
  if (!fingers.flat().every(Number.isFinite)) return null;
  return [fingers[0], BOUNDS.map((_, i) => middle2(fingers.slice(1).map((q) => q[i])))];
}
function createRange(R, settings = {}) {
  const lead = upTo(settings.leadMs, tune.range.leadMs, tune.range.leadMaxMs), horizon = upTo(settings.horizonMs, tune.range.horizonMs, tune.range.horizonMaxMs);
  const physical = settings.biomechanics !== false, angular = settings.angular !== false, slots = /* @__PURE__ */ new Map();
  let closed = false;
  function cut(id) {
    slots.get(id)?.world?.free();
    slots.delete(id);
  }
  function reset() {
    for (const id of slots.keys()) cut(id);
  }
  function dispose() {
    reset();
    closed = true;
  }
  function setup(E, s, q) {
    const world = s.world = new E.World({ x: 0, y: 0 });
    world.numSolverIterations = 6;
    const base = world.createRigidBody(E.RigidBodyDesc.fixed());
    s.chains = q.map((bend2, d) => {
      let x = 0, y = d * 3, parent = base, a = 0;
      return bend2.map((v, i) => {
        const l = LENGTHS[i];
        a += v;
        const dx = Math.cos(a) * l / 2, dy = Math.sin(a) * l / 2;
        const b = world.createRigidBody(E.RigidBodyDesc.dynamic().setTranslation(x + dx, y + dy).setRotation(a).setAngularDamping(1.8).setCanSleep(false));
        world.createCollider(E.ColliderDesc.cuboid(l / 2, 0.04).setSensor(true).setMass(l), b);
        const joint = world.createImpulseJoint(E.JointData.revolute(i ? { x: LENGTHS[i - 1] / 2, y: 0 } : { x, y }, { x: -l / 2, y: 0 }), parent, b, true);
        joint.setLimits(0, BOUNDS[i]);
        joint.configureMotorModel(E.MotorModel.ForceBased);
        joint.setMotorMaxForce(FORCE[i]);
        parent = b;
        x += 2 * dx;
        y += 2 * dy;
        return { b, joint };
      });
    });
    return world;
  }
  function step(E, s, q, dt) {
    const world = s.world ?? setup(E, s, q), n2 = Math.max(1, Math.ceil(dt * 0.18)), drive = [0, 0], chains = s.chains;
    world.timestep = dt ? dt / (1e3 * n2) : 1 / 180;
    const read = (chain) => chain.map(({ b }, i) => {
      const a = b.rotation() - (i ? chain[i - 1].b.rotation() : 0);
      return Math.atan2(Math.sin(a), Math.cos(a));
    });
    for (const [d, chain] of chains.entries()) {
      const want = q[d], demand = dot5(minus(want, read(chain)), ARMS) * 12, push = drive[d] = clamp3(demand) - clamp3(-demand);
      for (const { b } of chain) b.resetTorques(true);
      for (const [i, { b, joint }] of chain.entries()) {
        joint.configureMotorPosition(want[i], 8e3, 350);
        const torque = ARMS[i] * push * 45;
        b.addTorque(torque, true);
        if (i) chain[i - 1].b.addTorque(-torque, true);
      }
    }
    for (let k = 0; k < n2; k++) world.step();
    const state = chains.map((c) => dot5(read(c), ARMS)), d0 = drive[0], index = dot5(q[0], ARMS);
    if (!state.every(Number.isFinite)) throw Error("Invalid model");
    const change = state[0] - (s.model?.[0] ?? state[0]);
    const opposed = change * d0 < 0 || change * (index - (s.index ?? index)) < 0 || d0 * (s.drive?.[0] ?? 0) < 0;
    s.model = state;
    s.index = index;
    s.drive = drive;
    return opposed;
  }
  function collect(s, v, signal2, bend2) {
    const value = v.outerLevel;
    const phase = !signal2 || v.fist === true ? "" : v.open === true && value <= tune.learn.openMax ? "open" : v.point === true && v.armed === true && value >= tune.learn.pointMin ? "point" : "";
    if (!phase || s.phase !== phase) s.group = [];
    s.phase = phase;
    if (!phase) return phase;
    s.group.push([value, ...bend2]);
    if (s.group.length > 3) s.group.shift();
    if (!steady(s.group.map((a) => a[0]))) return phase;
    const center = [0, 1, 2, 3].map((i) => middle2(s.group.map((a) => a[i])));
    if (phase === "open") {
      if (s.pending && s.open && s.pending[0] - s.open[0] >= tune.learn.spanMin) {
        s.pairs.push(minus(s.pending, s.open));
        if (s.pairs.length > tune.learn.keep) s.pairs.shift();
      }
      s.open = center;
      s.pending = null;
    } else if (s.open && !s.pending) s.pending = center;
    return phase;
  }
  function progressOf(s, now, value, signal2, dt) {
    const span2 = s.pairs.length ? middle2(s.pairs.map((q) => q[0])) : 0, ready2 = span2 >= tune.learn.spanMin, open = s.open;
    const excursion = ready2 ? BOUNDS.map((_, i) => middle2(s.pairs.map((q) => q[i + 1]))) : null;
    const basis = excursion ? excursion.map((q) => q >= Math.PI / 36 ? q : 0) : [0, 0, 0], energy = excursion ? dot5(basis, basis) : 0;
    const angularReady = angular && ready2 && energy > 0, was = angularReady ? s.priorBend : void 0, moved2 = was ? dot5(minus(now, was), basis) : 0;
    const from = (q) => minus(q, angles(open)), done = (q) => clamp3(dot5(from(q), basis) / energy);
    const completion = angularReady ? done(now) : 0, closing = moved2 > 0, opening = moved2 < 0 && value < s.priorValue;
    const scalar = ready2 && signal2 ? clamp3((value - open[0]) / span2) : 0;
    const progress = angularReady ? opening ? 0 : closing ? completion : Math.min(completion, scalar) : scalar;
    const aligned = angularReady && dot5(from(now), basis) >= tune.range.aligned * mag2(from(now)) * Math.sqrt(energy), prev = was ? done(was) : completion;
    const expected = dt > 0 && dt <= tune.learn.forgetMs ? clamp3(completion + Math.min(tune.range.finishStepMax, Math.max(0, completion - prev) * Math.min(1, horizon / dt))) : completion;
    s.priorBend = now;
    s.priorValue = value;
    return { span: span2, ready: ready2, excursion, angularReady, completion, closing, progress, aligned, expected };
  }
  function observe(v) {
    const { id, side, t, aspect, landmarks: h } = v ?? {};
    if (closed) return none();
    if (!Number.isSafeInteger(id) && !(typeof id === "string" && id.length) || !Number.isFinite(t) || t < 0) {
      reset();
      return none();
    }
    if (!isSide(side) || v.confirmed !== true || v.inside !== true || !(aspect > 0 && aspect < 16) || !Array.isArray(h) || h.length !== 21 || !h.every((p) => [p?.x, p?.y, p?.z].every((n2) => Number.isFinite(n2) && Math.abs(n2) < 4))) {
      cut(id);
      return none();
    }
    try {
      if (physical && R?.version?.() !== "0.21.0") {
        cut(id);
        return none();
      }
      for (const [key, s2] of slots) if (t - s2.t > tune.learn.forgetMs || key !== id && s2.side === side) cut(key);
      let s = slots.get(id);
      if (s && (s.side !== side || s.aspect !== aspect || t <= s.t)) {
        cut(id);
        s = void 0;
      }
      if (!s) {
        s = { side, aspect, n: 0, t: NaN, group: [], pairs: [], phase: "", last: null };
        slots.set(id, s);
      }
      const dt = s.n ? t - s.t : 0, p = h.map((q) => [q.x, q.y / aspect, q.z]), bend2 = bends(p);
      const flat = (i) => {
        const q = p[i];
        return [q[0], q[1]];
      }, palm2 = PALM.map(flat), tip = flat(8), size4 = mag2(minus(palm2[2], palm2[0]));
      if (!bend2 || size4 < 4e-3) {
        cut(id);
        return none();
      }
      const opposed = physical && step(R, s, bend2, dt), value = v.outerLevel, signal2 = Number.isFinite(value) && value >= 0 && value <= 1;
      const phase = collect(s, v, signal2, bend2[1]), { progress, ...far2 } = progressOf(s, bend2[1], value, signal2, dt);
      const creditMs = far2.ready && phase === "point" ? Math.round(lead * progress) : 0;
      let dx = 0, dy = 0, braking = false;
      if (dt > 0 && s.last && horizon > 0 && !v.fist) {
        const was = s.last, speed = (a, b) => {
          const q = minus(a, b);
          return [q[0] / dt, q[1] / dt];
        }, diff2 = palm2.map((q, i) => speed(q, was.palm[i]));
        const bulk = [middle2(diff2.map((q) => q[0])), middle2(diff2.map((q) => q[1]))], noise = middle2(diff2.map((q) => mag2(minus(q, bulk)))), local2 = minus(speed(tip, was.tip), bulk);
        const trust = s.bulk && dot5(s.bulk, bulk) < 0 ? 0 : clamp3(mag2(bulk) / Math.max(noise, 1e-9)), frac = s.local ? clamp3(dot5(s.local, local2) / Math.max(dot5(local2, local2), 1e-12)) : 0;
        braking = opposed && frac > 0;
        const ahead = (i) => (bulk[i] * trust + (braking ? 0 : local2[i] * frac)) * Math.min(dt, horizon), d = [ahead(0), ahead(1)];
        const gain = clamp3(tune.range.previewOfHand * size4 / Math.max(mag2(d), 1e-9));
        dx = d[0] * gain;
        dy = d[1] * gain * aspect;
        s.bulk = bulk;
        s.local = local2;
      } else {
        s.bulk = null;
        s.local = null;
      }
      s.n++;
      s.last = v.fist ? null : { palm: palm2, tip };
      s.t = t;
      return { creditMs, dx, dy, observations: s.n, modeled: physical, braking, pairs: s.pairs.length, ...far2 };
    } catch {
      cut(id);
      return none();
    }
  }
  return { observe, cut, reset, dispose };
}

// core/hand-model/person-range.ts
var SIDES = ["Left", "Right"];
var rangeJoints = (f) => f === "thumb" ? ["mcp", "ip"] : ["mcp", "pip", "dip"];
var LIMITS = { mcp: [-30, 100], pip: [-40, 120], dip: [-20, 90], ip: [-60, 100] };
var furthest = (joint) => LIMITS[joint][1];
var least = (joint) => LIMITS[joint][0];
var within = (joint, v) => Number.isFinite(v) ? Math.max(least(joint), Math.min(furthest(joint), v)) : v;
var possible = (joint, v) => Number.isFinite(v) && v >= least(joint) && v <= furthest(joint);
var share = (a, p) => {
  const s = [...a].sort((x, y) => x - y);
  return s.length ? Math.round(s[Math.round(p * (s.length - 1))]) : null;
};
var at3 = (a, finger2, joint) => a?.[finger2]?.[joint];
function bendNow(hand, finger2, joint) {
  const deep = at3(hand.angles, finger2, joint), flat = at3(hand.flat, finger2, joint), curl2 = hand.curl?.[finger2];
  if (finger2 === "thumb" || !Number.isFinite(flat) || !Number.isFinite(curl2) || !Number.isFinite(deep)) return deep;
  const k = Math.max(0, Math.min(1, (curl2 - 40) / 70)), w = k * k * (3 - 2 * k);
  return flat * (1 - w) + deep * w;
}
var totalNow = (hand, finger2) => {
  const v = rangeJoints(finger2).map((j) => within(j, bendNow(hand, finger2, j)));
  return v.every(Number.isFinite) ? v.reduce((x, y) => x + y, 0) : null;
};
var depth2 = (hand, finger2) => {
  const v = rangeJoints(finger2).map((j) => bendNow(hand, finger2, j)), c = v.reduce((x, y) => x + y, 0);
  return v.every(Number.isFinite) && c >= -60 && c <= 320 ? c : totalNow(hand, finger2);
};
var edgeOn = (hand) => hand.square < 0.34;
var MOVED = 25;
var FLAT = 60;
var NEAR = { open: 0.08, closed: 0.15 };
var FEWEST = 3;
var GAP = 300;
var SEEN = 1e3;
var MISNAMED = 0.2;
var SAME_PALMS = 0.8;
var WAY = 500;
var OTHER_NAME = 0.4;
function spot(p) {
  const [wrist, index, long, little] = [p[0], p[5], p[9], p[17]], far2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  return { x: (wrist.x + index.x + little.x) / 3, y: (wrist.y + index.y + little.y) / 3, size: Math.max(far2(wrist, long), 1.4 * far2(index, little), 1e-6) };
}
var WATCHED = 20;
var middle3 = (a) => [...a].sort((x, y) => x - y)[a.length >> 1];
function createPersonRange({ most = Infinity } = {}) {
  const every = { Left: [], Right: [] }, edge = { Left: 0, Right: 0 };
  let heard = -Infinity, guessed = 0, ways = [], known = {};
  function follow(t, list) {
    ways = ways.filter((w) => t - w.t <= WAY);
    const seen2 = list.map((h) => h.side && h.image?.length > 17 ? { side: h.side, at: spot(h.image) } : null);
    const far2 = (h, w) => {
      const d = Math.hypot(w.at.x - h.at.x, w.at.y - h.at.y) / Math.max(w.at.size, h.at.size);
      return d < SAME_PALMS ? d + (2 * w[h.side] < w.Left + w.Right ? OTHER_NAME : 0) : Infinity;
    };
    const NEW = 2 * (SAME_PALMS + OTHER_NAME);
    let least2 = Infinity, best = [];
    const pick = (i, cost, got) => {
      if (cost >= least2) return;
      if (i === seen2.length) {
        least2 = cost;
        best = got;
        return;
      }
      const h = seen2[i];
      if (!h) {
        pick(i + 1, cost, [...got, null]);
        return;
      }
      for (const w of ways) {
        const d = far2(h, w);
        if (d < Infinity && !got.includes(w)) pick(i + 1, cost + d, [...got, w]);
      }
      pick(i + 1, cost + NEW, [...got, null]);
    };
    pick(0, 0, []);
    return seen2.map((h, i) => {
      if (!h) return null;
      const way = best[i] ?? { t, at: h.at, Left: 0, Right: 0 };
      if (!best[i]) ways.push(way);
      way.t = t;
      way.at = h.at;
      way[h.side]++;
      return way;
    });
  }
  const hands = (side) => known[side] ??= every[side].filter(({ way }) => !way || way[side] >= MISNAMED * (way.Left + way.Right));
  function steady2(side, finger2) {
    const all = hands(side).map((f) => ({ ...f, c: depth2(f.hand, finger2) })).filter((f) => f.c !== null);
    return all.filter((f, i) => {
      const near = all.slice(Math.max(0, i - 2), i + 3).filter((q) => Math.abs(q.t - f.t) <= GAP);
      return near.length < 5 || Math.abs(f.c - middle3(near.map((q) => q.c))) <= MOVED;
    });
  }
  function ends(side, finger2, all = steady2(side, finger2)) {
    if (all.length < FEWEST) return { open: [], closed: [] };
    const v = all.map((f) => f.c), lo = share(v, 0.05), hi = share(v, 0.95), far2 = hi - lo;
    if (far2 < MOVED) return hi < FLAT ? { open: all, closed: [] } : { open: [], closed: [] };
    return { open: all.filter((f) => f.c <= lo + far2 * NEAR.open), closed: all.filter((f) => f.c >= hi - far2 * NEAR.closed) };
  }
  function reach(side, finger2, all = steady2(side, finger2)) {
    const usual = ends(side, finger2, all), v = all.map((f) => f.c).sort((x, y) => x - y);
    if (usual.open.length >= FEWEST && usual.closed.length >= FEWEST) return { ...usual, little: false };
    if (v.length < 2 * FEWEST) return null;
    const lo = v[FEWEST - 1], hi = v[v.length - FEWEST], far2 = hi - lo, open = all.filter((f) => f.c <= lo + far2 * NEAR.open), closed = all.filter((f) => f.c >= hi - far2 * NEAR.closed);
    if (far2 >= MOVED) return [open, closed].every((list) => visits(side, list).some((g2) => g2.length >= FEWEST)) ? { open, closed, little: false } : null;
    return v.length >= WATCHED ? { open, closed, little: true } : null;
  }
  const gap3 = (side) => {
    const a = hands(side), steps = a.slice(1).map((f, i) => f.t - a[i].t);
    return Math.max(GAP, 1.5 * (middle3(steps) ?? 0));
  };
  const seenFor = (side) => {
    const longest = gap3(side);
    return hands(side).reduce((sum, f, i, a) => {
      const step = i ? f.t - a[i - 1].t : Infinity;
      return step <= longest ? sum + step : sum;
    }, 0);
  };
  const enough2 = (side) => hands(side).length >= FEWEST && seenFor(side) >= SEEN;
  function visits(side, list) {
    const longest = gap3(side);
    return list.reduce((out, f) => {
      const was = out.at(-1);
      if (was && f.t - was.at(-1).t < longest) was.push(f);
      else out.push([f]);
      return out;
    }, []);
  }
  return {
    /** list: every hand in this frame. A frame counts once. */
    feed(t, list) {
      if (!list || t <= heard) return;
      heard = t;
      known = {};
      const seen2 = list.filter((h) => h.predicted === false);
      guessed += list.length - seen2.length;
      const way = follow(t, seen2);
      for (const side of SIDES) {
        const mine = seen2.filter((h2) => h2.side === side), h = mine[0];
        if (!h || mine.length !== 1) continue;
        if (edgeOn(h)) {
          edge[side]++;
          continue;
        }
        const { angles: angles2, flat, curl: curl2, square, share: size4, camera } = h, kept2 = every[side];
        kept2.push({ t, hand: { side, predicted: false, angles: angles2, flat, curl: curl2, square, share: size4, ...camera ? { camera } : {} }, way: way[seen2.indexOf(h)] ?? null });
        if (kept2.length >= most * 1.1) kept2.splice(0, kept2.length - most);
      }
    },
    /** Every reading kept of this hand, oldest first. */
    of: (side) => hands(side),
    count: (side) => hands(side).length,
    /** Seen for long enough to have numbers. */
    enough: enough2,
    /** Seen, but for so short a time that it gets no numbers. */
    brief: (side) => hands(side).length > 0 && !enough2(side),
    /** Hands left out because they were predicted, or did not say that they were measured. */
    guessed: () => guessed,
    /** Seen, but mostly edge on: its numbers would be few or none, and the person can do something about it. */
    turned: (side) => edge[side] >= FEWEST && edge[side] > hands(side).length,
    steady: steady2,
    ends,
    reach,
    visits,
    reset() {
      for (const s of SIDES) {
        every[s] = [];
        edge[s] = 0;
      }
      heard = -Infinity;
      guessed = 0;
      ways = [];
      known = {};
    }
  };
}

// core/hand-model/clinical.ts
var CLINICAL_CODE = "8";
var clamp4 = (v, low, high) => Math.max(low, Math.min(high, v));
var ramp2 = (v, from, to) => clamp4((v - from) / (to - from), 0, 1);
var mix = (a, b, share2) => a + (b - a) * share2;
var middle4 = (v) => {
  const s = v.filter((x) => typeof x === "number" && Number.isFinite(x)).sort((a, b) => a - b), h = s.length >> 1;
  return s.length ? s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2 : null;
};
var digest = (text) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h >>> 0).toString(16).padStart(8, "0");
};
var clinicalVersion = () => `clinical-${CLINICAL_CODE}-${digest(JSON.stringify(tune.clinical))}`;
var numbers = (finger2, joint) => {
  const found = tune.clinical.joints[`${finger2}.${joint}`];
  if (!found) throw new Error(`No clinical numbers for ${finger2} ${joint}`);
  return found;
};
var line = (n2) => {
  const gain = n2.reach / (n2.reach + n2.bent.miss - n2.straight.miss);
  return { gain, at: (camera) => (camera - n2.straight.miss) * gain };
};
var inside = (within2, spread3, off = 0) => {
  if (spread3 === 0) return Math.abs(off) <= within2 ? 1 : 0;
  const steps = 400, h = 2 * within2 / spread3 / steps;
  let sum = 0;
  for (let i = 0; i < steps; i++) sum += Math.exp(-(((i + 0.5) * h - (within2 + off) / spread3) ** 2) / 2);
  return Math.min(1, sum * h / Math.sqrt(2 * Math.PI));
};
var missSize = (off, spread3) => spread3 === 0 ? Math.abs(off) : spread3 * Math.sqrt(2 / Math.PI) * Math.exp(-((off / spread3) ** 2) / 2) + Math.abs(off) * (off ? inside(Math.abs(off), spread3) : 0);
var kindOf = (key) => key.startsWith("thumb.") ? key : key.slice(key.indexOf(".") + 1);
var kept = (n2) => Math.max(tune.clinical.leastMovement, line(n2).gain);
var moved = (n2, camera) => camera - (1 - kept(n2)) * Math.max(0, camera - tune.clinical.fullBarAt * n2.reach);
var asked = { version: "", kinds: /* @__PURE__ */ new Map() };
var mayMove = (key, version) => {
  const c = tune.clinical;
  if (asked.version !== version) asked = { version, kinds: /* @__PURE__ */ new Map() };
  const kind = kindOf(key), known = asked.kinds.get(kind);
  if (known !== void 0) return known;
  const nearer = Object.entries(c.joints).filter(([k]) => kindOf(k) === kind).flatMap(([, n2]) => {
    const gain = kept(n2);
    return [
      missSize(n2.straight.miss, n2.straight.spread) - missSize(moved(n2, n2.straight.miss), n2.straight.spread),
      missSize(n2.bent.miss, n2.bent.spread) - missSize(moved(n2, n2.reach + n2.bent.miss) - n2.reach, n2.bent.spread * gain)
    ];
  });
  const may = nearer.reduce((a, b) => a + b, 0) / nearer.length >= c.leastNearer && Math.min(...nearer) >= -c.mostWorse;
  asked.kinds.set(kind, may);
  return may;
};
var words = (share2, within2) => `about ${clamp4(Math.floor(share2 * 10 + 1e-9), 0, 9)} in 10 within ${within2} degrees`;
function clinicalHeld(readings, finger2, joint, movement, { side = null, corrections = [] } = {}) {
  if (readings.some((r) => r.predicted)) throw new Error("A predicted reading can not be used for a clinical number");
  const c = tune.clinical, n2 = numbers(finger2, joint), version = clinicalVersion(), study2 = c.study, measured = study2.from === "measured";
  const raw = middle4(readings.map((r) => r.angles[finger2][joint]));
  const seen2 = readings.filter((r) => r.square >= c.view.edge), flat = (f, j) => middle4(seen2.map((r) => r.flat[f][j]));
  const model = flat(finger2, joint), source = { name: study2.name, link: study2.link, from: measured ? "measured" : "published" };
  const base = { finger: finger2, joint, movement, raw, model, source, version, enough: measured, cantTell: false, caution: "", sure: null };
  const none2 = (view2) => ({ ...base, value: null, low: null, high: null, view: view2 });
  if (!readings.length || raw === null) return none2("not read");
  const square = Math.min(...seen2.map((r) => r.square)), front = seen2.filter((r) => r.square >= c.view.front).length;
  const view = seen2.length * 2 <= readings.length ? "edge on" : front === seen2.length ? "front" : front ? "mixed" : "turned";
  if (!c.on) return { ...base, value: raw, low: null, high: null, view, source: { name: "Camera reading, not corrected", link: "", from: "camera" } };
  if (readings.some((r) => r.camera)) return { ...base, value: raw, low: null, high: null, view, source: { name: "Hand model, not measured against a goniometer yet", link: "", from: "model" } };
  if (view === "edge on") return none2(view);
  if (model === null) return none2("not read");
  const { gain, at: at5 } = line(n2), bend2 = at5(model), bent = ramp2(bend2, 0, c.fullBarAt * n2.reach);
  const width = (spread3, least2) => Math.max(least2, c.spreads * spread3 * gain);
  let half = mix(width(n2.straight.spread, n2.leastStraight), width(n2.bent.spread, n2.leastBent), bent);
  let hidden = 0;
  if (joint === "dip") {
    const knuckle = flat(finger2, "mcp"), mid = flat(finger2, "pip");
    hidden = Math.min(knuckle === null ? 1 : ramp2(knuckle, c.fist.knuckle.from, c.fist.knuckle.to), mid === null ? 1 : ramp2(mid, c.fist.middle.from, c.fist.middle.to));
    half = Math.max(half, mix(half, c.fist.half, hidden));
  }
  half *= mix(1, c.view.turnedTimes, ramp2(-square, -c.view.front, -c.view.edge));
  const blind = hidden > 0 && half > c.cantTellOver;
  const bentKnuckle = flat(finger2, "mcp"), inFist = joint !== "pip" ? 1 : bentKnuckle === null ? 0 : ramp2(bentKnuckle, c.fist.knuckle.from, c.fist.knuckle.to);
  const best = clamp4(bend2, n2.low, n2.high), ours = c.moves && mayMove(`${finger2}.${joint}`, version) ? mix(model, moved(n2, model), inFist) : model;
  const fit = (v) => c.moves ? clamp4(v, n2.low, n2.high) : v;
  let value = fit(ours);
  const off = value - best;
  let low = Math.min(value, best - half + mix(Math.min(0, off), 0, inFist)), high = Math.max(value, best + half + mix(Math.max(0, off), 0, inFist)), from = source, own = false;
  const mine = corrections.find((k) => k.joint === joint && k.movement === movement && k.fingers.includes(`${side} ${finger2}`));
  const steep = mine ? 1 + mine.slope : 0, spare = c.steepest - steep;
  if (mine && steep > 0 && spare > 0) {
    const past = Math.max(0, mine.from_deg - raw, raw - mine.to_deg), theirs = raw + mine.offset_deg + mine.slope * raw;
    const give2 = (t, general, rate) => t + clamp4(general - t, -rate * past, rate * past);
    const met = give2(theirs, value, Math.min(steep, spare)), lowEnd = give2(theirs - mine.band_deg, low, spare), highEnd = give2(theirs + mine.band_deg, high, spare);
    own = past === 0 || met !== value || lowEnd !== low || highEnd !== high;
    if (own && Math.abs(met - theirs) <= Math.abs(met - value)) from = { name: `This person's goniometer readings (${mine.version})`, link: "", from: "therapist" };
    value = fit(met);
    low = Math.min(value, lowEnd);
    high = Math.max(value, highEnd);
    half = (high - low) / 2;
  }
  const farEnd = (m) => Math.abs(m.miss) + c.rough.reach * m.spread;
  const rough = value < n2.low || value > n2.high || (own ? half > c.rough.over : view !== "front" || hidden > 0 || mix(farEnd(n2.straight), farEnd(n2.bent), bent) > c.rough.over);
  const wide = half > c.cantTellOver, share2 = inside(study2.within, (movement === "extension" && bent < 0.5 ? n2.straight.spread : Math.max(n2.bent.spread, n2.straight.spread)) * gain, value - best);
  const sure = view === "front" && !wide && hidden === 0 && !own ? { share: share2, within: study2.within, words: words(share2, study2.within), from: "worked out from the study's average and spread" } : null;
  return { ...base, value, low: Math.min(value, Math.max(n2.low, low)), high: Math.max(value, Math.min(n2.high, high)), view, cantTell: wide || blind, caution: rough && !wide && !blind ? c.rough.words : "", sure, source: from };
}
function clinicalTotal(joints) {
  const first = joints[0], want = first?.finger === "thumb" ? ["ip", "mcp"] : ["dip", "mcp", "pip"];
  if (!first || [...joints.map((j) => j.joint)].sort().join() !== want.join()) return null;
  if (joints.some((j) => j.finger !== first.finger || j.movement !== first.movement || j.version !== first.version || j.cantTell || j.value === null || j.low === null || j.high === null)) return null;
  const sum = (k) => joints.reduce((s, j) => s + j[k], 0);
  return { value: sum("value"), low: sum("low"), high: sum("high"), cantTell: false, caution: joints.find((j) => j.caution)?.caution ?? "", enough: joints.every((j) => j.enough), version: first.version };
}

// core/hand-model/repeat.ts
var REPEAT_CODE = "1";
var T95 = [4.303, 3.182, 2.776, 2.571, 2.447, 2.365, 2.306, 2.262, 2.228, 2.201];
function handTries(range, side) {
  const limits = tune.repeat, moving = /* @__PURE__ */ new Map();
  for (const f of FINGERS) {
    const all = range.steady(side, f), c = all.map((q) => q.c), lo = share(c, 0.05), hi = share(c, 0.95);
    if (all.length >= FEWEST && lo !== null && hi !== null && hi - lo >= MOVED) moving.set(f, { lo, far: hi - lo, at: new Map(all.map((q) => [q.t, q])) });
  }
  const fingers = [...moving].filter(([f]) => f !== "thumb").map(([, m]) => m), runs = [];
  if (fingers.length < limits.fingers) return [];
  for (const { t } of range.of(side)) {
    const way = fingers.flatMap((m) => {
      const q = m.at.get(t);
      return q ? [(q.c - m.lo) / m.far] : [];
    });
    if (way.length < fingers.length) continue;
    const was = runs.at(-1), closed = Math.min(...way) > limits.closedAt ? true : Math.max(...way) < limits.openAt ? false : was?.closed;
    if (closed === void 0) continue;
    if (was?.closed === closed) was.times.push(t);
    else runs.push({ closed, times: [t] });
  }
  return runs.map(({ closed, times: times3 }) => ({ closed, near(finger2) {
    const m = moving.get(finger2), seen2 = m ? times3.flatMap((t) => m.at.get(t) ?? []) : [];
    if (!m || seen2.length < FEWEST) return [];
    const c = seen2.map((q) => q.c), best = closed ? Math.max(...c) : Math.min(...c);
    return seen2.filter((q) => closed ? q.c >= best - m.far * NEAR.closed : q.c <= best + m.far * NEAR.open);
  } }));
}
function repeatBand(values, printed2 = []) {
  const limits = tune.repeat, v = values.filter(Number.isFinite).slice(-T95.length - 2), n2 = v.length, version = `repeat-${REPEAT_CODE}`, t = T95[n2 - 3];
  if (t === void 0) return { low: null, high: null, tries: n2, note: "Needs 3 tries", version };
  const mean = v.reduce((a, b) => a + b, 0) / n2, spread3 = Math.sqrt(v.reduce((a, b) => a + (b - mean) ** 2, 0) / (n2 - 1)), reach = t * spread3 * Math.sqrt(1 + 1 / n2);
  const beside2 = printed2.filter(Number.isFinite), low = Math.floor(Math.min(mean - reach, ...v, ...beside2)), high = Math.ceil(Math.max(mean + reach, ...v, ...beside2));
  return high - low > 2 * limits.cantTellOver ? { low: null, high: null, tries: n2, note: "Tries too far apart", version } : { low, high, tries: n2, note: "", version };
}

// core/hand-model/joint-range.ts
var LINE = 48;
var upper = (a) => [...a].sort((x, y) => x - y)[a.length >> 1];
var reported = (finger2, joint, movement) => finger2 !== "thumb" && joint === "mcp" && movement === "flexion";
var pointsFor = (finger2, movement) => finger2 !== "thumb" && movement === "extension" ? "picture" : "3d";
function sessionOf(session, finger2, joint, now = (hand) => bendNow(hand, finger2, joint), good = (v) => possible(joint, v), keep = (v) => within(joint, v)) {
  const all = session.map(({ t, hand }) => [t, now(hand)]).filter(([, v2]) => Number.isFinite(v2)), v = all.map((q) => q[1]).filter(good), first = all[0], last = all.at(-1);
  if (!first || !last) return { p05_deg: null, p95_deg: null, readings: 0, skipped: all.length, seconds: null, line: null };
  const from = first[0], step = (last[0] - from) / LINE || 1, bins = Array.from({ length: LINE }, () => []);
  for (const [t, b] of all) bins[Math.min(LINE - 1, Math.floor((t - from) / step))]?.push(keep(b));
  return { p05_deg: share(v, 0.05), p95_deg: share(v, 0.95), readings: v.length, skipped: all.length - v.length, seconds: Math.round((last[0] - from) / 1e3), line: bins.map((b) => b.length ? Math.round(upper(b)) : "-").join(" ") };
}
var of = (hand, from, finger2, joint) => (from === "picture" ? hand.flat : hand.angles)?.[finger2]?.[joint];
var reading = (hand, from, finger2, joint) => {
  if (joint !== "total") return of(hand, from, finger2, joint);
  const v = rangeJoints(finger2).map((j) => within(j, of(hand, from, finger2, j)));
  return v.every(Number.isFinite) ? v.reduce((x, y) => x + y, 0) : NaN;
};
var forward = (hand, from, finger2, joint) => (joint === "total" ? rangeJoints(finger2) : [joint]).every((j) => {
  const v = of(hand, from, finger2, j);
  return !(v < 0) || possible(j, v);
});
function band(hands, side, finger2, joint, movement) {
  const none2 = { value_deg: null, band_low_deg: null, band_high_deg: null, band_caution: null };
  const parts = (joint === "total" ? rangeJoints(finger2) : [joint]).map((j) => clinicalHeld(hands.filter((h) => forward(h, "picture", finger2, j)), finger2, j, movement, { side }));
  const first = parts[0], got = joint === "total" ? clinicalTotal(parts) : first;
  if (parts.some((p) => p.source.from === "camera" || p.source.from === "model")) return { ...none2, band_view: null, band_enough: null, band_source: null, band_version: null };
  const about = { band_view: first.view, band_enough: parts.every((p) => p.enough), band_source: JSON.stringify(first.source), band_version: first.version };
  if (!got || got.cantTell || got.value === null || got.low === null || got.high === null) return { ...none2, ...about };
  return { value_deg: Math.round(got.value), band_low_deg: Math.floor(got.low), band_high_deg: Math.ceil(got.high), ...about, band_caution: got.caution || null };
}
var nothing = {};
function beside(hands, side, finger2, joint, movement) {
  const seen2 = hands.flatMap((h) => h.camera ? [h.camera] : []), v = seen2.map((h) => reading(h, pointsFor(finger2, movement), finger2, joint)).filter(Number.isFinite);
  if (v.length < FEWEST) return nothing;
  const { value_deg, band_low_deg, band_high_deg, band_source } = band(seen2, side, finger2, joint, movement);
  return { camera_bend_deg: Math.round(upper(v)), camera_value_deg: value_deg, camera_low_deg: band_low_deg, camera_high_deg: band_high_deg, camera_source: band_source };
}
var turnsOf = (range, side) => {
  const seen2 = /* @__PURE__ */ new Map();
  return handTries(range, side).map((q, i) => ({ closed: q.closed, of: (f) => {
    const key = f + i, was = seen2.get(key) ?? q.near(f);
    seen2.set(key, was);
    return was;
  } }));
};
var tryValues = (turns, finger2, joint, movement) => {
  const from = pointsFor(finger2, movement);
  return turns.filter((q) => q.closed === (movement === "flexion")).map((q) => q.of(finger2).map((f) => reading(f.hand, from, finger2, joint)).filter(Number.isFinite)).filter((v) => v.length >= FEWEST).map(upper);
};
var printed = (tries, bend2) => {
  const last = tries.slice(-3);
  return last.length ? Math.round(last.reduce((x, y) => x + y, 0) / last.length) : bend2;
};
function rangeRows(range, about, taken) {
  return ["Left", "Right"].flatMap((side) => {
    const all = range.of(side);
    if (all.length < FEWEST) return [];
    const near = upper(all.map((f) => f.hand.share)), square = upper(all.map((f) => f.hand.square)), turns = turnsOf(range, side);
    return FINGERS.flatMap((finger2) => {
      const kept2 = range.steady(side, finger2), seen2 = taken === "play" ? range.reach(side, finger2, kept2) : null, end = seen2 ?? range.ends(side, finger2, kept2);
      if (taken === "play" && !seen2) return [];
      return [...rangeJoints(finger2), "total"].flatMap((joint) => {
        const run = joint === "total" ? sessionOf(kept2, finger2, joint, (hand) => totalNow(hand, finger2), Number.isFinite, (v) => v) : sessionOf(kept2, finger2, joint);
        return ["extension", "flexion"].flatMap((movement) => {
          const who = { id: `${about.time}/${side}/${finger2}/${joint}/${movement}`, kind: "camera", side, finger: finger2, joint, movement, motion: "active" }, view = { palm_share: Math.round(near * 100) / 100, hand_view: square < 0.5 ? "side" : "palm", taken };
          if (seen2?.little) {
            const v2 = kept2.map((f) => joint === "total" ? totalNow(f.hand, finger2) : bendNow(f.hand, finger2, joint)).filter(Number.isFinite), at5 = share(v2, movement === "extension" ? 0.05 : 0.95);
            if (v2.length < FEWEST || at5 === null) return [];
            return [{
              ...who,
              bend_deg: at5,
              tries: "",
              trust: "rough",
              points: "mixed",
              other_deg: null,
              low_deg: at5,
              high_deg: at5,
              ...run,
              ...view,
              ...band(end[movement === "extension" ? "open" : "closed"].map((f) => f.hand), side, finger2, joint, movement),
              ...nothing,
              value_deg: null,
              band_low_deg: null,
              band_high_deg: null,
              band_caution: null,
              repeat_low_deg: null,
              repeat_high_deg: null,
              repeat_tries: 0,
              repeat_note: "Moved too little",
              repeat_version: repeatBand([]).version,
              little: true,
              ...about
            }];
          }
          const list = end[movement === "extension" ? "open" : "closed"], from = pointsFor(finger2, movement), rest = from === "3d" ? "picture" : "3d";
          const v = list.map((f) => reading(f.hand, from, finger2, joint)).filter(Number.isFinite), other = list.filter((f) => forward(f.hand, rest, finger2, joint)).map((f) => reading(f.hand, rest, finger2, joint)).filter(Number.isFinite);
          if (v.length < FEWEST) return [];
          const tries = range.visits(side, list).map((g2) => g2.map((f) => reading(f.hand, from, finger2, joint)).filter(Number.isFinite)).filter((g2) => g2.length >= FEWEST).map((g2) => Math.round(upper(g2))).slice(0, 12);
          const bend2 = Math.round(upper(v)), again = repeatBand(tryValues(turns, finger2, joint, movement), [bend2, printed(tries, bend2)]);
          return [{
            ...who,
            bend_deg: bend2,
            tries: tries.join(" "),
            trust: joint !== "total" && reported(finger2, joint, movement) ? null : "rough",
            points: from,
            other_deg: other.length ? Math.round(upper(other)) : null,
            low_deg: share(v, 0.05),
            high_deg: share(v, 0.95),
            ...run,
            ...view,
            ...band(list.map((f) => f.hand), side, finger2, joint, movement),
            ...beside(list.map((f) => f.hand), side, finger2, joint, movement),
            repeat_low_deg: again.low,
            repeat_high_deg: again.high,
            repeat_tries: again.tries,
            repeat_note: again.note || null,
            repeat_version: again.version,
            ...about
          }];
        });
      });
    });
  });
}

// core/hand-model/joint-bends.ts
var jointBends = (hand, options = {}) => FINGERS.flatMap((finger2) => (finger2 === "thumb" ? ["mcp", "ip"] : ["mcp", "pip", "dip"]).map((joint) => {
  if (hand.predicted) return { finger: finger2, joint, bend: hand.flat[finger2][joint] ?? null, low: null, high: null, cantTell: false, predicted: true };
  const { value, low, high, cantTell } = clinicalHeld([hand], finger2, joint, "flexion", options);
  return { finger: finger2, joint, bend: value, low, high, cantTell, predicted: false };
}));

// core/hand-model/goniometer.ts
var SIDES2 = ["Left", "Right"];
var PLAIN = { mcp: "knuckle", pip: "middle joint", dip: "end joint", ip: "end joint" };
var SHORT = { mcp: "MCP", pip: "PIP", dip: "DIP", ip: "IP" };
var cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
var BACK = -60;
var WRONG = 3;
var named = (finger2, joint) => ({ finger: finger2, joint, name: `${cap(finger2)} ${PLAIN[joint]}`, short: SHORT[joint] });
var HEAD = [
  "Date",
  "App",
  "Hand",
  "Finger",
  "Joint",
  "Short name",
  "Movement",
  "Degrees",
  "Best try",
  "Repeats today from",
  "Repeats today to",
  "Tries counted",
  "Goniometer guess",
  "Goniometer from",
  "Goniometer to",
  "Goniometer source",
  "Camera alone",
  "Camera: goniometer guess",
  "Camera: goniometer from",
  "Camera: goniometer to",
  "Camera: goniometer source",
  "Note",
  "About"
];
var ABOUT = "An estimate; not a diagnosis";
var UNSEEN = "Seen too little to judge";
var LITTLE = "This finger hardly moved: stiff or not tried";
var cell = (v) => {
  if (typeof v !== "string") return v === null ? "" : `${v}`;
  const flat = v.replace(/[\r\n\t]+/g, " "), safe = /^[=+\-@]/.test(flat) ? `'${flat}` : flat;
  return /[",]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
};
var two = (n2) => `${n2}`.padStart(2, "0");
var local = (time) => {
  const d = new Date(time);
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`;
};
var guess = (deg = null, low = null, high = null) => deg === null || low === null || high === null ? null : { deg, low, high };
var study = (source) => source ? JSON.parse(source).name : "";
function endOf(r) {
  if (!r) return null;
  const tries = r.tries.split(" ").filter(Boolean).map(Number), joint = r.joint, bent = r.movement === "flexion", all = [...tries, r.bend_deg];
  return {
    deg: printed(tries, r.bend_deg),
    furthest: bent ? Math.max(...all) : Math.min(...all),
    low: r.repeat_low_deg,
    high: r.repeat_high_deg,
    tries: r.repeat_tries,
    note: r.repeat_note ?? "",
    past: !all.every((v) => possible(joint, v)) || bent && (r.high_deg ?? 0) > furthest(joint),
    goniometer: guess(r.value_deg, r.band_low_deg, r.band_high_deg),
    source: study(r.band_source),
    ...r.camera_bend_deg === void 0 ? {} : { camera: { deg: r.camera_bend_deg, goniometer: guess(r.camera_value_deg, r.camera_low_deg, r.camera_high_deg), source: study(r.camera_source) } }
  };
}
function createGoniometer({ range } = {}) {
  const own = range ?? createPersonRange({ most: 9e3 });
  let now = [], heard = -Infinity;
  const wrong = (rows, side) => rows.filter((r) => r.side === side && r.joint === "total" && r.movement === "extension" && r.finger !== "thumb" && r.bend_deg < BACK).length >= WRONG;
  const every = (about) => {
    const rows = rangeRows(own, about, "play"), left = SIDES2.filter((side) => wrong(rows, side));
    return { rows: rows.filter((r) => !left.includes(r.side)), wrong: left };
  };
  const ranges = (rows, side) => FINGERS.flatMap((finger2) => rangeJoints(finger2).flatMap((joint) => {
    const at5 = (movement) => endOf(rows.find((r) => r.side === side && r.finger === finger2 && r.joint === joint && r.movement === movement)), straight = at5("extension"), bent = at5("flexion");
    return straight || bent ? [{ ...named(finger2, joint), straight, bent, arc: straight && bent ? bent.deg - straight.deg : null, little: rows.some((r) => r.side === side && r.finger === finger2 && r.joint === joint && "little" in r) }] : [];
  }));
  const listed = (rows, side, left) => {
    const known = ranges(rows, side);
    return known.length || left.includes(side) ? FINGERS.flatMap((finger2) => rangeJoints(finger2).map((joint) => known.find((j) => j.finger === finger2 && j.joint === joint) ?? { ...named(finger2, joint), straight: null, bent: null, arc: null, little: false })) : [];
  };
  return {
    /** Every hand in this picture. Only a hand the camera measured counts; a picture older than the last one changes nothing. */
    feed(t, hands) {
      own.feed(t, hands);
      if (t <= heard) return;
      heard = t;
      const seen2 = hands.filter((h) => h.predicted === false);
      now = SIDES2.flatMap((side) => {
        const mine = seen2.filter((h2) => h2.side === side), h = mine[0];
        if (!h || mine.length !== 1) return [];
        return [{ side, hand: h }];
      });
    },
    /** Every joint of each hand in the newest picture. */
    live: () => now.map(({ side, hand }) => {
      const whole4 = (h) => {
        const bars = jointBends(h);
        return (finger2, joint) => {
          const bar = bars.find((b) => b.finger === finger2 && b.joint === joint);
          return !bar || bar.cantTell || bar.bend === null || bar.low === null || bar.high === null ? null : { deg: Math.round(bar.bend), low: Math.floor(bar.low), high: Math.ceil(bar.high) };
        };
      };
      const own2 = whole4(hand), { camera } = hand, seen2 = camera ? whole4(camera) : null;
      return { side, t: heard, joints: FINGERS.flatMap((finger2) => rangeJoints(finger2).map((joint) => {
        const v = bendNow(hand, finger2, joint), deg = Number.isFinite(v) ? Math.round(v) : null, alone = camera ? bendNow({ ...hand, ...camera }, finger2, joint) : NaN;
        return {
          ...named(finger2, joint),
          from: seen2 ? "model" : "camera",
          deg,
          past: deg !== null && !possible(joint, deg),
          goniometer: own2(finger2, joint),
          ...seen2 ? { camera: { deg: Number.isFinite(alone) ? Math.round(alone) : null, goniometer: seen2(finger2, joint) } } : {}
        };
      })) };
    }),
    /** How many readings of this hand there are. */
    count: (side) => own.count(side),
    /** The range of each joint of this hand since the start. However little it moved. A joint that was seen too little to judge is not in it. */
    best: (side) => ranges(every({ time: "" }).rows, side),
    /** Joints of a hand that was used, but that were seen too little to have a range. */
    unseen: (side) => {
      const { rows, wrong: left } = every({ time: "" });
      return left.includes(side) || own.count(side) < FEWEST ? [] : FINGERS.flatMap((finger2) => rangeJoints(finger2).filter((joint) => !rows.some((r) => r.side === side && r.finger === finger2 && r.joint === joint)).map((joint) => named(finger2, joint)));
    },
    /** The lines the printed sheet is made from. */
    rows: (about) => every(about).rows,
    /** Hands left out because the camera could not tell left from right. */
    wrongName: () => every({ time: "" }).wrong,
    /** The same numbers as a CSV file, a line for each joint and movement of every hand that was seen. A joint with no number says why. */
    table({ time, app = "" }) {
      const { rows, wrong: left } = every({ time }), out = [];
      for (const side of SIDES2) for (const j of listed(rows, side, left)) for (const [movement, e] of [["Flexion", j.bent], ["Extension", j.straight]]) {
        const who = [local(time), app, side, cap(j.finger), cap(PLAIN[j.joint]), j.short, movement];
        if (!e) {
          out.push([...who, ...HEAD.slice(who.length, -2).map(() => null), left.includes(side) ? "Left out: the camera could not tell left from right" : UNSEEN, ABOUT]);
          continue;
        }
        const back = movement === "Extension", say = (v) => v === null ? null : back ? 0 - v : v, g2 = e.goniometer, c = e.camera, ends = (low, high) => back ? [say(high), say(low)] : [low, high];
        const note = [e.past ? "Further than this joint usually goes: check by hand" : "", j.little ? LITTLE : e.note, g2 ? "" : e.source ? "Goniometer guess: can not tell" : "Against a goniometer: not measured yet"].filter(Boolean).join(". ");
        out.push([
          ...who,
          say(e.deg),
          say(e.furthest),
          ...ends(e.low, e.high),
          e.tries,
          say(g2?.deg ?? null),
          ...ends(g2?.low ?? null, g2?.high ?? null),
          e.source,
          say(c?.deg ?? null),
          say(c?.goniometer?.deg ?? null),
          ...ends(c?.goniometer?.low ?? null, c?.goniometer?.high ?? null),
          c?.source ?? null,
          note,
          ABOUT
        ]);
      }
      return [HEAD, ...out].map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";
    },
    /** Forget every reading. */
    reset() {
      own.reset();
      now = [];
      heard = -Infinity;
    }
  };
}

// core/hand-model/same-hand.ts
var PALM2 = [0, 5, 9, 13, 17];
var KNUCKLES3 = [5, 9, 13, 17];
var at4 = (h, i) => h[i];
var gap2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
var dot6 = (a, b) => a.x * b.x + a.y * b.y;
var unit4 = ({ x, y }) => {
  const n2 = Math.hypot(x, y);
  return n2 ? { x: x / n2, y: y / n2 } : void 0;
};
function palm(hand) {
  const x = PALM2.reduce((sum, i) => sum + at4(hand, i).x, 0) / PALM2.length, y = PALM2.reduce((sum, i) => sum + at4(hand, i).y, 0) / PALM2.length;
  return { x, y, size: Math.hypot(at4(hand, 5).x - at4(hand, 0).x, at4(hand, 5).y - at4(hand, 0).y) };
}
function matchElapsedMs(elapsed, missedFrames, returnFrameMs) {
  if (returnFrameMs === void 0 || missedFrames === 0) return elapsed;
  return missedFrames === 1 ? Math.min(elapsed, returnFrameMs) : 0;
}
function matchesHandReturn(last, next, missedFrames, returnFrameMs, reach) {
  return returnFrameMs === void 0 || missedFrames < 2 || last.every((p, i) => gap2(at4(next, i), p) <= reach);
}
function matchesMovingReturn(last, next, velocity, elapsed, frameMs, slack) {
  const speedSquared = velocity ? velocity.x ** 2 + velocity.y ** 2 : 0;
  if (!velocity || speedSquared === 0) return false;
  const wristX = at4(next, 0).x - at4(last, 0).x, wristY = at4(next, 0).y - at4(last, 0).y, along = (wristX * velocity.x + wristY * velocity.y) / speedSquared;
  const ahead = Math.min(elapsed, 2 * frameMs, Math.max(frameMs, along)), dx = velocity.x * ahead, dy = velocity.y * ahead;
  return last.every((p, i) => Math.hypot(at4(next, i).x - p.x - dx, at4(next, i).y - p.y - dy) <= slack);
}
function continuesStroke(last, hand, t, aspect, safety, far2) {
  const limit = tune.stroke, a = last.hand, bends2 = KNUCKLES3.map((k) => [fingerBend(a, k, aspect), fingerBend(hand, k, aspect)]);
  const [index, ...outer] = bends2;
  if (!(Math.max(...index) <= limit.indexMax) || !outer.every((b) => Math.min(...b) >= limit.outerMin) || Math.abs(index[0] - index[1]) > limit.indexChangeMax || outer.filter(([x, y]) => Math.abs(x - y) <= limit.outerChangeMax).length < 2) return false;
  const p = palm(hand), q = last.palm, ratio = p.size / q.size;
  if (!(ratio >= limit.sizeMin && ratio <= limit.sizeMax)) return false;
  const dt = t - last.t, v = last.strokeVelocity, dx = p.x - q.x, dy = p.y - q.y, size4 = Math.max(q.size, p.size), dist = Math.hypot(dx, dy);
  if (Math.hypot(at4(hand, 8).x - at4(a, 8).x, (at4(hand, 8).y - at4(a, 8).y) / aspect) > safety.maxContactCameraWidthsPerSecond * dt / 1e3 || dist > limit.jumpHandSizes * size4 || ![0, 5, 8, 9, 13, 17].every((k) => Math.hypot(at4(hand, k).x - at4(a, k).x - dx, at4(hand, k).y - at4(a, k).y - dy) <= limit.shapeSlack * size4)) return false;
  const horizon = Math.min(dt, limit.carryMs), residual = Math.hypot(dx - v.x * horizon, dy - v.y * horizon);
  return far2 ? residual <= safety.matchSlackHandSizes * size4 && residual < dist * limit.farShare : dist <= size4 || residual <= size4 && dx * v.x + dy * v.y > 0;
}
var JUMP = {
  palmsPerSecond2: 110,
  leastPalms: 1,
  restShare: 0.35,
  /** Two readings further apart than this: a hand has time enough to go and stop. */
  watchMs: 220
};
function strokeJump(last, now, t, aspect) {
  const y = 1 / aspect, a = at4(last.hand, 0), b = at4(last.hand, 5), size4 = Math.max(Math.hypot(b.x - a.x, (b.y - a.y) * y), 1e-6), dt = t - last.t, v = last.strokeVelocity ?? { x: 0, y: 0 };
  const from = (p, ms) => Math.hypot(now.x - p.x - v.x * ms, (now.y - p.y - v.y * ms) * y) / size4;
  if (!(dt > 0)) return "same";
  if (!last.jump) return from(last.palm, dt) <= Math.max(JUMP.leastPalms, JUMP.palmsPerSecond2 * (dt / 1e3) ** 2) ? "same" : "wait";
  const far2 = from(last.palm, 0), still = JUMP.restShare * far2;
  return far2 > JUMP.leastPalms && from(last.jump.palm, 0) <= still && Math.hypot(v.x, v.y * y) * (last.jump.t - last.t) / size4 <= still ? "other" : "same";
}
var mostlyOpen = (hand, aspect) => {
  const out = (k) => fingerBend(hand, k, aspect) <= tune.shapes.nearlyStraight;
  return out(5) && [9, 13, 17].filter(out).length >= 2;
};
function describePalm(hand) {
  const centre = PALM2.reduce((sum, i) => ({ x: sum.x + at4(hand, i).x / PALM2.length, y: sum.y + at4(hand, i).y / PALM2.length }), { x: 0, y: 0 });
  return {
    hand,
    centre,
    size: Math.max(gap2(at4(hand, 0), at4(hand, 5)), 1e-6),
    direction: unit4({ x: at4(hand, 17).x - at4(hand, 5).x, y: at4(hand, 17).y - at4(hand, 5).y }),
    forward: unit4({ x: centre.x - at4(hand, 0).x, y: centre.y - at4(hand, 0).y })
  };
}
var palmJoint = ({ hand, size: size4 }, axis, i) => {
  const w = at4(hand, 0), j = at4(hand, i), off = { x: j.x - w.x, y: j.y - w.y };
  return { along: dot6(off, axis) / size4, across: (off.y * axis.x - off.x * axis.y) / size4, depth: ((j.z ?? 0) - (w.z ?? 0)) / size4 };
};
function reversedPalm(a, b, minimumCosine) {
  const axisA = a.forward, axisB = b.forward;
  if (!a.direction || !b.direction || !axisA || !axisB || dot6(a.direction, b.direction) > minimumCosine || dot6(axisA, axisB) < -minimumCosine) return false;
  const slack = Math.sqrt(2 + 2 * minimumCosine);
  return [1, 2, ...KNUCKLES3].every((i) => {
    const u = palmJoint(a, axisA, i), v = palmJoint(b, axisB, i);
    return Math.hypot(u.along - v.along, u.across + v.across, u.depth - v.depth) <= slack;
  });
}

// core/hand-model/bone-hold.ts
var FINGERS4 = [1, 5, 9, 13, 17];
var NAMES = ["thumb", "index", "middle", "ring", "little"];
var KNUCKLES4 = [5, 9, 13, 17];
var whole = (hand) => hand.length === 21 && hand.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
var shorter = (hand, shares) => hand.map((p, i) => {
  const finger2 = FINGERS4.findIndex((first) => i > first && i < first + 4), share2 = shares[finger2] ?? 1, base = hand[FINGERS4[finger2] ?? 0];
  if (share2 === 1) return p;
  const to = (a, b) => a + (b - a) * share2;
  return { ...p, x: to(base.x, p.x), y: to(base.y, p.y), ...p.z === void 0 ? {} : { z: to(base.z ?? 0, p.z) } };
});
function createBoneHold() {
  let known = /* @__PURE__ */ new Map(), previous = known;
  function shares(name, t, aspect, hand) {
    const { usual, over: over2, most, longest, shortest, learnPerS, rememberMs } = tune.bones;
    const far2 = (a, b, deep) => {
      const p = hand[a], q = hand[b];
      return Math.hypot((p.x - q.x) * aspect, p.y - q.y, deep * ((p.z ?? 0) - (q.z ?? 0)) * aspect);
    };
    const kept2 = known.get(name);
    const mine = !kept2 || t < kept2.last || t - kept2.last > rememberMs ? { looks: [], own: FINGERS4.map(() => 1), last: t } : kept2;
    const passed = (t - mine.last) / 1e3, learned = [...mine.own];
    const before = mine.looks.filter((look) => t - look.t <= rememberMs), palmNow = KNUCKLES4.reduce((sum, k) => sum + far2(0, k, 1), 0) / KNUCKLES4.length;
    const seenTwice = (sizes) => {
      const [first = 0, second = first] = [...sizes].sort((a, b) => b - a);
      return second;
    };
    const palm2 = Math.max(palmNow, seenTwice(before.map((look) => look.palm))), best = FINGERS4.map((_, i) => seenTwice(before.map((look) => look.fingers[i])));
    const long = FINGERS4.map((k, i) => (far2(k, k + 1, 0) + far2(k + 1, k + 2, 0) + far2(k + 2, k + 3, 0)) / usual[NAMES[i]]);
    const keep = long.map((length2, i) => {
      const others = long.map((now, k) => Math.max(now, best[k])).filter((_, k) => k !== i && k > 0).sort((a, b) => b - a)[1] ?? 0, size4 = Math.max(palm2, others);
      if (!(size4 > 0)) return 1;
      const ratio = length2 / size4, own = mine.own[i], limit = Math.max(Math.min(most, own * over2) * size4, best[i]);
      if (ratio <= most) learned[i] = Math.min(longest, Math.max(shortest, own + learnPerS * passed * (ratio > own ? 0.95 : -0.05)));
      return length2 > limit ? limit / length2 : 1;
    });
    known.set(name, { looks: [...before, { t, palm: palmNow, fingers: long.map((length2, i) => length2 * keep[i]) }], own: learned, last: t });
    return keep;
  }
  const hold = (frame3) => {
    previous = known;
    known = new Map(known);
    const { t, hands, imageSize, handedness, worldLandmarks } = frame3, aspect = imageSize ? imageSize.width / imageSize.height : 16 / 9;
    if (!hands) return frame3;
    const names = hands.map((_, i) => String(handedness?.[i] ?? ""));
    const keep = hands.map((hand, i) => {
      const name = names[i];
      return whole(hand) ? shares(names.indexOf(name) === i ? name : `${name} ${i}`, t, aspect, hand) : FINGERS4.map(() => 1);
    });
    if (keep.every((hand) => hand.every((share2) => share2 === 1))) return frame3;
    return {
      ...frame3,
      hands: hands.map((hand, i) => shorter(hand, keep[i])),
      ...worldLandmarks ? { worldLandmarks: worldLandmarks.map((world, i) => world?.length === 21 ? shorter(world, keep[i]) : world) } : {}
    };
  };
  return Object.assign(hold, { undo: () => {
    known = previous;
  } });
}

// core/hand-model/ruler.ts
var PALM3 = [0, 5, 9, 13, 17];
var RULER = { settle: 5, followMs: 200, mostPerS: 3, leastShare: 0.35, forgetMs: 1500 };
var middle5 = (a) => [...a].sort((x, y) => x - y)[a.length >> 1];
var spread2 = (p, deep) => {
  const mid = [0, 1, 2].map((k) => p.reduce((s, q) => s + q[k], 0) / p.length);
  return Math.sqrt(p.reduce((s, q) => s + (q[0] - mid[0]) ** 2 + (q[1] - mid[1]) ** 2 + (deep ? (q[2] - mid[2]) ** 2 : 0), 0));
};
var finite2 = (p) => !!p && [p.x, p.y, p.z ?? 0].every(Number.isFinite);
function readPalm(image, world, aspect, cut = false) {
  const all = PALM3.map((i) => image[i]);
  if (!all.every(finite2)) return null;
  const seen2 = all.map((p) => [p.x * aspect, p.y, (p.z ?? 0) * aspect]), solid = PALM3.map((i) => world?.[i]);
  const body = solid.every(finite2) ? solid.map((p) => [p.x, p.y, p.z ?? 0]) : seen2;
  const inside2 = all.map((p) => p.x >= 0 && p.x <= 1 && p.y >= 0 && p.y <= 1 || cut), there = (p) => p.filter((_, k) => inside2[k]);
  if (inside2.filter(Boolean).length < PALM3.length - 1) return null;
  const facing = spread2(there(body), false), whole4 = spread2(there(body), true), [wrist, ...knuckles] = body;
  const palm2 = knuckles.reduce((s, k) => s + Math.hypot(k[0] - wrist[0], k[1] - wrist[1], k[2] - wrist[2]), 0) / knuckles.length;
  const length2 = spread2(there(seen2), false) * palm2 / facing;
  return facing > 0 && Number.isFinite(length2) && length2 > 0 ? { length: length2, share: facing / whole4 } : null;
}
function createHandRuler(settings = {}) {
  const { settle: settle2, followMs, mostPerS, leastShare, forgetMs } = { ...RULER, ...settings };
  const hands = /* @__PURE__ */ new Map();
  return {
    measure(id, t, image, world, aspect) {
      let hand = hands.get(id);
      if (!hand || t < hand.t || t - hand.t > forgetMs) hands.set(id, hand = { t, size: null, last: [] });
      const seen2 = readPalm(image, world, aspect), dt = t - hand.t;
      if (!seen2 || seen2.share < leastShare) return hand.size;
      hand.t = t;
      hand.last.push(seen2.length);
      if (hand.size === null) {
        if (hand.last.length >= settle2) hand.size = middle5(hand.last);
      } else {
        hand.last = hand.last.slice(-3);
        const most = mostPerS * dt / 1e3, step = Math.log(middle5(hand.last) / hand.size) * (1 - Math.exp(-dt / followMs));
        hand.size *= Math.exp(Math.min(most, Math.max(-most, step)));
      }
      return hand.size;
    },
    keep(t) {
      for (const [id, hand] of hands) if (t - hand.t > forgetMs) hands.delete(id);
    },
    clear() {
      hands.clear();
    }
  };
}

// core/hand-model/end-at-rest.ts
var UNFOLDING = -3;
var far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function endAtRest({ stillPx, stepPx, restMs, leastMs, waitMs }) {
  if (![stillPx, stepPx, restMs, leastMs, waitMs].every((n2) => Number.isFinite(n2) && n2 >= 0)) throw new Error("the limits of a rest must be finite and nonnegative");
  const pressed = /* @__PURE__ */ new Map();
  let screen = (at5) => at5;
  const rested = (press) => press.seen.at(-1).t - press.seen[0].t >= restMs;
  function steps(press, now) {
    const last = press.seen.at(-1), step = far(last, now);
    if (step > stillPx && step <= stepPx && rested(press)) return true;
    press.seen = [...press.seen.slice(press.seen.map((p) => far(p, now) > stillPx).lastIndexOf(true) + 1), now];
    while (press.seen.length > 2 && now.t - press.seen[1].t >= restMs) press.seen.shift();
    return false;
  }
  function end(press, event) {
    const small = (press.kept || rested(press)) && far(press.seen.at(-1), screen(event)) <= stepPx;
    return small ? { ...event, x: press.told.x, y: press.told.y } : event;
  }
  function look(events, { t, pixel, bendRates }) {
    screen = pixel;
    const out = [], moved2 = /* @__PURE__ */ new Set();
    for (const event of events) {
      const id = event.pointerId ?? 1, press = pressed.get(id), now = { ...pixel(event), t };
      moved2.add(id);
      if (event.type === "pointerdown") pressed.set(id, { told: event, seen: [now], kept: void 0 });
      else if (press && event.type !== "pointermove") {
        pressed.delete(id);
        out.push(end(press, event));
        continue;
      } else if (press) {
        const { kept: kept2 } = press;
        if (kept2 && far(press.seen.at(-1), now) <= stepPx) {
          press.kept = { event, since: kept2.since };
          moved2.delete(id);
          continue;
        }
        if (kept2) {
          press.kept = void 0;
          press.seen = [now];
        } else if (steps(press, now)) {
          press.kept = { event, since: t };
          continue;
        }
        press.told = event;
      }
      out.push(event);
    }
    for (const [id, press] of pressed) {
      const rate = bendRates.get(id), { kept: kept2 } = press;
      if (moved2.has(id) || rate === void 0) continue;
      if (!kept2) steps(press, { ...press.seen.at(-1), t });
      else if (t - kept2.since >= (rate < UNFOLDING ? waitMs : leastMs)) {
        press.kept = void 0;
        press.told = kept2.event;
        press.seen = [{ ...pixel(kept2.event), t }];
        out.push(kept2.event);
      }
    }
    return out;
  }
  function finish(events) {
    return events.map((event) => {
      const id = event.pointerId ?? 1, press = pressed.get(id);
      pressed.delete(id);
      return press ? end(press, event) : event;
    });
  }
  return { look, finish };
}

// core/hand-model/hand-speed.ts
var PALM4 = [0, 5, 9, 13, 17];
var SPEED = { start: 0.7, stop: 0.35, readings: 2, restMs: 120, creep: 0.3, alpha: 0.35, forgetMs: 300 };
function together(steps) {
  const x = steps.reduce((s, p) => s + p.x, 0), y = steps.reduce((s, p) => s + p.y, 0), n2 = Math.hypot(x, y);
  return n2 > 0 ? Math.max(0, Math.min(...steps.map((p) => (p.x * x + p.y * y) / n2))) : 0;
}
function createHandSpeed(settings = {}) {
  const { start, stop, readings, restMs, creep, alpha, forgetMs } = { ...SPEED, ...settings }, hands = /* @__PURE__ */ new Map();
  return {
    /** `size` is the palm's length from the hand ruler, in picture heights. Null while the hand is new or can't be read. */
    measure(id, t, image, aspect, size4) {
      const seen2 = PALM4.map((i) => image[i]);
      if (!seen2.every((p) => !!p && Number.isFinite(p.x) && Number.isFinite(p.y)) || !Number.isFinite(t)) return null;
      const palm2 = seen2.map((p) => ({ x: p.x * aspect, y: p.y }));
      let hand = hands.get(id);
      if (!hand || t < hand.t || t - hand.t > forgetMs) {
        const one = () => desp({ alpha, brake: false });
        hands.set(id, hand = { t, points: PALM4.map(one), size: one(), rested: palm2, fast: 0, slowSince: null, moving: false });
      }
      const again = t === hand.t, speeds = palm2.map((point, i) => hand.points[i].update({ t, point }));
      hand.t = t;
      if (!size4 || !(size4 > 0)) {
        hand.rested = palm2;
        return null;
      }
      const across = together(speeds.map((s) => ({ x: s.vx, y: s.vy }))) / size4;
      const toward = hand.size.update({ t, point: { x: Math.log(size4), y: 0 } }).vx;
      if (!again) {
        hand.fast = across >= 2 * start ? readings : across >= start ? hand.fast + 1 : 0;
        if (!hand.moving) {
          const crept = together(palm2.map((p, i) => ({ x: p.x - hand.rested[i].x, y: p.y - hand.rested[i].y }))) / size4;
          if (hand.fast >= readings || crept >= creep) {
            hand.moving = true;
            hand.slowSince = null;
          }
        } else if (across >= stop) hand.slowSince = null;
        else if (t - (hand.slowSince ??= t) >= restMs) {
          hand.moving = false;
          hand.rested = palm2;
        }
      }
      return { across, toward, moving: hand.moving };
    },
    keep(t) {
      for (const [id, hand] of hands) if (t - hand.t > forgetMs) hands.delete(id);
    },
    clear() {
      hands.clear();
    }
  };
}

// core/hand-model/active-zone.ts
var between2 = (v, low, high) => Math.min(high, Math.max(low, v));
var MEASURED_AT = 0.8;
function usedPart(zone, reach) {
  const { size: size4 } = zone, spare = 1 - size4;
  const left = spare * zone.x, top = spare * zone.y;
  if (!reach || size4 >= 1) return { left, top, width: size4, height: size4 };
  const share2 = between2(spare / (1 - MEASURED_AT), 0, 1);
  const cut = (start, middle8, before, after) => middle8 ? [Math.max(start, before * share2), Math.min(start + size4, 1 - after * share2)] : [start, start + size4];
  const [l, r] = cut(left, zone.x === 0.5, reach.side, reach.side);
  const [t, b] = cut(top, zone.y === 0.5, reach.top, reach.bottom);
  const more = Math.min(1, size4 / MEASURED_AT), beyond = { top: reach.top * more, side: reach.side * more, bottom: reach.bottom * more };
  return { left: l, top: t, width: r - l, height: b - t, beyond };
}
var ZOOM = { mostShare: 0.7, around: 0.1, keepMs: 500, findsShare: 0.06 };
var PALM5 = [0, 5, 9, 13, 17];
var FULL = { left: 0, top: 0, width: 1, height: 1 };
function inWholePicture(points, part) {
  return points.map((p) => ({ ...p, x: part.left + p.x * part.width, y: part.top + p.y * part.height, z: (p.z ?? 0) * part.width }));
}
function createZoom(settings = ZOOM) {
  let part = FULL, zoneKey = "", following = false, lastSeen = -Infinity;
  const same = (a, b) => a.left === b.left && a.top === b.top && a.width === b.width && a.height === b.height;
  function around(zone) {
    const dx = zone.width * settings.around, dy = zone.height * settings.around;
    const left = between2(zone.left - dx, 0, 1), top = between2(zone.top - dy, 0, 1);
    return { left, top, width: between2(zone.left + zone.width + dx, 0, 1) - left, height: between2(zone.top + zone.height + dy, 0, 1) - top };
  }
  return {
    /** The part to show the tracker now. */
    next(t, zone) {
      const key = zone ? [zone.left, zone.top, zone.width, zone.height].join() : "";
      if (key !== zoneKey) {
        zoneKey = key;
        part = FULL;
        following = false;
        lastSeen = -Infinity;
      }
      if (!zone || Math.max(zone.width, zone.height) > settings.mostShare) return part = FULL;
      if (following || t - lastSeen < settings.keepMs) return part;
      return part = same(part, FULL) ? around(zone) : FULL;
    },
    /** What the tracker found there, already as places in the whole picture. `aspect` is that picture's width over its height. */
    found(t, zone, hands, aspect) {
      const box = zone ? around(zone) : FULL;
      const inZone = hands.filter((hand) => {
        const palm2 = hand.filter((_, i) => PALM5.includes(i));
        const x = palm2.reduce((s, p) => s + p.x, 0) / palm2.length, y = palm2.reduce((s, p) => s + p.y, 0) / palm2.length;
        return x >= box.left && x <= box.left + box.width && y >= box.top && y <= box.top + box.height;
      });
      following = inZone.length > 0;
      if (!following) return;
      lastSeen = t;
      if (same(part, FULL)) return;
      const cut = inZone.some((hand) => {
        const [wrist, middle8] = [hand[0], hand[9]];
        if (!wrist || !middle8) return false;
        const wide = Math.hypot(middle8.x - wrist.x, (middle8.y - wrist.y) / aspect);
        const past = (v, low, high) => low > 0 && v < low || high < 1 && v > high;
        return wide >= settings.findsShare && hand.some((p) => past(p.x, part.left, part.left + part.width) || past(p.y, part.top, part.top + part.height));
      });
      if (cut) part = FULL;
    }
  };
}

// core/hand-model/solver.ts
var DEG2 = 180 / Math.PI;
var g = (a, i) => a[i];
var dot7 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var sub5 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var add5 = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]];
var cross5 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var size2 = (a) => Math.sqrt(dot7(a, a));
var unit5 = (a) => {
  const n2 = size2(a) || 1;
  return [a[0] / n2, a[1] / n2, a[2] / n2];
};
var at32 = (a, i) => [g(a, 3 * i), g(a, 3 * i + 1), g(a, 3 * i + 2)];
var times = (m, v) => [g(m, 0) * v[0] + g(m, 1) * v[1] + g(m, 2) * v[2], g(m, 3) * v[0] + g(m, 4) * v[1] + g(m, 5) * v[2], g(m, 6) * v[0] + g(m, 7) * v[1] + g(m, 8) * v[2]];
function mul3(a, b) {
  const r = new Float64Array(9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r[3 * i + j] = g(a, 3 * i) * g(b, j) + g(a, 3 * i + 1) * g(b, 3 + j) + g(a, 3 * i + 2) * g(b, 6 + j);
  return r;
}
function spin(k, a) {
  const c = Math.cos(a), s = Math.sin(a), t = 1 - c, [x, y, z] = k;
  return Float64Array.of(t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c);
}
function turnInto(out, m, k, a) {
  const c = Math.cos(a), s = Math.sin(a), t = 1 - c, x = k[0], y = k[1], z = k[2];
  const xx = t * x * x + c, xy = t * x * y - s * z, xz = t * x * z + s * y, yx = t * x * y + s * z, yy = t * y * y + c, yz = t * y * z - s * x, zx = t * x * z - s * y, zy = t * y * z + s * x, zz = t * z * z + c;
  for (let i = 0; i < 9; i += 3) {
    const u = g(m, i), v = g(m, i + 1), w = g(m, i + 2);
    out[i] = u * xx + v * yx + w * zx;
    out[i + 1] = u * xy + v * yy + w * zy;
    out[i + 2] = u * xz + v * yz + w * zz;
  }
}
function frame2(a, b, c) {
  const x = unit5(sub5(b, a)), z = unit5(cross5(x, sub5(c, a))), y = cross5(z, x);
  return Float64Array.of(x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]);
}
var flip = (m) => Float64Array.of(g(m, 0), g(m, 3), g(m, 6), g(m, 1), g(m, 4), g(m, 7), g(m, 2), g(m, 5), g(m, 8));
function solveInPlace(m, b, n2) {
  for (let j = 0; j < n2; j++) {
    const rj = j * n2;
    for (let i = j; i < n2; i++) {
      const ri = i * n2;
      let s = g(m, ri + j);
      for (let k = 0; k < j; k++) s -= g(m, ri + k) * g(m, rj + k);
      if (i === j) {
        if (!(s > 1e-12)) return false;
        m[rj + j] = Math.sqrt(s);
      } else m[ri + j] = s / g(m, rj + j);
    }
  }
  for (let i = 0; i < n2; i++) {
    let s = g(b, i);
    for (let k = 0; k < i; k++) s -= g(m, i * n2 + k) * g(b, k);
    b[i] = s / g(m, i * n2 + i);
  }
  for (let i = n2 - 1; i >= 0; i--) {
    let s = g(b, i);
    for (let k = i + 1; k < n2; k++) s -= g(m, k * n2 + i) * g(b, k);
    b[i] = s / g(m, i * n2 + i);
  }
  return true;
}
var PLACE = 7;
var STEPS = 25;
function createBody(skeleton, rest) {
  const { joints, root } = skeleton, count = rest.length, r = (i) => rest[i];
  const index = new Map(joints.map((j, i) => [j.name, i]));
  const parent = joints.map((j) => {
    const i = j.parent === null ? -1 : index.get(j.parent) ?? -2;
    if (i < -1) throw new Error("unknown parent " + j.parent);
    return i;
  });
  if (parent.some((p, i) => p >= i)) throw new Error("a joint must come after the one it hangs from");
  const owner = new Int16Array(count).fill(-2);
  for (const p of skeleton.rigid) owner[p] = -1;
  joints.forEach((j, i) => {
    owner[j.end] = i;
  });
  if (owner.some((o) => o === -2)) throw new Error("a point belongs to no bone");
  const first = [], dofs = joints.flatMap((j, i) => {
    first[i] = first.length ? g(first, i - 1) + joints[i - 1].dofs.length : 0;
    const along = unit5(sub5(r(j.end), r(j.pivot)));
    const lean = j.toward === void 0 ? unit5(j.front) : unit5(add5(unit5(j.front), unit5(sub5(r(j.toward), r(j.pivot)))));
    const front = unit5(add5(lean, along, -dot7(lean, along))), axes = { bend: cross5(along, front), spread: front, twist: along };
    return j.dofs.map((d) => ({ joint: i, key: j.name + "." + d.name, axis: axes[d.about], low: d.min / DEG2, high: d.max / DEG2, pull: d.rest ? DEG2 / d.rest : 0 }));
  });
  const ties = (skeleton.links ?? []).map((l) => {
    if (!(l.spread > 0)) throw new Error("a link needs a spread above zero");
    return { rest: l.rest / DEG2, pull: DEG2 / l.spread, terms: l.terms.map(([name, share2]) => {
      const k = dofs.findIndex((d) => d.key === name);
      if (k < 0) throw new Error("unknown angle in a link: " + name);
      return [k, share2];
    }) };
  });
  const n2 = PLACE + dofs.length, dofAt = (k) => dofs[k];
  const uses = Array.from({ length: count }, (_, p) => {
    const list = Array.from({ length: PLACE }, (_2, i) => i);
    for (let j = g(owner, p); j >= 0; j = g(parent, j)) dofs.forEach((d, k) => {
      if (d.joint === j) list.push(PLACE + k);
    });
    return list.sort((a, b) => a - b);
  });
  const [f0, f1, f2] = skeleton.face, restFace = flip(frame2(r(f0), r(f1), r(f2)));
  const bones2 = joints.map((j) => sub5(r(j.end), r(j.pivot))), sides = skeleton.rigid.map((p) => sub5(r(p), r(root))), turns = joints.map(() => new Float64Array(9));
  function forward2(pose, out, axes, pivots) {
    const by = pose.scale;
    const put = (p, x, y, z, m, v) => {
      out[3 * p] = x + by * (g(m, 0) * v[0] + g(m, 1) * v[1] + g(m, 2) * v[2]);
      out[3 * p + 1] = y + by * (g(m, 3) * v[0] + g(m, 4) * v[1] + g(m, 5) * v[2]);
      out[3 * p + 2] = z + by * (g(m, 6) * v[0] + g(m, 7) * v[1] + g(m, 8) * v[2]);
    };
    for (let i = 0; i < sides.length; i++) put(g(skeleton.rigid, i), g(pose.move, 0), g(pose.move, 1), g(pose.move, 2), pose.turn, sides[i]);
    for (let i = 0; i < joints.length; i++) {
      const j = joints[i], up = g(parent, i), m = turns[i], x = g(out, 3 * j.pivot), y = g(out, 3 * j.pivot + 1), z = g(out, 3 * j.pivot + 2);
      m.set(up < 0 ? pose.turn : turns[up]);
      for (let k = g(first, i), end = k + j.dofs.length; k < end; k++) {
        const axis = dofAt(k).axis;
        if (axes && pivots) {
          for (let c = 0; c < 3; c++) axes[3 * k + c] = g(m, 3 * c) * axis[0] + g(m, 3 * c + 1) * axis[1] + g(m, 3 * c + 2) * axis[2];
          pivots[3 * k] = x;
          pivots[3 * k + 1] = y;
          pivots[3 * k + 2] = z;
        }
        turnInto(m, m, axis, g(pose.q, k));
      }
      put(j.end, x, y, z, m, bones2[i]);
    }
  }
  function aim(seen2) {
    const s = (i) => seen2[i], turn2 = mul3(frame2(s(f0), s(f1), s(f2)), restFace);
    let far2 = 0, near = 0;
    for (const p of skeleton.rigid) {
      far2 += size2(sub5(s(p), s(root)));
      near += size2(sub5(r(p), r(root)));
    }
    const q = new Float64Array(dofs.length), turns2 = [];
    joints.forEach((j, i) => {
      const up = g(parent, i);
      let m = up < 0 ? turn2 : turns2[up];
      const want = unit5(sub5(s(j.end), s(j.pivot))), along = unit5(sub5(r(j.end), r(j.pivot)));
      j.dofs.forEach((_, d) => {
        const k = g(first, i) + d, t = dofAt(k), a = times(m, t.axis), u = times(m, along);
        const au = dot7(a, u), aw = dot7(a, want), y = dot7(a, cross5(u, want)), x = dot7(u, want) - au * aw;
        const angle2 = Math.hypot(x, y) > 0.1 ? Math.atan2(y, x) : 0;
        q[k] = Math.min(t.high, Math.max(t.low, angle2));
        m = mul3(m, spin(t.axis, g(q, k)));
      });
      turns2[i] = m;
    });
    return { turn: turn2, move: Float64Array.from(s(root)), scale: near > 0 && far2 > 0 ? far2 / near : 1, q };
  }
  function descend(start, seen2, weight, was, hold, stray, sure) {
    const axes = new Float64Array(3 * dofs.length), pivots = new Float64Array(3 * dofs.length), H = new Float64Array(n2 * n2), M = new Float64Array(n2 * n2), G = new Float64Array(n2), step = new Float64Array(n2);
    const col = new Float64Array(3 * n2), held2 = new Uint8Array(n2);
    const costOf = (pose2, points2) => {
      let c = 0;
      for (let p = 0; p < count; p++) {
        const s = seen2[p];
        let far2 = 0;
        for (let k = 0; k < 3; k++) {
          const e = (g(points2, 3 * p + k) - s[k]) * weight[k];
          far2 += e * e;
        }
        far2 *= sure ? g(sure, p) : 1;
        c += stray ? stray * stray * Math.log1p(far2 / (stray * stray)) : far2;
      }
      for (const t of ties) {
        let e = -t.rest;
        for (const [k, share2] of t.terms) e += share2 * g(pose2.q, k);
        e *= t.pull;
        c += e * e;
      }
      for (let k = 0; k < dofs.length; k++) {
        const e = g(pose2.q, k) * dofAt(k).pull;
        c += e * e;
        if (was) {
          const h = (g(pose2.q, k) - g(was, k)) * hold;
          c += h * h;
        }
      }
      return c;
    };
    col[9] = weight[0];
    col[13] = weight[1];
    col[17] = weight[2];
    let pose = start, points = new Float64Array(3 * count), damp = 1e-3;
    forward2(pose, points, axes, pivots);
    let cost = costOf(pose, points);
    for (let round = 0; round < STEPS; round++) {
      H.fill(0);
      G.fill(0);
      const hx = g(pose.move, 0), hy = g(pose.move, 1), hz = g(pose.move, 2), wx = weight[0], wy = weight[1], wz = weight[2];
      for (let p = 0; p < count; p++) {
        const x = g(points, 3 * p), y = g(points, 3 * p + 1), z = g(points, 3 * p + 2), s = seen2[p], dx = x - hx, dy = y - hy, dz = z - hz, used = uses[p];
        const set = (i, a, b, c) => {
          col[3 * i] = a * wx;
          col[3 * i + 1] = b * wy;
          col[3 * i + 2] = c * wz;
        };
        set(0, 0, -dz, dy);
        set(1, dz, 0, -dx);
        set(2, -dy, dx, 0);
        set(6, dx, dy, dz);
        for (let at5 = PLACE; at5 < used.length; at5++) {
          const i = g(used, at5), k = 3 * (i - PLACE), ax = g(axes, k), ay = g(axes, k + 1), az = g(axes, k + 2), ux = x - g(pivots, k), uy = y - g(pivots, k + 1), uz = z - g(pivots, k + 2);
          set(i, ay * uz - az * uy, az * ux - ax * uz, ax * uy - ay * ux);
        }
        const ex = (x - s[0]) * wx, ey = (y - s[1]) * wy, ez = (z - s[2]) * wz, known = sure ? g(sure, p) : 1, heed = stray ? known / (1 + known * (ex * ex + ey * ey + ez * ez) / (stray * stray)) : known;
        for (let u = 0; u < used.length; u++) {
          const i = g(used, u), row = i * n2, a = g(col, 3 * i) * heed, b = g(col, 3 * i + 1) * heed, c = g(col, 3 * i + 2) * heed;
          G[i] = g(G, i) - a * ex - b * ey - c * ez;
          for (let v = 0; v <= u; v++) {
            const j = g(used, v), o = 3 * j;
            H[row + j] = g(H, row + j) + a * g(col, o) + b * g(col, o + 1) + c * g(col, o + 2);
          }
        }
      }
      for (let k = 0; k < dofs.length; k++) {
        const t = dofAt(k), i = PLACE + k;
        H[i * n2 + i] = g(H, i * n2 + i) + t.pull * t.pull;
        G[i] = g(G, i) - g(pose.q, k) * t.pull * t.pull;
        if (was) {
          H[i * n2 + i] = g(H, i * n2 + i) + hold * hold;
          G[i] = g(G, i) - (g(pose.q, k) - g(was, k)) * hold * hold;
        }
      }
      for (const t of ties) {
        let e = -t.rest;
        for (const [k, share2] of t.terms) e += share2 * g(pose.q, k);
        for (const [a, sa] of t.terms) {
          G[PLACE + a] = g(G, PLACE + a) - e * sa * t.pull * t.pull;
          for (const [b, sb] of t.terms) if (b <= a) H[(PLACE + a) * n2 + PLACE + b] = g(H, (PLACE + a) * n2 + PLACE + b) + sa * sb * t.pull * t.pull;
        }
      }
      for (let k = 0; k < dofs.length; k++) {
        const t = dofAt(k), v = g(pose.q, k), b = g(G, PLACE + k);
        held2[PLACE + k] = Number(v <= t.low && b < 0 || v >= t.high && b > 0);
      }
      let better = false, small = false;
      while (damp < 1e7) {
        for (let i = 0; i < n2; i++) {
          step[i] = held2[i] ? 0 : g(G, i);
          for (let j = 0; j <= i; j++) M[i * n2 + j] = held2[i] || held2[j] ? Number(i === j) : i === j ? g(H, i * n2 + i) * (1 + damp) + 1e-9 : g(H, i * n2 + j);
        }
        if (!solveInPlace(M, step, n2)) {
          damp *= 10;
          continue;
        }
        const w = [g(step, 0), g(step, 1), g(step, 2)], a = size2(w), q = new Float64Array(dofs.length);
        for (let k = 0; k < dofs.length; k++) {
          const t = dofAt(k);
          q[k] = Math.min(t.high, Math.max(t.low, g(pose.q, k) + g(step, PLACE + k)));
        }
        const next = { turn: a > 1e-12 ? mul3(spin(unit5(w), a), pose.turn) : pose.turn, move: Float64Array.from([0, 1, 2], (k) => g(pose.move, k) + g(step, 3 + k)), scale: pose.scale * Math.exp(Math.max(-1, Math.min(1, g(step, 6)))), q };
        const tried = new Float64Array(3 * count);
        forward2(next, tried);
        const c = costOf(next, tried);
        if (c < cost) {
          small = cost - c < 1e-5 * cost;
          pose = next;
          points = tried;
          cost = c;
          damp = Math.max(1e-7, damp / 5);
          better = true;
          break;
        }
        damp *= 5;
      }
      if (!better || small) break;
      forward2(pose, points, axes, pivots);
    }
    return { pose, points, cost };
  }
  return {
    /** Points for a pose. Used by tests and drawings. */
    points(pose) {
      const out = new Float64Array(3 * count);
      forward2(pose, out);
      return Array.from({ length: count }, (_, i) => at32(out, i));
    },
    /** Angle names in the order of `q`. */
    names: dofs.map((d) => d.key),
    /**
     * One set of points in, one pose out. `noise` is how far off the points tend to be on each axis, in the points' own units.
     * `before` is the last pose. `reach` is how far a joint can plausibly have turned since then, in degrees. It is weighed
     * against the points like any other evidence: where the picture shows a joint clearly the picture wins, and where
     * only rough depth tells, the joint keeps closer to where it was. Without `reach` the last pose is only a second start.
     * `stray`, in units of the noise, is where a point starts to count less because it is too far off to be believed. Without it
     * every point counts in full.
     * `sure`: how much more than the usual point each one counts, as a share of the squared miss. Left out: all the same.
     */
    solve(seen2, noise, before, reach, stray = 0, sure = null) {
      if (seen2.length !== count || !seen2.every((p) => p.every(Number.isFinite))) return null;
      const weight = [1 / noise[0], 1 / noise[1], 1 / noise[2]];
      const was = before && reach ? before.q : null, hold = reach ? DEG2 / reach : 0;
      let best = descend(aim(seen2), seen2, weight, was, hold, stray, sure);
      if (before) {
        const again = descend({ ...before, move: Float64Array.from(seen2[root]) }, seen2, weight, was, hold, stray, sure);
        if (again.cost <= best.cost * 1.02) best = again;
      }
      if (!Number.isFinite(best.cost)) return null;
      const q = best.pose.q, near = 1e-6;
      return {
        ...best,
        angles: Object.fromEntries(dofs.map((d, k) => [d.key, g(q, k) * DEG2])),
        atStop: dofs.filter((d, k) => g(q, k) <= d.low + near || g(q, k) >= d.high - near).map((d) => d.key)
      };
    }
  };
}

// core/hand-model/hand-skeleton.ts
var bend = ([min, max]) => ({ name: "bend", about: "bend", min, max });
var OUT = [0, 0, 1];
var LITTLE2 = 17;
var swing = (name, about, [min, max], rest) => ({ name, about, min, max, rest });
var finger = (name, k, limits, pulls, parent = null) => [
  { name: name + ".mcp", parent, pivot: k, end: k + 1, front: OUT, dofs: [swing("spread", "spread", limits.spread, pulls.fingerSpread), bend(limits.mcp)] },
  { name: name + ".pip", parent: name + ".mcp", pivot: k + 1, end: k + 2, front: OUT, dofs: [bend(limits.pip)] },
  { name: name + ".dip", parent: name + ".pip", pivot: k + 2, end: k + 3, front: OUT, dofs: [bend(limits.dip)] }
];
var thumbJoints = ({ thumb }, pulls) => [
  { name: "thumb.cmc", parent: null, pivot: 1, end: 2, front: OUT, toward: LITTLE2, dofs: [swing("spread", "spread", thumb.spread, pulls.thumbSpread), bend(thumb.cmc), swing("roll", "twist", thumb.roll, pulls.thumbRoll)] },
  { name: "thumb.mcp", parent: "thumb.cmc", pivot: 2, end: 3, front: OUT, toward: LITTLE2, dofs: [swing("spread", "spread", thumb.mcpSpread, pulls.thumbMcpSpread), bend(thumb.mcp)] },
  { name: "thumb.ip", parent: "thumb.mcp", pivot: 3, end: 4, front: OUT, toward: LITTLE2, dofs: [bend(thumb.ip)] }
];
var PALM6 = [0, 1, 5, 9, 13, 17];
var handSkeleton = (limits, pulls, links, palm2) => {
  const gives = palm2.ring > 0 && palm2.little > 0;
  const bone2 = (name, k, most) => ({ name: name + ".palm", parent: null, pivot: 0, end: k, front: OUT, dofs: [{ name: "bend", about: "bend", min: -most / 4, max: most, rest: palm2.pull }] });
  return {
    root: 0,
    rigid: gives ? [0, 1, 5, 9] : PALM6,
    face: [0, 5, LITTLE2],
    links,
    joints: [
      ...thumbJoints(limits, pulls),
      ...finger("index", 5, limits, pulls),
      ...finger("middle", 9, limits, pulls),
      ...gives ? [bone2("ring", 13, palm2.ring), bone2("little", LITTLE2, palm2.little)] : [],
      ...finger("ring", 13, limits, pulls, gives ? "ring.palm" : null),
      ...finger("little", LITTLE2, limits, pulls, gives ? "little.palm" : null)
    ]
  };
};

// core/hand-model/fitted.ts
var SHAPE = {
  straight: { index: { pip: 0, dip: 0 }, middle: { pip: 0, dip: 0 }, ring: { pip: 0, dip: 0 }, little: { pip: 0, dip: 0 }, reach: { pip: 0, dip: 0 }, tell: 0, tell3D: 0, rest: 0 },
  noise: { across: 0, depth: 0, depth3D: 0, tip: 0 },
  jointSpeed: 0,
  forgetAfterS: 0,
  stray: 0,
  depthFrom3D: 0,
  palm: { ring: 0, little: 0, pull: 0 },
  usual: { own: 0 },
  learn: { frames: 0, size: 0, flat: 0, bendInPicture: 0, bendWithDepth: 0, lean: 0, shortest: 0, keepS: 0, other: 0 },
  limits: { mcp: [0, 0], spread: [0, 0], pip: [0, 0], dip: [0, 0], thumb: { cmc: [0, 0], mcp: [0, 0], ip: [0, 0], spread: [0, 0], roll: [0, 0], mcpSpread: [0, 0] } },
  pulls: { fingerSpread: 0, thumbSpread: 0, thumbRoll: 0, thumbMcpSpread: 0 }
};
function checked(settings) {
  const walk = (want, got, path2) => {
    for (const [key, v] of Object.entries(want)) {
      const at5 = path2 + "." + key, has = got?.[key];
      if (typeof v === "object" && v) walk(v, has, at5);
      else if (typeof has !== "number" || !Number.isFinite(has)) throw new Error(`Setting ${at5} is missing or not a number`);
    }
  };
  walk(SHAPE, settings, "fittedHand");
  const s = settings;
  if (![0, 21].includes(s.usual.points?.length)) throw new Error("Setting fittedHand.usual.points must hold 21 points, or none");
  if (!Array.isArray(s.links)) throw new Error("Setting fittedHand.links is missing or not a list");
  for (const [name, pair] of Object.entries({ ...s.limits, ...s.limits.thumb })) if (Array.isArray(pair) && !(pair[0] < pair[1])) throw new Error(`Setting fittedHand.limits ${name} must run from low to high`);
  return s;
}
var FINGERS5 = { index: 5, middle: 9, ring: 13, little: 17 };
var dot8 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var sub6 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var cross6 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var size3 = (a) => Math.hypot(a[0], a[1], a[2]);
var times2 = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
var unit6 = (a) => times2(a, 1 / (size3(a) || 1));
var median = (a) => [...a].sort((x, y) => x - y)[a.length >> 1];
var bendOf = (a, b) => Math.atan2(size3(cross6(a, b)), dot8(a, b)) * DEG2;
function createRest(learn, usual) {
  const usualLong = usual.length ? Object.values(FINGERS5).map((k) => [0, 1, 2].reduce((s, i) => s + size3(sub6(usual[k + i + 1], usual[k + i])), 0) / size3(sub6(usual[9], usual[0]))) : null;
  const palms = [], bones2 = [], thumbs = [];
  return {
    /**
     * `solid`: the tracker's 3D points. A bone's own length is read there, also in a finger that is a little bent: in the picture a hand that leans to the
     * camera has fingers up to a tenth too long for its palm, and with those bones its straight fingers would later have to bend to fit.
     */
    add(p, solid) {
      const at5 = (i) => p[i], along = unit6(sub6(at5(9), at5(0)));
      const out = unit6(cross6(sub6(at5(5), at5(0)), sub6(at5(17), at5(0)))), side = cross6(out, along);
      const long = Math.hypot(at5(9)[0] - at5(0)[0], at5(9)[1] - at5(0)[1]), deep = size3(sub6(at5(9), at5(0)));
      if (Math.abs(out[2]) < learn.flat || !(long > 0)) return false;
      let deepBend = 0;
      const open = Object.values(FINGERS5).every((k) => {
        const [a, b, c] = [0, 1, 2].map((i) => sub6(at5(k + i + 1), at5(k + i)));
        const seen2 = (u, v) => bendOf([u[0], u[1], 0], [v[0], v[1], 0]);
        deepBend += (bendOf(a, b) + bendOf(b, c)) / 4;
        return seen2(a, b) + seen2(b, c) <= learn.bendInPicture && Math.abs(Math.asin(Math.max(-1, Math.min(1, dot8(unit6(a), out)))) * DEG2) <= learn.lean;
      });
      if (!open || deepBend > learn.bendWithDepth) return false;
      const local2 = (v) => [dot8(v, along), dot8(v, side), dot8(v, out)];
      const lengths = [1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15, 17, 18, 19].map((i) => {
        if (solid) return size3(sub6(solid[i + 1], solid[i])) / size3(sub6(solid[9], solid[0]));
        const v = sub6(at5(i + 1), at5(i));
        return i < 5 ? size3(v) / deep : Math.hypot(v[0], v[1]) / long;
      });
      const share2 = usualLong?.map((l, f) => [3, 4, 5].reduce((s, j) => s + lengths[3 * f + j], 0) / l), top = Math.min(1, Math.max(...share2 ?? [1]));
      if (top < learn.shortest || share2?.some((s) => s < learn.shortest * top)) return false;
      palms.push(PALM6.map((i) => times2(local2(sub6(at5(i), at5(0))), 1 / deep)));
      bones2.push(lengths);
      thumbs.push(local2(unit6(sub6(at5(2), at5(1)))));
      return true;
    },
    ready: () => palms.length >= learn.frames,
    /** How long each finger is, in palms. */
    fingers: () => [3, 6, 9, 12].map((k) => [0, 1, 2].reduce((s, i) => s + median(bones2.map((row) => row[k + i])), 0)),
    /** Every joint straight. A finger's zero runs on from its palm bone, laid flat in the palm, the same zero the plain angles use. */
    build() {
      const mid = (rows) => [0, 1, 2].map((c) => median(rows.map((v) => v[c])));
      const p = Array.from({ length: 21 }, () => [0, 0, 0]);
      PALM6.forEach((i, k) => {
        p[i] = mid(palms.map((row) => row[k]));
      });
      const length2 = (i) => median(bones2.map((row) => row[i]));
      const lay = (from, way, firstBone) => {
        for (let i = 0; i < 3; i++) {
          const a = p[from + i], l = length2(firstBone + i);
          p[from + i + 1] = [a[0] + way[0] * l, a[1] + way[1] * l, a[2] + way[2] * l];
        }
      };
      lay(1, unit6(mid(thumbs)), 0);
      Object.values(FINGERS5).forEach((k, i) => {
        const v = p[k];
        lay(k, unit6([v[0], v[1], 0]), 3 * i + 3);
      });
      return p;
    }
  };
}
function withDepth(flat, world) {
  if (world?.length !== flat.length || !world.every((p) => p && [p.x, p.y, p.z].every(Number.isFinite))) return null;
  const deep = world.map((p) => [p.x, p.y, p.z]);
  const spread3 = (a) => {
    const [x, y] = [0, 1].map((k2) => a.reduce((t, p) => t + p[k2], 0) / a.length);
    return Math.sqrt(a.reduce((t, p) => t + (p[0] - x) ** 2 + (p[1] - y) ** 2, 0));
  };
  const wide = spread3(deep), k = spread3(flat) / wide, wrist = deep[0][2];
  return wide > 0 ? flat.map((p, i) => [p[0], p[1], (deep[i][2] - wrist) * k]) : null;
}
var missed = (pip, dip, solid, { index, tell, tell3D }) => {
  if (!(tell > 0)) return 1;
  const tip = FINGERS5.index + 3, bone2 = (i) => sub6(solid[i + 1], solid[i]);
  const own = solid ? (bendOf(bone2(tip - 2), bone2(tip - 1)) - tell * bendOf(bone2(tip - 3), bone2(tip - 2))) / tell3D : 0;
  return Math.min(1, Math.max(0, own, (dip - tell * pip) / (index.dip - tell * index.pip)));
};
var unbent = (bend2, miss, reach) => bend2 <= 0 || bend2 >= reach ? bend2 : Math.max(0, bend2 - miss) * reach / (reach - miss);
var blank2 = (why, sized) => ({ points: null, angles: null, sized, why, cost: Infinity, atStop: [] });
function createFittedHand(settings) {
  const { noise, jointSpeed, forgetAfterS, learn, limits, pulls, links, stray, straight, depthFrom3D, palm: give2, usual } = checked(settings), skeleton = handSkeleton(limits, pulls, links, give2);
  const sure = Array.from({ length: 21 }, (_, i) => i === FINGERS5.index + 3 ? 1 / noise.tip ** 2 : 1);
  const stock = usual.points.length ? createBody(skeleton, usual.points) : null;
  const grown = (rest) => {
    const own = rest.build(), k = usual.own;
    return createBody(skeleton, stock ? own.map((p, i) => {
      const u = usual.points[i];
      return [k * p[0] + (1 - k) * u[0], k * p[1] + (1 - k) * u[1], k * p[2] + (1 - k) * u[2]];
    }) : own);
  };
  const unbend = (body, { pose, angles: was, points: seen2 }, solid) => {
    const part = missed(was["index.pip.bend"], was["index.dip.bend"], solid, straight);
    const q = Float64Array.from(pose.q), angles2 = { ...was }, point = (i) => [seen2[3 * i], seen2[3 * i + 1], seen2[3 * i + 2]];
    for (const [f, k] of Object.entries(FINGERS5)) {
      const [a, b, c] = [0, 1, 2].map((i) => size3(sub6(point(k + i + 1), point(k + i)))), miss = straight[f];
      const [pip, dip] = ["pip", "dip"].map((j) => {
        const key = `${f}.${j}.bend`, bent = was[key];
        angles2[key] = unbent(bent, (f === "index" ? part : Math.min(1, part / straight.rest)) * miss[j], straight.reach[j]);
        return bent - angles2[key];
      });
      const mcp = `${f}.mcp.bend`;
      angles2[mcp] = was[mcp] + (pip * (b + c) + dip * c) / (a + b + c);
      for (const j of ["mcp", "pip", "dip"]) q[body.names.indexOf(`${f}.${j}.bend`)] = angles2[`${f}.${j}.bend`] / DEG2;
    }
    const points = body.points({ ...pose, q });
    for (const k of Object.values(FINGERS5)) {
      const from = points[k], now = sub6(points[k + 3], from), want = sub6(point(k + 3), from), axis = unit6(cross6(now, want)), turn2 = bendOf(now, want) / DEG2, by = size3(want) / size3(now);
      for (let i = 1; i <= 3; i++) {
        const v = sub6(points[k + i], from), side = cross6(axis, v), up = dot8(axis, v) * (1 - Math.cos(turn2));
        points[k + i] = [0, 1, 2].map((n2) => from[n2] + by * (v[n2] * Math.cos(turn2) + side[n2] * Math.sin(turn2) + axis[n2] * up));
      }
    }
    return { angles: angles2, points: points.flat() };
  };
  let sides = {}, before = null, last = null, then = -Infinity;
  return {
    update({ t, label, image, world, aspect }) {
      const side = label === "Left" || label === "Right" ? label : null;
      if (!side || image?.length !== 21 || !(aspect > 0) || !image.every((p) => p && [p.x, p.y, p.z].every(Number.isFinite))) {
        before = null;
        return blank2("bad-points", !!(side && sides[side]?.sized));
      }
      const turn2 = side === "Left" ? -1 : 1, flat = image.map((p) => [turn2 * p.x * aspect, p.y, p.z * aspect]), deep = depthFrom3D > 0 ? withDepth(flat, world) : null;
      const seen2 = deep && depthFrom3D < 1 ? deep.map((p, i) => [p[0], p[1], depthFrom3D * p[2] + (1 - depthFrom3D) * (flat[i][2] - flat[0][2])]) : deep ?? flat;
      const solid = deep ? world.map((p) => [p.x, p.y, p.z]) : null;
      const palm2 = Object.values(FINGERS5).reduce((s, k) => s + size3(sub6(seen2[k], seen2[0])), 0) / 4;
      const mine = sides[side] ??= { rest: createRest(learn, usual.points), body: null, sized: false, again: createRest(learn, usual.points) };
      if (side !== last) before = null;
      last = side;
      if (!(palm2 > 1e-6)) {
        before = null;
        return blank2("bad-points", mine.sized);
      }
      if (!mine.sized) {
        const learned = mine.rest.add(seen2, solid), sized = mine.rest.ready();
        if (learned && (stock || sized)) mine.body = grown(mine.rest);
        mine.sized = sized;
        if (!mine.body && !stock) return blank2("not-sized", false);
      } else if (!mine.again.add(seen2, solid)) mine.again = createRest(learn, usual.points);
      else if (mine.again.ready()) {
        const was = mine.rest.fingers();
        if (mine.again.fingers().some((l, i) => Math.abs(l / was[i] - 1) > learn.other)) {
          mine.rest = mine.again;
          mine.body = grown(mine.rest);
          before = null;
        }
        mine.again = createRest(learn, usual.points);
      }
      const body = mine.body ?? stock;
      const passed = (t - then) / 1e3;
      if (!(passed > 0 && passed < forgetAfterS)) before = null;
      then = t;
      const across = noise.across * palm2, solved = body.solve(seen2, [across, across, (deep ? noise.depth3D : noise.depth) * palm2], before, jointSpeed * passed, stray, sure);
      if (!solved) {
        before = null;
        return blank2("bad-points", mine.sized);
      }
      before = solved.pose;
      const { angles: angles2, points } = unbend(body, solved, solid), a = (key) => angles2[key];
      const finger2 = (f) => ({ mcp: a(f + ".mcp.bend"), spread: a(f + ".mcp.spread"), pip: a(f + ".pip.bend"), dip: a(f + ".dip.bend") });
      const atStop = solved.atStop.filter((k) => k.endsWith(".bend")).map((k) => k.slice(0, -5));
      return {
        points: seen2.map((_, i) => ({ x: turn2 * points[3 * i] / aspect, y: points[3 * i + 1], z: points[3 * i + 2] / aspect })),
        angles: { thumb: { cmc: a("thumb.cmc.bend"), mcp: a("thumb.mcp.bend"), ip: a("thumb.ip.bend") }, index: finger2("index"), middle: finger2("middle"), ring: finger2("ring"), little: finger2("little") },
        sized: mine.sized,
        why: atStop.length ? "at-limit" : "ok",
        cost: solved.cost,
        atStop
      };
    },
    reset() {
      sides = {};
      before = null;
      last = null;
      then = -Infinity;
    }
  };
}

// core/predict/safe-forecast.ts
var PhysicsBroken = class extends Error {
  constructor(why, cause) {
    super(`[DEGRADED] The physics broke (${why})${cause instanceof Error ? `: ${cause.message}` : ""}. Nothing goes on without it.`);
    this.why = why;
  }
  why;
  name = "PhysicsBroken";
};

// core/hand-model/processed-hand.ts
var whole2 = (points) => points?.length === 21 && points.every((p) => !!p && Number.isFinite(p.x) && Number.isFinite(p.y));
var lost = (what) => {
  throw new PhysicsBroken("the hand was lost", new Error(`${what} did not give the whole hand back. The camera's own points are not used instead`));
};
function calmer(make) {
  const plane = make(), depth3 = make();
  return {
    update(points, t) {
      const flat = plane.update({ t, hands: [[...points]] }).hands[0], deep = depth3.update({ t, hands: [points.map((p) => ({ x: p.z ?? 0, y: 0 }))] }).hands[0];
      if (!whole2(flat) || !whole2(deep)) return lost("The smoothing");
      return flat.map((p, i) => p.z === void 0 ? p : { ...p, z: deep[i].x });
    },
    reset() {
      plane.reset();
      depth3.reset();
    }
  };
}
function boneCalmer(make) {
  const one = make(), root = one.together(), fingers = [1, 5, 9, 13, 17].map((first) => ({ joints: [first, first + 1, first + 2, first + 3], filter: one.together() }));
  return {
    update(points, t, aspect) {
      const wrist = points[0], long = (x, y, z) => Math.hypot(x, y / aspect, z), out = [];
      const [x0, y0, z0] = root.filter([wrist.x, wrist.y, wrist.z ?? 0], t);
      out[0] = { ...wrist, x: x0, y: y0, z: z0 };
      for (const { joints, filter } of fingers) {
        const seen2 = joints.flatMap((j, i) => {
          const to = points[j], from = points[i ? j - 1 : 0], x = to.x - from.x, y = to.y - from.y, z = (to.z ?? 0) - (from.z ?? 0);
          return [x, y, z, long(x, y, z)];
        });
        const calm = filter.filter(seen2, t);
        joints.forEach((j, i) => {
          const [x, y, z, size4] = calm.slice(4 * i, 4 * i + 4), from = out[i ? j - 1 : 0], k = size4 / Math.max(long(x, y, z), 1e-9);
          out[j] = { ...points[j], x: from.x + x * k, y: from.y + y * k, z: (from.z ?? 0) + z * k };
        });
      }
      return whole2(out) ? out : lost("The smoothing");
    },
    reset() {
      root.reset();
      fingers.forEach(({ filter }) => {
        filter.reset();
      });
    }
  };
}
function notPast(led, seen2, from, aspect) {
  if (!from) return led;
  const dx = seen2.x - from.x, dy = (seen2.y - from.y) / aspect, far2 = Math.hypot(dx, dy);
  if (!(far2 > 0)) return led;
  const over2 = ((led.x - from.x) * dx + (led.y - from.y) / aspect * dy) / far2 - far2;
  return over2 > 0 ? { ...led, x: led.x - over2 * dx / far2, y: led.y - over2 * dy / far2 * aspect } : led;
}
var LEASH = 5e-3;
var AHEAD_MS = 30;
var BROKEN_AT = 12;
var MANY = 5;
var FINGERTIPS = [4, 8, 12, 16, 20];
function held(p, seen2, before, ms, aspect) {
  const step = before ? { x: seen2.x - before.x, y: (seen2.y - before.y) / aspect } : { x: 0, y: 0 }, long = Math.hypot(step.x, step.y), way = long > 0 ? { x: step.x / long, y: step.y / long } : step;
  const x = p.x - seen2.x, y = (p.y - seen2.y) / aspect, on = before ? Math.min(Math.max(0, x * way.x + y * way.y), long * AHEAD_MS / ms) : 0, rest = { x: x - on * way.x, y: y - on * way.y }, far2 = Math.hypot(rest.x, rest.y);
  if (!(far2 > LEASH)) return { p, off: 0 };
  const k = LEASH / far2;
  return { off: far2, p: { ...p, x: seen2.x + on * way.x + rest.x * k, y: seen2.y + (on * way.y + rest.y * k) * aspect } };
}
function createProcessedHand(makeSmoother, makeLookAhead, maxGapMs, counts) {
  const picture = calmer(makeSmoother), shape = boneCalmer(makeSmoother), metres = calmer(makeSmoother), posedMetres = calmer(makeSmoother), bent = calmer(makeSmoother), ahead = makeLookAhead?.(), gap3 = createGapLimit(maxGapMs);
  let last, goesOn2 = false, astray = 0, was;
  function reset() {
    picture.reset();
    shape.reset();
    metres.reset();
    posedMetres.reset();
    bent.reset();
    ahead?.reset();
    last = was = void 0;
    goesOn2 = false;
    astray = 0;
    counts.resets++;
  }
  return {
    /**
     * The same reading asked twice gives the same answer. `posed`: the hand model's points. They are only drawn: how far each lies from the
     * camera's point is smoothed and put onto the processed hand, so what is drawn moves with what an app hears.
     * `shape`: the hand as the camera showed it, when a fingertip of `camera` was held back. A finger with a tip from another reading has a shape that no reading had.
     */
    update(camera, world, t, signal2, aspect, { posed: posed2, shape: showed = camera } = {}) {
      if (last && signal2 === last.signal) return last;
      if (last && (gap3.tooLong(t - last.t) || t <= last.t)) reset();
      goesOn2 = !!last;
      const inMetres = whole2(world ?? void 0) ? metres.update(world, t) : void 0;
      const steady2 = picture.update(camera, t), led = ahead ? ahead.update({ t, signalId: signal2, hands: [steady2] }).hands[0] : steady2;
      if (!whole2(led)) return lost("The look-ahead");
      let off = 0, tip = false;
      const hand = steady2.map((p, i) => {
        const seen2 = camera[i], free = notPast(led[i], seen2, last?.hand[i], aspect), { p: near, off: far2 } = held(free, seen2, was?.camera[i], t - (was?.t ?? 0), aspect), { x, y } = far2 ? notPast(near, seen2, last?.hand[i], aspect) : near;
        if (far2) counts.held++;
        if (held(led[i], seen2, was?.camera[i], t - (was?.t ?? 0), aspect).off) {
          off++;
          tip ||= FINGERTIPS.includes(i);
        }
        return { ...p, x, y };
      });
      was = { t, camera };
      astray = Math.max(0, astray + (tip || off >= MANY ? 1 : -1));
      if (astray >= BROKEN_AT) throw new PhysicsBroken("it left the hand", new Error("the smoothing or the look-ahead went too far from where the camera sees it"));
      counts.hands++;
      counts.points += 21;
      counts.predictions += ahead ? 21 : 0;
      counts.transformed += hand.filter((p, i) => p.x !== camera[i]?.x || p.y !== camera[i]?.y).length;
      const bend2 = posed2 ? bent.update(camera.map((p, i) => {
        const m = posed2.image[i] ?? p;
        return { x: m.x - p.x, y: m.y - p.y, z: (m.z ?? 0) - (p.z ?? 0) };
      }), t) : void 0;
      const drawn = bend2 ? hand.map((p, i) => {
        const by = bend2[i];
        return { ...p, x: p.x + by.x, y: p.y + by.y, z: (p.z ?? 0) + (by.z ?? 0) };
      }) : hand;
      last = {
        t,
        signal: signal2,
        hand,
        drawn,
        calm: shape.update(showed, t, aspect),
        world: inMetres,
        shown: whole2(posed2?.world) ? posedMetres.update(posed2?.world, t) : inMetres
      };
      return last;
    },
    reset,
    /** Whether the last reading went on from the one before it, so steps may be put between the two. */
    canBridge: () => goesOn2,
    bracket: (a, b) => goesOn2 ? ahead?.bracket?.(a, b) ?? [] : []
  };
}

// core/hand-model/trigger.ts
var enough = ({ holdMs = 0, frames = 1 }, levelMs, seen2) => levelMs >= holdMs && seen2 >= frames;
function stepTrigger(rule, was, { value, unsure, cancel }, t) {
  const { start, letGo, falls = false, keptMs = Infinity, holdMs = 0, drainMs } = rule, way = falls ? -1 : 1;
  if (!(way * letGo <= way * start)) throw new Error(`A trigger that starts at ${start} can't let go at ${letGo}: letting go comes before the start`);
  const dt = was ? t - was.t : 0, before = was?.lastMatch !== void 0 && dt >= 0 && t - was.lastMatch <= keptMs ? was : void 0;
  const leaked = !was || cancel || !drainMs || dt < 0 ? 0 : Math.max(0, was.level - dt * holdMs / drainMs);
  if (unsure && !cancel && before) return { ...before, t, matching: false, paused: true };
  if (cancel || unsure || !(way * value >= way * start || !!before?.on && way * value > way * letGo)) return { t, on: false, matching: false, level: leaked, frames: 0 };
  const level = before ? before.level + (before.matching ? dt : 0) : drainMs && was && dt >= 0 && dt <= keptMs ? was.level : leaked, frames = (before?.frames ?? 0) + 1;
  return { t, on: !!before?.on || enough(rule, level, frames), matching: true, level, frames, lastMatch: t };
}
var comesWithin = (rule, { level, frames }, etaMs, leadMs) => enough({ ...rule, start: 0, letGo: 0 }, level + leadMs - etaMs, frames) && etaMs <= leadMs;
function createTrigger(rule) {
  let state;
  return {
    /** Whether the sign counts now. */
    read(value, t, more = {}) {
      state = stepTrigger(rule, state, { value, ...more }, t);
      return state.on;
    },
    reset() {
      state = void 0;
    }
  };
}

// core/hand-model/press-signs.ts
function handLeaving(previous, hand, t) {
  const palm2 = [0, 5, 9, 13, 17].map((i) => hand?.[i]);
  if (!palm2.every((p) => Number.isFinite(p?.x) && Number.isFinite(p?.y))) return { leaving: false, seen: null };
  const seen2 = { t, x: palm2.reduce((n2, p) => n2 + p.x, 0) / 5, y: palm2.reduce((n2, p) => n2 + p.y, 0) / 5 };
  const dt = previous ? (t - previous.t) / 1e3 : 0;
  if (!previous || !(dt > 0 && dt <= 0.15)) return { leaving: false, seen: seen2 };
  const vx = (seen2.x - previous.x) / dt, vy = (seen2.y - previous.y) / dt;
  const out = (v, at5) => Math.abs(v) > 0.25 && (v < 0 ? at5 + v * 0.25 < 0 : at5 + v * 0.25 > 1);
  return { leaving: vy > 1 || palm2.some((p) => out(vx, p.x) || out(vy, p.y)), seen: seen2 };
}
var classes = {
  Pointing_Up: "point",
  Open_Palm: "open",
  Closed_Fist: "fist",
  Victory: "victory",
  Thumb_Up: "thumbs-up",
  Thumb_Down: "thumbs-down"
};
function detectorScores({ gestures }) {
  const scores = {};
  for (const { name, score } of gestures ?? []) {
    const shape = Object.hasOwn(classes, name) ? classes[name] : void 0;
    if (shape && Number.isFinite(score)) scores[shape] = Math.max(scores[shape] ?? 0, Math.min(1, score));
  }
  if (scores.fist !== void 0) scores["four-curled"] = scores.fist;
  return { scores };
}
function pinchSign({ close, open }) {
  const together2 = createTrigger({ start: close * (1 - 1e-12), letGo: open, falls: true });
  return ({ image, aspect, t = 0 }) => {
    const gap3 = length(delta(image[4], image[8], aspect)) / Math.max(1e-6, length(delta(image[0], image[9], aspect)));
    const pinched = together2.read(gap3, t);
    return { scores: { pinch: Number(pinched), release: Number(!pinched) } };
  };
}
function geometricPalmSide(hand, mirrored, aspect) {
  if (!hand || !Number.isFinite(aspect) || aspect <= 0 || ![0, 2, 3, 4, 5, 17].every((i) => validPoint(hand[i]) && Number.isFinite(hand[i].z))) return null;
  const at5 = (i) => hand[i];
  const w = at5(0);
  const a = delta(w, at5(5), aspect), b = delta(w, at5(17), aspect);
  const normal = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const area = length(normal), scale3 = Math.max(length(a), length(b));
  if (!(scale3 > 1e-6 && area >= 0.1 * scale3 * scale3)) return null;
  const offsets = [2, 3, 4].map((i) => {
    const q = delta(w, at5(i), aspect);
    return (q[0] * normal[0] + q[1] * normal[1] + q[2] * normal[2]) / (area * scale3);
  });
  const sign = Math.sign(offsets[2]);
  if (sign === 0 || sign * offsets[0] <= 0 || sign * offsets[1] < 0.12 || sign * offsets[2] < 0.12) return null;
  return sign < 0 === (mirrored === true) ? "Right" : "Left";
}
function facesCamera(hand, side, mirrored, cone, aspect) {
  if (cone === null) return true;
  if (!side) return false;
  const w = hand[0], a = hand[5], b = hand[17];
  const x = (a.x - w.x) * aspect, y = a.y - w.y, z = ((a.z ?? 0) - (w.z ?? 0)) * aspect;
  const u = (b.x - w.x) * aspect, v = b.y - w.y, s = ((b.z ?? 0) - (w.z ?? 0)) * aspect;
  const winding = x * v - y * u;
  const normal = Math.hypot(y * s - z * v, z * u - x * s, winding);
  return normal > 0 && Math.abs(winding) / normal >= Math.cos(cone * Math.PI / 180) && winding > 0 === (side === "Right" === mirrored);
}

// core/hand-model/door.ts
var sound = (points) => points.length === 21 && points.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z ?? 0));
var median2 = (a) => [...a].sort((x, y) => x - y)[a.length >> 1];
var middle6 = (p) => ({ x: p.reduce((s, q) => s + q.x, 0) / p.length, y: p.reduce((s, q) => s + q.y, 0) / p.length, z: p.reduce((s, q) => s + (q.z ?? 0), 0) / p.length });
function createSide(settings) {
  const hand = createFittedHand(settings), { size: size4 } = settings.learn, palms = [];
  let palm2 = null;
  return (one, t, aspect) => {
    const { label = null, image = null, world = null } = one;
    if (world?.length && !world.every((p) => p && [p.x, p.y, p.z].every(Number.isFinite))) return null;
    const fit = hand.update({ t, label, image, world, aspect });
    if (!fit.points || !image) return null;
    const points = fit.points, deep = world?.length === points.length ? world : null, wrist = points[0];
    const seen2 = points.map((p) => ({ x: p.x, y: p.y, z: (image[0].z ?? 0) + p.z - (wrist.z ?? 0) }));
    if (!deep) return { image: seen2, world: null, fit, raw: one };
    const home = middle6(points), was = middle6(deep);
    const span2 = (p, sx) => {
      const c = middle6(p);
      return Math.sqrt(p.reduce((s, q) => s + ((q.x - c.x) * sx) ** 2 + (q.y - c.y) ** 2, 0));
    };
    const mid = points[9], long = Math.hypot((mid.x - wrist.x) * aspect, mid.y - wrist.y, ((mid.z ?? 0) - (wrist.z ?? 0)) * aspect);
    if (palm2 === null) {
      palms.push(long * span2(deep, 1) / span2(points, aspect));
      if (palms.length >= size4) palm2 = median2(palms);
    }
    const metric = (palm2 ?? median2(palms)) / long;
    return {
      image: seen2,
      world: points.map((p) => ({ x: was.x + (p.x - home.x) * aspect * metric, y: was.y + (p.y - home.y) * metric, z: was.z + (p.z - home.z) * aspect * metric })),
      fit,
      raw: one
    };
  };
}
var SIDES3 = ["Left", "Right"];
var fresh = (settings) => ({ Left: createSide(settings), Right: createSide(settings) });
var TURNS_AFTER = 3;
function createHandDoor({ settings }) {
  if (settings?.enabled !== true || settings.drives !== "all") throw new Error('The hand model must drive: fittedHand needs "enabled": true and "drives": "all"');
  let slots = {}, missingSince = null, newest = [];
  const list = (hands, t, aspect) => {
    const out = hands.map(() => null), names = hands.map((h) => h.label === "Left" || h.label === "Right" ? h.label : "");
    for (const name of new Set(names)) {
      const same = names.flatMap((n2, i) => n2 === name && hands[i]?.image?.[0] ? [i] : []), mine = slots[name] ??= [];
      while (mine.length < same.length) mine.push({ side: fresh(settings), at: { x: 0, y: 0 }, t: -Infinity, shown: null, against: 0 });
      const wrist = (i) => hands[i].image[0];
      const pairs = same.flatMap((i) => mine.map((slot, k) => ({ i, slot, far: (t - slot.t) / 1e3 < settings.forgetAfterS ? Math.hypot(wrist(i).x - slot.at.x, wrist(i).y - slot.at.y) : 9 + k }))).sort((a, b) => a.far - b.far);
      const taken = /* @__PURE__ */ new Set();
      for (const { i, slot } of pairs) {
        if (taken.has(i) || taken.has(slot)) continue;
        taken.add(i).add(slot);
        if (!((t - slot.t) / 1e3 < settings.forgetAfterS)) {
          slot.shown = null;
          slot.against = 0;
        }
        if ((t - slot.t) / 1e3 > settings.learn.keepS && slot.t > -Infinity) slot.side = fresh(settings);
        slot.at = wrist(i);
        slot.t = t;
        const shape = geometricPalmSide(hands[i]?.image, false, aspect);
        if (shape) slot.against = slot.shown && shape !== slot.shown ? slot.against + 1 : 0;
        if (shape && (!slot.shown || slot.against >= TURNS_AFTER)) {
          slot.shown = shape;
          slot.against = 0;
        }
        const tried = SIDES3.filter((side) => slot.shown ? side === slot.shown : !name || same.length > 1 || side === name).map((side) => slot.side[side]({ ...hands[i], label: side }, t, aspect)).filter((x) => x !== null);
        const best = tried.sort((a, b) => a.fit.cost - b.fit.cost)[0];
        if (best) out[i] = { ...best, raw: hands[i], side: slot.shown ?? hands[i]?.label ?? null };
      }
    }
    return out;
  };
  return {
    list,
    /**
     * The whiteboard's camera frame. Its picture points are turned round for the screen (`mirrored`), its names and 3D points are not.
     * They are turned back for the fit and turned again after it: a hand solved as its own mirror image bends the wrong way.
     * The tracker's own names for a gesture stay behind too (`rawGestures`): what the hand does is read from the model's joints, and a wrong "fist" can't stop a press.
     * A hand without its 3D points gets no answer: the marks for a fold hold for a hand at its true depth, and the picture's depth is flatter.
     * A hand without an answer has null for its points, and readFrame takes it out of the frame. `unsolvedMs` says for how long now the
     * camera has shown a hand that the model can't solve, so the page can say so, and `modelFault` is what broke, if anything did. A second hand that it does solve doesn't hide the first.
     */
    frame(frame3) {
      const { hands, handedness, worldLandmarks, imageSize, gestures } = frame3;
      const turned = (points) => frame3.mirrored ? points.map((p) => ({ ...p, x: 1 - p.x })) : points;
      newest = [];
      if (!hands?.length) {
        missingSince = null;
        return frame3;
      }
      if (!imageSize || !(imageSize.height > 0)) throw new Error("The hand model needs the size of the picture");
      const deep = (i) => worldLandmarks?.[i]?.length === 21 ? worldLandmarks[i] : null;
      let got = hands.map(() => null), fault = null;
      try {
        got = list(hands.map((h, i) => ({ label: handedness?.[i] ?? null, image: deep(i) ? turned(h) : null, world: deep(i) })), frame3.t, imageSize.width / imageSize.height).map((x) => x && sound(x.image) && (!x.world || sound(x.world)) ? x : null);
      } catch (problem) {
        fault = problem;
      }
      missingSince = got.every(Boolean) ? null : missingSince ?? frame3.t;
      const model = got.map((x) => x ? turned(x.image) : null);
      newest = model.flatMap((points, i) => points ? [{ camera: hands[i], model: points }] : []);
      return {
        ...frame3,
        hands: model,
        ...worldLandmarks ? { worldLandmarks: got.map((x, i) => x ? x.world ?? worldLandmarks[i] : void 0) } : {},
        ...handedness ? { handedness: got.map((x, i) => x ? x.side : handedness[i]) } : {},
        ...gestures ? { gestures: got.map(() => []), rawGestures: gestures } : {},
        rawHands: hands,
        rawWorld: worldLandmarks,
        fits: got.map((x) => x?.fit ?? null),
        unsolvedMs: missingSince === null ? 0 : frame3.t - missingSince,
        modelFault: fault
      };
    },
    /** The hands of the newest frame that the model solved. */
    solved: () => newest,
    /**
     * Between two readings: a fingertip was found again in a newer picture, `dx` and `dy` further on. That goes to the model, and the model's own joint is what moves.
     * A hand keeps its pose for so short a time, so the whole hand moves along: that is the hand the fit would give for points that all moved by the same way.
     * Null: not a hand of the newest frame that the model solved, or no true way. Then nothing moves.
     */
    follow(hand, joint, dx, dy) {
      const at5 = newest.includes(hand) ? hand.model[joint] : void 0;
      return at5 && Number.isFinite(dx) && Number.isFinite(dy) ? { ...at5, x: at5.x + dx, y: at5.y + dy } : null;
    },
    reset() {
      slots = {};
      missingSince = null;
      newest = [];
    }
  };
}
var EACH = ["hands", "handedness", "gestures", "worldLandmarks", "handScores", "rawHands", "rawWorld", "rawGestures", "posed", "predicted", "fits"];
var letIn = /* @__PURE__ */ new WeakMap();
var numbers2 = (points) => points.flatMap((p) => [p.x, p.y, p.z ?? 0]);
function asSeen(points) {
  const then = points ? letIn.get(points) : void 0;
  return !!points && !!then && then.length === points.length * 3 && numbers2(points).every((v, i) => Object.is(v, then[i]));
}
function readFrame(frame3) {
  if (frame3.read || !frame3.hands) return frame3;
  const read = frame3.hands.map((image, i) => {
    const score = frame3.handScores?.[i], label = frame3.handedness?.[i];
    const hand = oneHandModel({ image, world: frame3.worldLandmarks?.[i] ?? null, ...label ? { label } : {}, ...score === void 0 ? {} : { score } });
    return hand?.image ? hand : null;
  });
  const kept2 = read.flatMap((hand, i) => hand ? [i] : []), out = { ...frame3, read: kept2.map((i) => read[i]) };
  if (kept2.length < read.length) for (const name of EACH) {
    const list = out[name];
    if (Array.isArray(list)) out[name] = kept2.map((i) => list[i]);
  }
  out.hands = kept2.map((i) => read[i].image);
  if (frame3.worldLandmarks) out.worldLandmarks = kept2.map((i) => read[i].world ?? void 0);
  kept2.forEach((i, k) => {
    if (out.predicted?.[k]) return;
    for (const points of [read[i]?.image, read[i]?.world]) if (points) letIn.set(points, numbers2(points));
  });
  return out;
}

// core/hand-model/press-rules.ts
var framesNeeded = (config, role, reading2) => {
  const { frames, quick } = config.hold[role];
  return role === "commit" && quick && reading2?.quick ? quick.frames : frames;
};
function createPressRules(config) {
  return {
    /** One shape means both "on" and "off" here. */
    sharedShape: (c) => config.arm === config.disarm || !!(c.reading?.raw.arm && c.reading.raw.disarm),
    /** A hand already pointing as it turns on must stop pointing before it can press. */
    blockedAtArm: (c) => !!c.blocked || !!(c.reading?.raw.commit && (c.priorCommit || c.reading.raw.arm && config.arm === config.commit)),
    canArm: (c) => config.lease.enabled && !c.armBlocked && !c.shared,
    canDisarm: (c) => !!c.reading?.held.disarm && !c.shared && c.lease?.switched?.signs !== false,
    /** An early sign: the finger is on its way, and will arrive within leadMs. beforeLine: the person chose Fast, so it need not be bent yet. */
    ready(c, role, leadMs, beforeLine) {
      const { early, reading: reading2, pending, holds, t } = c;
      if (early?.role !== role || !reading2 || pending || c.edge || reading2.held[role] || reading2.raw.disarm) return false;
      if (role === "commit" && reading2.leaving) return false;
      if (role === "commit" && beforeLine?.()) return !reading2.raw.lift && reading2.facing === true && early.eta <= leadMs();
      const start = holds[role];
      if (role === "commit" && (!reading2.raw.commit || reading2.fist || reading2.raw.lift || (reading2.learnedMs ?? 0) > 0)) return false;
      return comesWithin({ holdMs: reading2.readings[role]?.holdMs, frames: framesNeeded(config, role, reading2) }, { level: start ? t - start.t : 0, frames: start?.frames ?? 1 }, early.eta, leadMs());
    },
    pendingFor: (c, role) => ({ role, until: c.t + config.curl.early.confirmMs, sawShape: !!c.reading?.raw[role] }),
    /** Whether an early sign is taken back. */
    rejected(c, allowCommit) {
      const { pending, reading: reading2, t } = c;
      if (!pending) return false;
      const { role, until, sawShape } = pending;
      if (!reading2?.curlSignal?.continuous || t > until || reading2.raw.disarm || role === "commit" && (!allowCommit || reading2.raw.lift) || role === "arm" && reading2.raw.commit) return true;
      if (reading2.held[role]) return false;
      return t >= until || sawShape && !reading2.raw[role];
    }
  };
}

// core/hand-model/press-table.ts
function pressTable(config, canDisarm) {
  const lift = config.latch ? { guard: "heldLift", target: "armed", actions: "lift" } : { guard: "commitReleased", target: "armed", actions: "lift" };
  return {
    id: "hand-gesture",
    initial: "disarmed",
    on: {
      TICK: { actions: "tick" },
      OBSERVE: { actions: "observe" },
      HAND_LOST: { actions: "lost" },
      HAND_BACK: { actions: "observe" },
      SCREEN_DISARM: { target: ".disarmed", actions: "screenDisarm" },
      LEASE_END: { target: ".disarmed", actions: "leaseEnd" },
      CANCEL: { actions: "cut" }
    },
    states: {
      disarmed: {
        on: {
          ARM: { guard: "newArm", target: "armed", actions: "arm" },
          DISARM: { guard: "disarmScreenFromIdle", actions: "disarm" },
          SCREEN_ARM: { guard: "screenAdmission", target: "armed", actions: "screenArm" },
          SLOT_TAKEN: "ignored",
          SLOT_FREED: { guard: "leaseFree", target: "armed" }
        }
      },
      ignored: {
        on: {
          SLOT_FREED: [{ guard: "usesLease", target: "disarmed" }, { target: "armed" }],
          DISARM: { guard: "disarmScreenFromIdle", actions: "disarm" }
        }
      },
      armed: {
        tags: "slot",
        on: {
          ARM: { guard: "renewArm", actions: "renew" },
          DISARM: { guard: ({ context }) => config.lease.enabled && canDisarm(context), target: "disarmed", actions: "disarm" },
          COMMIT: { guard: "commit", target: "down", actions: "commit" },
          VERIFY: [{ guard: "rejectedArm", target: "disarmed", actions: "rejectArm" }, { actions: "verify" }],
          HAND_LOST: [{ guard: "lostArm", target: "disarmed", actions: "rejectArm" }, { actions: "lost" }]
        }
      },
      down: {
        tags: ["slot", "touching"],
        on: {
          ARM: { guard: "renewOnLift", actions: "renew" },
          DISARM: [
            { guard: ({ context }) => config.lease.enabled && canDisarm(context), target: "disarmed", actions: "disarm" },
            { guard: "disarm", target: "armed", actions: "disarm" }
          ],
          LIFT: lift,
          PREVIEW_LIFT: { guard: "previewLift", actions: "previewLift" },
          VERIFY: [{ guard: "rejectedDown", target: "armed", actions: "rejectDown" }, { actions: "verify" }],
          GEOMETRY_CANCEL: { guard: "geometryCancel", target: "armed", actions: "geometryCancel" },
          CANCEL: { target: "armed", actions: "cut" },
          HAND_LOST: [
            { guard: "contactExpired", target: "armed", actions: ["lost", "lostContact"] },
            { actions: "lost" }
          ]
        }
      }
    }
  };
}

// core/hand-model/press-hold.ts
var HOLD_KEPT_MS = 150;
var STALL_MS = 500;
function stood(was, keptMs, t) {
  const quiet = was?.matching && was.lastMatch === was.t ? t - was.t : 0;
  return was && quiet > keptMs && quiet <= STALL_MS ? { ...was, t: t - keptMs, lastMatch: t - keptMs } : was;
}
function fillHold(previous, { fillMs, drainMs }, t, matching, uncertain = false, slack = 1) {
  const rule = { start: 1, letGo: 1, holdMs: fillMs, drainMs, keptMs: HOLD_KEPT_MS * slack };
  const was = previous && t > previous.t ? { frames: 0, on: false, ...previous } : void 0;
  const { level, lastMatch, paused, matching: now } = stepTrigger(rule, stood(was, rule.keptMs, t), { value: Number(matching), unsure: !matching && uncertain }, t);
  return { level: now ? Math.min(level, fillMs) : level, t, matching: now, ...paused && { paused }, ...lastMatch !== void 0 && { lastMatch } };
}

// core/hand-model/hand-switch.ts
var GONE_MS = 2e3;
var SAME_MS = 1e3;
function createHandSwitch({ minutes, atStart, signs = false }) {
  if (!(minutes > 0)) throw new RangeError("The switch needs a number of minutes above 0");
  const ms = minutes * 6e4, own = /* @__PURE__ */ new Map();
  let everybody = 0, there = [];
  let known, met = /* @__PURE__ */ new Map();
  const rest = (until, now) => Math.max(0, (until ?? 0) - now);
  const keyOf = (hand) => hand.person ?? hand.pointerId;
  const whose = (pointerId) => {
    const hand = there.find((one) => one.pointerId === pointerId);
    return hand ? keyOf(hand) : pointerId;
  };
  const leftOf = (person, now) => {
    const one = own.get(person);
    return one && !one.until ? 0 : Math.max(!known || known.has(person) ? rest(everybody, now) : 0, rest(one?.until, now));
  };
  const left = (now, pointerId) => pointerId === void 0 ? Math.max(known ? 0 : rest(everybody, now), ...[...own.values()].map((one) => rest(one.until, now)), ...there.map((hand) => leftOf(keyOf(hand), now))) : leftOf(whose(pointerId), now);
  function off() {
    everybody = 0;
    own.clear();
    known = void 0;
  }
  const turn2 = (person, on, now) => {
    own.set(person, { until: on ? now + ms : 0, seen: now });
  };
  return {
    left,
    off,
    tell: (now) => ({ left: left(now), everybody: !known && rest(everybody, now) > 0, hands: there.map((hand) => ({ pointerId: hand.pointerId, on: leftOf(keyOf(hand), now) > 0 })) }),
    /** The camera has started. */
    begin(now) {
      off();
      if (atStart) everybody = now + ms;
    },
    /** The switch was pressed: by a hand that held it, or without one by a finger, a mouse or a key. Says whether it is on now. */
    toggle(now, pointerId) {
      const was = left(now, pointerId) > 0;
      if (pointerId === void 0 || was && rest(everybody, now) > 0) off();
      else own.delete(whose(pointerId));
      if (was) return false;
      if (pointerId === void 0) {
        everybody = now + ms;
        known = void 0;
      } else turn2(whose(pointerId), true, now);
      return true;
    },
    /** After every reading: each hand is switched on or off in the engine as the switch says. */
    read(hands, now, engine) {
      there = hands;
      for (const hand of hands) met.set(keyOf(hand), now);
      met = new Map([...met].filter(([, seen2]) => now - seen2 <= GONE_MS));
      for (const hand of hands) {
        const { pointerId, switchedOnMs = 0, armedByGesture, disarmedByGesture } = hand, person = keyOf(hand), one = own.get(person);
        if (one) one.seen = now;
        if (signs && disarmedByGesture) {
          turn2(person, false, now);
          known ??= new Set(met.keys());
          known.delete(person);
        } else if (signs && armedByGesture && !leftOf(person, now)) turn2(person, true, now);
        const wanted = leftOf(person, now);
        if (wanted > 0 && Math.abs(wanted - switchedOnMs) > SAME_MS) engine.switchOn(pointerId, wanted, { signs });
        else if (!wanted && switchedOnMs > 0) engine.switchOff(pointerId);
      }
      for (const [person, one] of own) if (now - one.seen > GONE_MS || one.until <= now && !rest(everybody, now)) own.delete(person);
    }
  };
}

// core/hand-model/press-lease.ts
var given = /* @__PURE__ */ new WeakSet();
var give = (lease) => {
  given.add(lease);
  return lease;
};
var goesOn = (from, lease) => given.has(from) ? give(lease) : lease;
var armedBySettings = () => ({});
function createArmLease(s) {
  const left = (lease, t) => lease && t - lease.seen <= s.occlusionGraceMs ? Math.max(0, Math.min(lease.until, lease.commitBy) - t) : 0;
  return {
    /** A new lease, or the same hand's lease started again. */
    start: (t) => give({ until: t + s.leaseMs, commitBy: t + (s.maxArmToPointMs ?? s.leaseMs), seen: t }),
    /** What the switch gives: the same kind of lease, for this long. */
    switchOn: (t, ms, signs = true) => give({ until: t + ms, commitBy: Infinity, seen: t, switched: { signs } }),
    /** The hand shows the sign to switch on again. */
    renew: (lease, t) => lease?.switched && left(lease, t) > 0 ? goesOn(lease, { ...lease, seen: t }) : give({ until: t + s.leaseMs, commitBy: t + (s.maxArmToPointMs ?? s.leaseMs), seen: t }),
    /** The same lease, with the hand seen now. */
    seen: (lease, t) => goesOn(lease, { ...lease, seen: t }),
    /** The hand has pointed, so the time it had to start pointing no longer counts. */
    pointed: (lease) => goesOn(lease, { ...lease, commitBy: Infinity }),
    /** Milliseconds left: 0 when there is no lease, when the hand was missed too long, or when the time is up. */
    left,
    /** What a press is made from, while the lease lasts. */
    pass: (lease, t) => lease && given.has(lease) && left(lease, t) > 0 ? {} : void 0
  };
}

// core/hand-model/own-fold.ts
var middle7 = (a) => [...a].sort((x, y) => x - y)[a.length >> 1];
function indexLead(image, aspect) {
  const wrist = image[0], palm2 = Math.hypot(image[9].x - wrist.x, (image[9].y - wrist.y) / aspect);
  const [index, middle32, ring, little] = [8, 12, 16, 20].map((i) => Math.hypot(image[i].x - wrist.x, (image[i].y - wrist.y) / aspect) / palm2);
  return { lead: index - Math.max(middle32, ring, little), together: middle32 - Math.max(ring, little) <= tune.ownFold.apartMax };
}
var NOT_YET = { start: false, on: false };
function createOwnFold() {
  let window = [], settled = [], last = -Infinity, before = NaN;
  let limits, state, whose, answer = NOT_YET;
  const reset = () => {
    window = [];
    settled = [];
    last = -Infinity;
    before = NaN;
    limits = void 0;
    state = void 0;
    answer = NOT_YET;
  };
  function learn(t, lead) {
    const { steady: steady2, steadyMs, spanMin, keep } = tune.ownFold;
    window = [...window.filter((one2) => t - one2.t <= 2 * steadyMs), { t, lead }];
    const now = window.filter((one2, i) => t - one2.t <= steadyMs || t - (window[i + 1]?.t ?? t) < steadyMs), leads = now.map((one2) => one2.lead);
    if (now.length < 3 || t - now[0]?.t < steadyMs || Math.max(...leads) - Math.min(...leads) > steady2) return;
    const at5 = middle7(leads), one = settled.at(-1);
    if (one && Math.abs(at5 - one.from) < spanMin / 2) {
      one.open = Math.min(one.open, at5);
      one.folded = Math.max(one.folded, at5);
    } else settled = [...settled, { from: at5, open: at5, folded: at5 }].slice(-keep);
  }
  function own() {
    const { spanMin, down, lift } = tune.ownFold, open = Math.min(...settled.map((one) => one.open)), span2 = Math.max(...settled.map((one) => one.folded)) - open, start = open + down * span2;
    return settled.length > 1 && span2 >= spanMin ? { start, letGo: open + lift * span2 } : void 0;
  }
  return {
    /** The same reading asked twice gives the same answer. */
    read({ t, side, lead, pointing, learn: sure }) {
      if (t === last && side === whose) return answer;
      if (t < last || t - last > tune.ownFold.forgetMs || side !== whose) reset();
      const passed = t - last, was = before;
      last = t;
      whose = side;
      if (!pointing || !Number.isFinite(lead)) {
        window = [];
        state = void 0;
        before = NaN;
        return answer = NOT_YET;
      }
      before = lead;
      if (sure) learn(t, lead);
      else window = [];
      const next = own();
      if (!state?.on && lead <= ((next ?? limits)?.letGo ?? lead)) limits = next;
      if (!limits) {
        state = void 0;
        return answer = NOT_YET;
      }
      state = stepTrigger(limits, state, { value: lead }, t);
      const pace = (lead - was) / passed, inMs = pace >= tune.ownFold.paceMin / 1e3 ? Math.max(0, limits.start - lead) / pace : void 0;
      return answer = { start: lead >= limits.start, on: state.on, ...inMs !== void 0 && { inMs }, down: limits.start, lift: limits.letGo };
    },
    reset
  };
}

// core/hand-model/press-curl.ts
function curlReader(config, page, readThumb = false) {
  const { profile: profileChoices, lead: effectiveGestureLead, preset: controlPreset } = page;
  const history2 = createCurlSignal(config.early);
  const angleCue = config.jointAngleCue ? createJointAngleCue(config.early.maxGapMs) : null;
  const learned = createLearn(profileChoices);
  const ownFold = createOwnFold();
  let lastSide, seenAt = -Infinity, qualified = null;
  const resetMotion = () => {
    palmSeen = null;
    history2.reset();
    angleCue?.reset();
    learned.reset();
    qualified = null;
    lastSide = null;
    seenAt = -Infinity;
  };
  let palmSeen = null;
  const resetCalibration = () => {
    resetMotion();
    ownFold.reset();
  };
  const read = ({ image, world, aspect: aspect2, t, handedness: side, learnable, inCrop, id, sessionRange, rangeArmed }, indexStraightNow) => {
    const useWorld = config.measure === "bend-world";
    const hand = useWorld ? world : image;
    if (hand?.length !== 21) {
      resetMotion();
      return { scores: {} };
    }
    const scale3 = useWorld ? 1 : aspect2;
    const [index, middle8, ring2, little] = [5, 9, 13, 17].map((k) => fingerCurl(hand, k, scale3, useWorld));
    const others = [middle8, ring2, little];
    if (![index, ...others].every(Number.isFinite)) {
      resetMotion();
      return { scores: {} };
    }
    const { bend: bend2 } = config, imageLimits = indexStraightNow === void 0 ? config.straightness : { ...config.straightness, indexStraight: indexStraightNow };
    const mean = others.reduce((sum, n2) => sum + n2, 0) / others.length;
    const value = useWorld || imageLimits.combine === "mean" ? mean : [...others].sort((a, b) => b - a)[imageLimits.combine === "straightest" ? 0 : 1];
    const level = (n2) => useWorld ? n2 / 180 : 1 - n2;
    const indexLevel = level(index), outerLevel = level(value), outer = others.map(level);
    const curlSignal = history2.push({ t, index: indexLevel, outer: outerLevel });
    const fixedDown = level(useWorld ? bend2.commitMean : imageLimits.curled);
    const fixedLift = level(useWorld ? bend2.liftMean : imageLimits.relaxedOpenMin ?? imageLimits.straight);
    const straightLimit = level(useWorld ? bend2.liftMean : imageLimits.straight);
    const indexLimit = level(useWorld ? bend2.indexMax : imageLimits.indexStraight);
    let downLimit = fixedDown;
    const liftLimit = fixedLift;
    const inside2 = learnable === true && inCrop !== false && !useWorld && profileChoices.enabled && config.adaptation.enabled && config.early.enabled;
    if (!inside2 || lastSide !== side || t <= seenAt || t - seenAt > 150) {
      learned.reset();
      qualified = null;
    }
    ;
    seenAt = t;
    lastSide = side;
    const previous = learned.limits(fixedDown, fixedLift);
    if (inside2 && previous.ready && index >= imageLimits.indexStraight && others.every((n2) => n2 >= imageLimits.straight)) qualified = previous;
    const measured = qualified ?? { ready: false };
    if (inside2 && measured.ready) downLimit = measured.down;
    let learnedMs = inside2 && measured.ready ? Math.round(effectiveGestureLead() * Math.min(1, Math.max(0, (outerLevel - measured.open) / measured.span))) : 0;
    const straight = (n2) => useWorld ? n2 <= bend2.liftMean : n2 >= imageLimits.straight;
    const curled = (n2) => useWorld ? bend2.startMin === null || n2 >= bend2.startMin : imageLimits.startMaxStraightness === null || n2 <= imageLimits.startMaxStraightness;
    const indexStraight = useWorld ? index <= bend2.indexMax : index >= imageLimits.indexStraight;
    const indexCurled = useWorld ? index >= bend2.fistIndexMin : index <= imageLimits.fistIndex && (imageLimits.fistIndexBendMin === null || fingerBend(image, 5, aspect2) >= imageLimits.fistIndexBendMin);
    const groupCurled = outerLevel >= fixedDown;
    const canPoint = indexStraight && others.every(curled);
    const fist = indexCurled && groupCurled && others.every(curled);
    const leads = !useWorld && profileChoices.enabled && config.adaptation.enabled ? indexLead(image, aspect2) : void 0;
    const own = leads && ownFold.read({ t, side, lead: leads.lead, pointing: indexStraight && leads.together, learn: learnable === true && inCrop !== false });
    const fullOpen = indexStraight && !own?.on && others.every(straight);
    const { relaxedOpenMin } = imageLimits;
    const liftLevel = useWorld || relaxedOpenMin === null ? outerLevel : Math.max(...outer);
    const relaxedOpen = !own?.on && liftLevel <= liftLimit;
    const victory = indexStraight && straight(middle8) && curled(ring2) && curled(little);
    const victoryFlash = indexStraight && straight(middle8) && level(ring2) > straightLimit + 0.025 && level(little) > straightLimit + 0.025;
    learned.observe({ t, indexStraight, fullOpen, outerLevel, canPoint, fist, victoryFlash, inside: inside2, side });
    const sensorMargin = inCrop === false && learnable === true && image[8]?.x >= 0 && image[8]?.x <= 1 && image[8]?.y >= 0 && image[8]?.y <= 1;
    const from = sessionRange?.observe({
      t,
      id,
      side,
      landmarks: image,
      aspect: aspect2,
      inside: inCrop === true || sensorMargin,
      confirmed: inside2 || sensorMargin,
      armed: rangeArmed && inside2,
      open: fullOpen && inside2,
      point: inside2 && canPoint && outerLevel >= fixedDown,
      fist: fist || victoryFlash,
      outerLevel
    });
    if (from) {
      from.baseMs = learnedMs;
      from.appliedMs = 0;
      if (profileChoices.session.timing && inside2 && rangeArmed && from.ready && canPoint && outerLevel >= downLimit && !fist && !victoryFlash && curlSignal.continuous && Number.isFinite(from.creditMs)) {
        learnedMs = Math.max(0, Math.min(effectiveGestureLead(), Math.round(effectiveGestureLead() * from.creditMs / 75)));
        from.appliedMs = learnedMs;
        from.fast = profileChoices.session.fast && controlPreset().fast && from.angularReady && from.closing && from.aligned && from.completion >= 0.85 && from.expected >= 0.95 && effectiveGestureLead() > 0;
      }
    }
    const scores = {
      point: Number(canPoint && (outerLevel >= downLimit || !!own?.start)),
      open: fullOpen ? 1 : relaxedOpen ? 0.75 : 0,
      fist: Number(fist),
      "four-curled": Number(!useWorld && [index, ...others].every((n2) => n2 <= imageLimits.fourCurledMax)),
      victory: Number(victory)
    };
    const earlyCandidates = {};
    if (config.early.enabled && curlSignal.continuous && !victoryFlash) {
      const { minRate, settleRate } = config.early, leadMs = effectiveGestureLead();
      const indexRate = curlSignal.index.rate, rate = curlSignal.outer.rate;
      const legacyRate = config.earlyRatePerSecond / (useWorld ? 180 : 1);
      const eta = timeTo;
      if (rate >= Math.max(minRate, legacyRate)) {
        const commit = eta(downLimit - outerLevel, rate);
        const indexClosing = Math.max(0, indexRate, curlSignal.index.recentRate);
        const indexProjected = indexLevel + indexClosing * leadMs / 1e3;
        const nearly = !!page.beforeLine?.() && level(mean) >= downLimit;
        if (canPoint && (nearly || commit <= leadMs) && indexProjected <= indexLimit) earlyCandidates.commit = nearly ? 0 : commit;
        if (indexCurled || indexClosing > settleRate && indexProjected >= indexLimit - 0.015) earlyCandidates.disarm = 0;
      } else if (rate <= -minRate) {
        const opening = -rate;
        const armOuter = eta(Math.max(...outer) - straightLimit, opening);
        const armIndex = indexStraight ? 0 : indexRate < -settleRate ? eta(indexLevel - indexLimit, -indexRate) : Infinity;
        const arm = Math.max(armOuter, armIndex);
        const lift = Math.max(eta(liftLevel - liftLimit, opening), armIndex);
        if (arm <= leadMs) earlyCandidates.arm = arm;
        if (lift <= leadMs) earlyCandidates.lift = lift;
      }
      if (canPoint && own?.inMs !== void 0 && (page.beforeLine?.() ? own.start : own.inMs <= leadMs)) earlyCandidates.commit = Math.min(earlyCandidates.commit ?? Infinity, own.inMs);
    }
    const exit = handLeaving(palmSeen && palmSeen.t < t ? palmSeen : palmSeen?.before, image, t);
    if (exit.seen) palmSeen = { ...exit.seen, before: palmSeen && palmSeen.t < t ? { t: palmSeen.t, x: palmSeen.x, y: palmSeen.y } : palmSeen?.before };
    if (exit.leaving) learnedMs = 0;
    const thumb = readThumb && fist && [1, 2, 3, 4].every((i) => validPoint(image[i])) ? thumbDirection(image, aspect2) : null;
    const liftScore = void 0;
    return {
      closureSupport: !useWorld && index <= 0.96 && others.filter((n2) => n2 <= imageLimits.curled).length >= 2,
      scores: thumb ? { ...scores, [`thumbs-${thumb}`]: 1 } : scores,
      curl: value,
      from,
      learnedMs,
      personalReady: measured.ready,
      downLimit,
      leaving: exit.leaving,
      curlSignal,
      earlyCandidates,
      indexStraightness: useWorld ? void 0 : index,
      angleCue: angleCue?.push(hand, scale3, t),
      liftScore
    };
  };
  return Object.assign(read, { resetCalibration, resetMotion });
}

// core/hand-model/press-guards.ts
function observedPointRelease(context, config) {
  const r = context.reading;
  const signal2 = r?.curlSignal;
  return !!(config.curl.early.enabled && config.latch && config.commit === "point" && config.lift === "open" && !context.pending && !context.edge && !context.resuming && r?.raw.lift && !r.raw.commit && !r.raw.disarm && !r.fist && r.readings.lift?.shape === 1 && signal2?.continuous && signal2.outer.recentRate < 0 && signal2.outer.rate <= 0);
}
function a24StockPoint(config) {
  return config.a25GesturePreview === true && config.curl.early.enabled && !!config.latch && config.commit === "point" && config.lift === "open";
}
function a24PointMayCommit(context) {
  const r = context.reading;
  if (!r?.raw.commit || !r.facing || r.raw.disarm || r.raw.lift || r.fist || r.angleCue?.pose === "fist" || r.earlyCandidates?.disarm !== void 0) return false;
  return r.nativePoint >= 0.5 || !!r.angleCue?.commit || r.p6Edge === "pointerdown" || (context.holds.commit?.frames ?? 0) >= 2;
}
function a24CorroboratedRelease(context, config) {
  const r = context.reading, signal2 = r?.curlSignal;
  return !!(!context.pending && !context.edge && !context.resuming && context.priorCommit && r?.facing && r.nativeOpen >= 0.55 && !r.raw.commit && !r.raw.disarm && !r.fist && r.angleCue?.pose !== "fist" && signal2?.continuous && signal2.outer.rate <= 0 && signal2.outer.recentRate <= -config.curl.early.minRate && (r.raw.lift || r.earlyCandidates?.lift <= config.curl.early.leadMs));
}
function pressGuards(config, leadMs, rules, beforeLine) {
  const { sharedShape, canArm, canDisarm, rejected } = rules;
  const ready2 = (c, role) => rules.ready(c, role, leadMs, beforeLine);
  const a24 = a24StockPoint(config);
  const screen = () => config.lease.enabled && config.lease.scope === "screen";
  return {
    newArm: ({ context }) => canArm(context) && (!!context.reading?.held.arm || !config.timing && ready2(context, "arm")),
    renewArm: ({ context }) => canArm(context) && !sharedShape(context) && !!context.reading?.held.arm,
    renewOnLift: ({ context }) => {
      const reading2 = context.reading;
      return canArm(context) && !sharedShape(context) && !!reading2 && !!(reading2.held.arm || config.arm === config.lift && reading2.held.lift && reading2.facing && (config.latch || !reading2.raw.commit));
    },
    commit: ({ context }) => !context.edge && !context.pending && !!context.neutral && !context.blocked && !!context.reading && !context.reading.raw.disarm && !context.reading.fist && (!!beforeLine?.() && ready2(context, "commit") || !!context.reading.raw.commit && (a24 ? !!context.reading.held.commit && a24PointMayCommit(context) : !!context.reading.held.commit || ready2(context, "commit"))),
    heldLift: ({ context }) => context.pending?.role !== "commit" && !!context.liftNeutral && (!!context.reading?.held.lift || observedPointRelease(context, config) || a24 && a24CorroboratedRelease(context, config)),
    previewLift: ({ context }) => !!context.liftNeutral && ready2(context, "lift"),
    rejectedArm: ({ context, event }) => context.pending?.role === "arm" && event.type === "VERIFY" && rejected(context, event.allowCommit),
    rejectedDown: ({ context, event }) => context.pending?.role === "commit" && event.type === "VERIFY" && rejected(context, event.allowCommit),
    lostArm: ({ context }) => context.pending?.role === "arm",
    commitReleased: ({ context }) => !!context.reading && !context.reading.raw.commit,
    disarm: ({ context }) => canDisarm(context),
    disarmScreenFromIdle: ({ context }) => screen() && canDisarm(context) && !sharedShape(context),
    geometryCancel: ({ context }) => !!context.reading?.stopInk || config.cancel.enabled && !!context.reading?.fist,
    screenAdmission: ({ context }) => !context.armBlocked,
    contactExpired: ({ context, event }) => !!event.contactExpired || context.pending?.role === "commit",
    usesLease: () => config.lease.enabled,
    leaseFree: () => !config.lease.enabled
  };
}

// core/hand-model/press-steady.ts
var KEPT2 = 5;
function readingPace(everyMs) {
  let last;
  const gaps = [];
  return (t) => {
    if (last !== void 0 && t > last) {
      gaps.push(t - last);
      if (gaps.length > KEPT2) gaps.shift();
    }
    last = t;
    return gaps.length > 0 && [...gaps].sort((a, b) => a - b)[gaps.length >> 1] <= everyMs + 0.5;
  };
}
function staysClosed(ms) {
  const shut = createTrigger({ start: 1, letGo: 1, holdMs: ms });
  return (closed, t) => shut.read(Number(closed), t);
}
var between3 = (image, aspect) => (p, q) => {
  const a = image[p], b = image[q];
  return Math.hypot((a.x - b.x) * aspect, a.y - b.y, ((a.z ?? 0) - (b.z ?? 0)) * aspect);
};
function indexLead2(image, aspect) {
  const far2 = between3(image, aspect);
  return (far2(0, 8) - Math.max(far2(0, 12), far2(0, 16), far2(0, 20))) / (far2(0, 9) || 1e-6);
}
function thumbGap(image, aspect) {
  const far2 = between3(image, aspect);
  return far2(4, 8) / (far2(0, 9) || 1e-6);
}
var REACH_GAP_MS = 400;
function reachLost({ ms, clear }) {
  const ahead = createTrigger({ start: 1, letGo: 1, holdMs: ms, keptMs: REACH_GAP_MS });
  let wasPoint = false;
  return (image, aspect, t, pointing) => {
    const lead = indexLead2(image, aspect);
    if (lead >= clear) wasPoint = true;
    return ahead.read(Number(wasPoint && lead < 0), t) && !pointing;
  };
}
function afterTwoRaised({ withinMs, lastedMs = 0 }, { straight, curled }) {
  let last = -Infinity, since = null;
  return (image, aspect, t) => {
    const [index, middle8, ring, little] = [5, 9, 13, 17].map((k) => fingerCurl(image, k, aspect, false));
    if (t < last || since !== null && t < since) {
      last = -Infinity;
      since = null;
    }
    if (index >= straight && middle8 >= straight && ring <= curled && little <= curled) {
      since ??= t;
      if (t - since >= lastedMs) last = t;
    } else since = null;
    return t - last <= withinMs;
  };
}

// core/hand-model/press-reader.ts
var roles = ["arm", "commit", "lift", "disarm"];
function fingertipReader(config) {
  let straight = /* @__PURE__ */ new Map(), previousT;
  const gap3 = createGapLimit(config.curl.early.maxGapMs);
  function reset() {
    straight = /* @__PURE__ */ new Map();
    previousT = void 0;
  }
  function read(input) {
    const { image, aspect, t, fingertip, handedness, mirrored } = input;
    if (previousT !== void 0 && t !== previousT && (gap3.tooLong(t - previousT) || t < previousT)) reset();
    if (Number.isFinite(t)) previousT = t;
    const bends2 = [1, 5, 9, 13, 17].map((k) => fingerBend(image, k, aspect));
    const i = [4, 8, 12, 16, 20].indexOf(fingertip);
    const valid3 = i >= 0 && bends2.every(Number.isFinite);
    const facing = facesCamera(image, handedness, mirrored, config.palmConeDeg, aspect);
    const enter = i === 0 ? 35 : 30;
    const exit = i === 0 ? 49 : 42;
    let sign = straight.get(enter);
    if (!sign) straight = /* @__PURE__ */ new Map([[enter, sign = createTrigger({ start: enter, letGo: exit, falls: true })]]);
    const extended = sign.read(bends2[i], t, { cancel: !valid3 || !facing });
    const fingers = bends2.slice(1);
    const open = valid3 && fingers.every((n2) => n2 <= 27) && (i !== 0 || bends2[0] <= enter);
    const fist = valid3 && fingers.every((n2) => n2 >= 58) && bends2[0] >= 34;
    const companion = bends2.some((n2, k) => k !== i && n2 >= (k === 0 ? 43 : 48));
    const raw = {
      arm: !!(facing && open),
      commit: !!(valid3 && facing && extended && companion && !open && !fist),
      lift: !!(facing && valid3 && !fist && (open || bends2[i] >= exit)),
      disarm: !!fist
    };
    const readings = Object.fromEntries(roles.map((role) => [role, {
      shape: Number(raw[role]),
      blend: Number(raw[role]),
      threshold: config.hold[role].score,
      holdMs: config.hold[role].holdMs
    }]));
    return {
      raw,
      readings,
      facing,
      nativeOpen: 0,
      nativePoint: 0,
      word: raw.commit ? "point" : open ? "open" : fist ? "fist" : "\u2013",
      earlyCandidates: {},
      fist
    };
  }
  return Object.assign(read, { resetMotion: reset, resetCalibration: reset });
}
function handSigns(config, page) {
  const readThumb = roles.some((role) => config[role]?.startsWith("thumbs-"));
  const curl2 = curlReader(config.curl, page, readThumb);
  let pinch = pinchSign(config.pinch);
  const { quick } = config.hold.commit, pace = quick ? readingPace(quick.everyMs) : null;
  const closedLong = staysClosed(config.cancel.closedMs ?? 0), outreach = config.reach ? reachLost(config.reach) : null;
  const { afterTwo } = config.hold.commit, wasTwo = afterTwo ? afterTwoRaised(afterTwo, config.curl.straightness) : null;
  const weights = config.weights;
  const useDetector = a24StockPoint(config) || roles.some((role) => (config.hold[role].mediapipeWeight ?? weights.mediapipe) > 0);
  const read = (input) => {
    const comesQuick = pace?.(input.t) ?? false;
    const shape = weights.curl ? curl2(input, comesQuick ? quick?.indexStraight : void 0) : { scores: {} };
    const detector = useDetector ? detectorScores(input).scores : {};
    const pinches = weights.pinch ? pinch(input).scores : {};
    const facing = facesCamera(input.image, input.handedness, input.mirrored, config.palmConeDeg, input.aspect);
    const { thumbApart } = config.curl.straightness, ring = thumbApart !== void 0 && input.image.length === 21 && thumbGap(input.image, input.aspect) < thumbApart;
    const raw = {}, readings = {};
    for (const role of roles) {
      const name = config[role], hold = config.hold[role];
      const scoreFor = (scores) => name && Object.hasOwn(scores, name) ? scores[name] : 0;
      const score = role === "lift" && name === "open" ? shape.liftScore ?? scoreFor(shape.scores) : scoreFor(shape.scores);
      const { mediapipeWeight } = hold;
      const match = scoreFor(detector);
      const total = weights.curl + weights.mediapipe + weights.pinch;
      const blend = mediapipeWeight !== void 0 ? score || (config.touchByPinch ? scoreFor(pinches) : 0) : total ? (weights.curl * score + weights.mediapipe * match + weights.pinch * scoreFor(pinches)) / total : 0;
      const bucket = config.timing && (role === "arm" || role === "disarm");
      const holdMs = bucket ? hold.holdMs : hold.holdMs * (1 - (mediapipeWeight ?? 0) * match);
      const credit = role === "commit" && facing && shape.scores.point === 1 && !shape.scores.fist && shape.curlSignal?.continuous ? shape.learnedMs || 0 : 0;
      readings[role] = { shape: score, blend, threshold: hold.score, holdMs: Math.max(0, holdMs - credit) };
      raw[role] = blend > 0 && blend >= hold.score && (role !== "arm" || facing);
    }
    if (ring) raw.arm = false;
    if (afterTwo && input.image.length === 21 && wasTwo?.(input.image, input.aspect, input.t)) {
      readings.commit = { ...readings.commit, holdMs: afterTwo.holdMs };
      if (shape.earlyCandidates) delete shape.earlyCandidates.commit;
    }
    let uncertainHold = false;
    const stockHold = config.timing && config.disarm === "four-curled" && config.commit === "point";
    if (stockHold) {
      const sdkFist = (detector.fist ?? 0) >= 0.6;
      const closed = raw.disarm || shape.scores.fist === 1 || sdkFist && shape.closureSupport;
      if (closed && !raw.commit && !raw.arm && !raw.lift) {
        raw.disarm = true;
        readings.disarm = { ...readings.disarm, shape: 1, blend: 1 };
      }
      if (sdkFist) {
        raw.commit = false;
        raw.arm = false;
      }
      uncertainHold = !raw.arm && !raw.disarm && !raw.commit && !raw.lift && !(detector.point >= 0.55 || detector.open >= 0.55 || detector.victory >= 0.55);
    }
    const outreached = !!stockHold && input.image.length === 21 && !!outreach?.(input.image, input.aspect, input.t, !!raw.commit);
    if (outreached) {
      raw.lift = true;
      readings.lift = { ...readings.lift, holdMs: 0 };
    }
    const { closedLead } = config.cancel, closedLook = !!stockHold && (!!raw.disarm || detector.fist >= 0.6);
    const fistNow = closedLook && closedLead !== void 0 && input.image.length === 21 && indexLead2(input.image, input.aspect) < closedLead;
    const word = Object.entries({ ...detector, ...shape.scores, ...pinches }).filter(([, value]) => value >= 0.75).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "\u2013";
    return {
      readings,
      raw,
      facing,
      uncertainHold,
      stopInk: closedLong(closedLook, input.t) || fistNow,
      ...pace ? { quick: comesQuick } : {},
      ...outreach ? { outreached } : {},
      nativeOpen: detector.open ?? 0,
      nativePoint: detector.point ?? 0,
      word,
      curl: shape.curl,
      from: shape.from,
      learnedMs: shape.learnedMs,
      personalReady: shape.personalReady,
      downLimit: shape.downLimit,
      leaving: shape.leaving,
      curlSignal: shape.curlSignal,
      earlyCandidates: shape.earlyCandidates,
      angleCue: shape.angleCue,
      indexStraightness: shape.indexStraightness,
      fist: shape.scores.fist === 1
    };
  };
  return Object.assign(read, {
    resetMotion() {
      curl2.resetMotion();
      pinch = pinchSign(config.pinch);
    },
    resetCalibration: curl2.resetCalibration
  });
}

// core/hand-model/press-still.ts
var GAP_MS = 150;
var DOWN_SHARE = 0.4;
function pressStill({ ms, radius }) {
  const spots = /* @__PURE__ */ new Map();
  return {
    read(input, reading2, t, { armed, down, pressing }) {
      const tip = input.holdTip ?? input.image?.[8] ?? { x: NaN, y: NaN };
      const closed = !!(reading2.stopInk || reading2.raw.disarm || reading2.fist);
      const able = armed && !closed && input.inCrop !== false && (down || !pressing && input.onBoard !== false);
      const was = spots.get(input.id);
      const edge = down ? radius * DOWN_SHARE : radius, rule = { start: edge, letGo: edge, falls: true, holdMs: ms, keptMs: GAP_MS };
      const strayed = was ? Math.hypot(tip.x - was.x, (tip.y - was.y) / (input.aspect ?? 1)) : 0, rest = stepTrigger(rule, was?.rest, { value: strayed, cancel: !able }, t);
      const spot2 = was && rest.matching ? { ...was, rest } : { x: tip.x, y: tip.y, rest: stepTrigger(rule, void 0, { value: 0 }, t), done: !able || !was };
      spots.set(input.id, spot2);
      const due = !spot2.done && spot2.rest.on;
      if (due) Object.assign(spot2, { x: tip.x, y: tip.y, done: true });
      const lift = down && (due || input.inCrop === false), commit = down ? !lift : due;
      const at5 = reading2.readings;
      return {
        ...reading2,
        earlyCandidates: {},
        angleCue: null,
        from: null,
        learnedMs: 0,
        raw: { ...reading2.raw, commit, lift },
        readings: { ...at5, commit: { ...at5.commit, holdMs: 0 }, lift: { ...at5.lift, holdMs: 0 } },
        // Resting is the sign, already held for ms: the two pointing readings asked of a quick press don't apply.
        ..."quick" in reading2 ? { quick: false } : {}
      };
    },
    forget(id) {
      spots.delete(id);
    }
  };
}

// core/hand-model/press-coordinator.ts
function selectEarlyExit(table, candidates, facing) {
  if (!table || !candidates) return void 0;
  const possible2 = ["arm", "commit", "lift", "disarm"].filter((role2) => {
    if (candidates[role2] === void 0 || role2 === "arm" && !facing) return false;
    const entries = Reflect.get(table, role2.toUpperCase());
    return [entries].flat().some((rule) => typeof rule === "string" || !!rule && typeof rule === "object" && "target" in rule && !!rule.target);
  });
  const [role] = possible2;
  return possible2.length === 1 && role && role !== "disarm" ? { role, eta: candidates[role] } : void 0;
}
function pressCoordinator(config, { arming, range: sessionRange, states, spawn, reader: readerFor }) {
  const actors = /* @__PURE__ */ new Map();
  const readers = /* @__PURE__ */ new Map();
  const { scope, enabled } = config.lease;
  const screen = enabled && scope === "screen";
  let screenLease;
  const still = config.holdPress?.enabled ? pressStill(config.holdPress) : null;
  const bent = /* @__PURE__ */ new Map();
  function endIfPointLost(id, actor, t) {
    const { indexBentMs, indexBentBelow } = config.cancel;
    const index = actor.getSnapshot().context.reading?.indexStraightness;
    if (!indexBentMs || !actor.getSnapshot().hasTag("touching") || !(index < indexBentBelow)) {
      bent.delete(id);
      return;
    }
    const seen2 = bent.get(id);
    const since = seen2 && t - seen2.last <= 150 ? seen2.since : t;
    bent.set(id, { since, last: t });
    if (t - since >= indexBentMs) {
      bent.delete(id);
      actor.send({ type: "CANCEL", reason: "index-bent" });
    }
  }
  function forget(id) {
    bent.delete(id);
    still?.forget(id);
    sessionRange?.cut(id);
    actors.get(id)?.stop();
    actors.delete(id);
    readers.delete(id);
  }
  const isDown = (id) => actors.get(id)?.getSnapshot().hasTag("touching") === true;
  const isArmed = (id) => actors.get(id)?.getSnapshot().hasTag("slot") === true;
  function earlyDeadline() {
    let earliest;
    for (const actor of actors.values()) {
      const pending = actor.getSnapshot().context.pending;
      if (pending?.role === "commit") earliest = Math.min(earliest ?? Infinity, pending.until);
    }
    return earliest;
  }
  function expireEarly(t) {
    const expired = /* @__PURE__ */ new Map();
    for (const [id, actor] of actors) {
      const pending = actor.getSnapshot().context.pending;
      if (pending?.role !== "commit" || t < pending.until) continue;
      actor.send({ type: "TICK", t, visible: false });
      actor.send({ type: "VERIFY", allowCommit: false });
      const edge = actor.getSnapshot().context.edge;
      if (edge?.type === "pointercancel") expired.set(id, edge);
    }
    return expired;
  }
  function cut(id, reason, preserve) {
    const actor = actors.get(id);
    const down = isDown(id);
    actor?.send(reason === "lost" ? { type: "HAND_LOST", contactExpired: true } : { type: "CANCEL", reason });
    sessionRange?.cut(id);
    readers.get(id)?.resetMotion();
    const edge = down ? actor?.getSnapshot().context.edge : void 0;
    if (!preserve) forget(id);
    return edge;
  }
  function update(inputs, t, allowCommit = true) {
    const live = new Set(inputs.map((input) => input.id));
    const previouslyDown = new Set([...actors.keys()].filter(isDown));
    const expired = /* @__PURE__ */ new Set();
    if (screen && !arming.left(screenLease, t)) screenLease = void 0;
    else if (screenLease && inputs.length) screenLease = arming.seen(screenLease, t);
    for (const [id, actor] of actors) {
      const previous = actor.getSnapshot().context.lease;
      actor.send({ type: "TICK", t, visible: live.has(id), screenLease });
      if (previous && (screen ? !screenLease : !arming.left(previous, t))) {
        actor.send({ type: "LEASE_END" });
        expired.add(id);
      }
      if (!live.has(id)) {
        actor.send({ type: "HAND_LOST", contactExpired: false });
        sessionRange?.cut(id);
        readers.get(id)?.resetMotion();
      }
    }
    let pressing = previouslyDown.size > 0;
    const seen2 = inputs.map((input) => {
      const { id } = input;
      const actor = actors.get(id) ?? spawn();
      actors.set(id, actor);
      const reader = readers.get(id) ?? readerFor(input);
      readers.set(id, reader);
      const before = actor.getSnapshot(), measured = reader({ ...input, sessionRange, rangeArmed: isArmed(id) });
      const reading2 = still ? still.read(input, measured, t, { armed: isArmed(id), down: previouslyDown.has(id), pressing }) : measured;
      pressing ||= !!reading2.raw.commit;
      const table = states[String(before.value)]?.on;
      const early = config.curl.early.enabled && selectEarlyExit(table, reading2.earlyCandidates ?? void 0, reading2.facing) || void 0;
      reading2.earlyProposal = early?.role;
      const outsideStart = input.inCrop === false && !previouslyDown.has(id);
      actor.send({
        type: before.context.reading ? "OBSERVE" : "HAND_BACK",
        t,
        reading: reading2,
        allowCommit: allowCommit && !outsideStart,
        outsideStart,
        ...input.strayed && { strayed: true },
        early
      });
      if (before.context.pending) actor.send({ type: "VERIFY", allowCommit });
      return { id, actor, outsideStart };
    });
    const disarmed = /* @__PURE__ */ new Set();
    for (const { id, actor } of seen2) {
      const previous = actor.getSnapshot().context.edge;
      actor.send({ type: "DISARM" });
      const edge = actor.getSnapshot().context.edge;
      if (edge !== previous && edge?.reason === config.disarm) disarmed.add(id);
    }
    if (screen && disarmed.size) {
      screenLease = void 0;
      for (const actor of actors.values()) actor.send({ type: "SCREEN_DISARM" });
    }
    const screenClear = !screen || !seen2.some(({ actor }) => actor.getSnapshot().context.reading?.raw.disarm);
    let slots = [...actors.values()].filter((actor) => actor.getSnapshot().hasTag("slot")).length;
    const armedByGesture = /* @__PURE__ */ new Set();
    for (const { id, actor, outsideStart } of seen2) {
      const before = actor.getSnapshot();
      if (before.context.edge?.type === "pointercancel" || expired.has(id)) continue;
      const heldSlot = before.hasTag("slot");
      if (!heldSlot) actor.send({ type: slots < config.maxArmed ? "SLOT_FREED" : "SLOT_TAKEN" });
      if (!outsideStart && screenClear && (heldSlot || slots < config.maxArmed)) {
        if (!heldSlot && screenLease) actor.send({ type: "SCREEN_ARM", lease: screenLease });
        actor.send({ type: "ARM", t });
        if (screen && actor.getSnapshot().context.lease !== before.context.lease) {
          screenLease = actor.getSnapshot().context.lease;
        }
      }
      if (!heldSlot && actor.getSnapshot().hasTag("slot")) {
        slots++;
        if (enabled) armedByGesture.add(id);
      }
    }
    if (screenClear && screenLease) for (const { id, actor } of seen2) {
      if (slots >= config.maxArmed) break;
      if (!actor.getSnapshot().matches("disarmed") || expired.has(id)) continue;
      actor.send({ type: "SCREEN_ARM", lease: screenLease });
      if (actor.getSnapshot().hasTag("slot")) {
        slots++;
        armedByGesture.add(id);
      }
    }
    const decisions = /* @__PURE__ */ new Map();
    for (const { id, actor } of seen2) {
      actor.send({ type: "GEOMETRY_CANCEL" });
      if (config.curl.early.enabled) actor.send({ type: "PREVIEW_LIFT" });
      actor.send({ type: "LIFT" });
      actor.send({ type: "COMMIT" });
      endIfPointLost(id, actor, t);
      const snapshot2 = actor.getSnapshot();
      const { context } = snapshot2;
      const armed = snapshot2.hasTag("slot"), edge = context.edge;
      if (screen && screenLease && edge?.type === "pointerdown") screenLease = arming.pointed(screenLease);
      const role = armed ? "disarm" : "arm", bucket = context.buckets[role];
      const holdTimer = config.timing && (bucket?.matching || bucket?.paused) && !snapshot2.matches("ignored") && !context.shared && (armed || !context.armBlocked) && bucket.level < config.timing[role].fillMs ? { action: armed ? "off" : "on", progress: bucket.level / config.timing[role].fillMs, confirmed: false } : void 0;
      decisions.set(id, {
        holdTimer,
        armed,
        down: snapshot2.hasTag("touching"),
        ignored: snapshot2.matches("ignored"),
        armProgress: !armed && !snapshot2.matches("ignored") ? (context.buckets.arm?.level ?? 0) / (config.timing?.arm.fillMs ?? 1) : 0,
        disarmProgress: armed ? context.progress : 0,
        disarmHolding: armed && (!!context.reading?.raw.disarm || !!config.timing && context.progress > 0),
        disarmedByGesture: disarmed.has(id),
        armedByGesture: armedByGesture.has(id),
        early: context.pending?.role,
        edge: edge?.type !== "pointercancel" || previouslyDown.has(id) ? edge : void 0,
        reading: context.reading
      });
    }
    const cancelled = (id) => previouslyDown.has(id) ? actors.get(id)?.getSnapshot().context.edge : void 0;
    return { decisions, cancelled };
  }
  return {
    update,
    isDown,
    isArmed,
    /** What this hand may press with now. Nothing for a hand that is not switched on, whatever else says that it presses. */
    pass: (id, t) => enabled ? arming.pass(actors.get(id)?.getSnapshot().context.lease, t) : armedBySettings(),
    /** The switch: this hand is on for `ms`, as if it had shown its open palm, and no longer. 0 ms: it is off from the next reading on. */
    switchOn(id, t, ms, signs = true) {
      const actor = actors.get(id);
      if (!actor || !enabled || screen) return false;
      const lease = arming.switchOn(t, ms, signs);
      if (isArmed(id)) actor.send({ type: "TICK", t, visible: true, screenLease: lease });
      else if (ms > 0 && [...actors.keys()].filter(isArmed).length < config.maxArmed) actor.send({ type: "SCREEN_ARM", lease });
      return isArmed(id);
    },
    /** Milliseconds left of what the switch gave this hand. */
    switchedOnMs(id, t) {
      const lease = actors.get(id)?.getSnapshot().context.lease;
      return lease?.switched && isArmed(id) ? arming.left(lease, t) : 0;
    },
    cut,
    forget,
    earlyDeadline,
    expireEarly,
    disposeRange: () => sessionRange?.dispose(),
    resetCalibration() {
      sessionRange?.reset();
      for (const reader of readers.values()) reader.resetCalibration();
    },
    remaining(t) {
      if (screen) return arming.left(screenLease, t);
      return Math.max(0, ...Array.from(actors.values(), (actor) => arming.left(actor.getSnapshot().context.lease, t)));
    },
    reset() {
      sessionRange?.reset();
      for (const id of actors.keys()) forget(id);
      screenLease = void 0;
    }
  };
}

// core/hand-model/press-actions.ts
function pressActions(config, { rules, arming, hold: updateBucket, p6 }) {
  const { sharedShape, blockedAtArm, pendingFor, rejected } = rules;
  const cancel = (reason) => ({ type: "pointercancel", reason });
  const roles2 = ["arm", "commit", "lift", "disarm"];
  const fresh2 = () => ({
    holds: {},
    buckets: {},
    progress: 0,
    t: 0,
    neutral: !config.neutralBeforeCommit,
    priorCommit: false,
    blocked: false,
    armBlocked: false,
    shared: false,
    liftNeutral: true,
    resuming: false,
    lease: void 0,
    reading: void 0,
    early: void 0,
    pending: void 0
  });
  return {
    fresh: fresh2,
    moves: {
      tick: ({ context, event }) => {
        const lease = context.lease && (event.screenLease ?? (event.visible ? arming.seen(context.lease, event.t) : context.lease));
        return { t: event.t, edge: void 0, lease };
      },
      observe: ({ context, event }) => {
        const { reading: reading2, t, allowCommit, early } = event;
        const holds = {}, held2 = {};
        const buckets = {}, pressFrames = framesNeeded(config, "commit", reading2);
        for (const role of roles2) {
          if (config.timing && (role === "arm" || role === "disarm")) {
            const timing = config.timing[role];
            const allowed = role !== "arm" || !event.outsideStart;
            const bucket = updateBucket(
              role === "arm" && event.strayed ? void 0 : context.buckets[role],
              timing,
              t,
              allowed && reading2.raw[role],
              allowed && !!reading2.uncertainHold
            );
            buckets[role] = bucket;
            held2[role] = bucket.matching && comesWithin({ holdMs: timing.fillMs }, { level: bucket.level, frames: 1 }, 0, 0);
            continue;
          }
          const frames = role === "commit" ? pressFrames : config.hold[role].frames;
          const { holdMs: holdMs2 } = reading2.readings[role];
          const leaves = role === "commit" && !!reading2.leaving;
          const before = role === "arm" && event.strayed ? void 0 : context.holds[role], was = before && { t, on: false, matching: true, level: t - before.t, frames: before.frames, lastMatch: t };
          const sign = stepTrigger({ start: 1, letGo: 1, holdMs: holdMs2, frames }, was, { value: Number(reading2.raw[role]), cancel: role === "commit" && !allowCommit || leaves }, t);
          if (sign.matching) holds[role] = { t: before?.t ?? t, frames: sign.frames };
          else if (leaves && reading2.raw.commit && allowCommit && context.holds.commit && !context.reading?.leaving) {
            holds.commit = context.holds.commit;
          }
          held2[role] = sign.on;
        }
        const shown = (role, frames) => comesWithin({ frames }, { level: 0, frames: holds[role]?.frames ?? 0 }, 0, 0);
        if (p6() && config.curl.early.enabled && config.commit === "point" && config.lift === "open" && reading2.curlSignal?.continuous && !reading2.raw.disarm && !reading2.fist && !context.resuming && !context.edge) {
          const trend = reading2.curlSignal.outer;
          if (allowCommit && !held2.commit && !reading2.leaving && reading2.raw.commit && !reading2.raw.lift && reading2.earlyCandidates?.commit === 0 && reading2.earlyCandidates?.disarm === void 0 && trend.rate >= config.curl.early.minRate && trend.recentRate > 0 && shown("commit", pressFrames)) {
            held2.commit = true;
            reading2.p6Edge = "pointerdown";
          } else if (!held2.lift && reading2.raw.lift && !reading2.raw.commit && (reading2.earlyCandidates?.lift === 0 || reading2.readings.lift.shape === 1 && trend.recentRate <= -config.curl.early.minRate) && shown("lift", config.hold.lift.frames)) {
            held2.lift = true;
            reading2.p6Edge = "pointerup";
          }
        }
        if (reading2.from?.fast && !reading2.leaving && allowCommit && reading2.facing && reading2.raw.commit && !reading2.raw.lift && !reading2.fist && !reading2.raw.disarm && !context.resuming && !context.edge && !context.pending && !held2.commit && shown("commit", pressFrames) && reading2.readings.commit.shape === 1 && reading2.curlSignal?.continuous) {
          held2.commit = true;
          reading2.from.accepted = true;
        }
        const cue = reading2.angleCue;
        if (cue && config.curl.early.enabled && !context.resuming && !context.edge && !context.pending && !reading2.fist && !reading2.raw.disarm && cue.pose !== "fist") {
          if (allowCommit && !reading2.leaving && reading2.facing && cue.commit && reading2.raw.commit && !reading2.raw.lift && !held2.commit && shown("commit", pressFrames)) {
            held2.commit = true;
            reading2.angleEdge = reading2.p6Edge = "pointerdown";
          } else if (cue.lift && !reading2.raw.commit && !held2.lift && config.hold.lift.frames === 1) {
            held2.lift = true;
            reading2.angleEdge = reading2.p6Edge = "pointerup";
          }
        }
        const start2 = holds.disarm, { holdMs } = reading2.readings.disarm;
        const progress2 = config.timing ? buckets.disarm.level / config.timing.disarm.fillMs : start2 ? Math.min(
          1,
          start2.frames / config.hold.disarm.frames,
          holdMs ? (t - start2.t) / holdMs : 1
        ) : 0;
        const relift = context.relift && (reading2.raw.commit || context.relift !== "once" && "once");
        return {
          reading: { ...reading2, held: held2 },
          holds,
          buckets,
          progress: progress2,
          early: allowCommit || early?.role !== "commit" ? early : void 0,
          priorCommit: context.reading?.raw.commit ?? false,
          // A held point entering from outside cannot become a new press.
          blocked: reading2.raw.commit && (context.blocked || context.resuming || !!context.relift || event.outsideStart === true),
          neutral: context.neutral || !reading2.raw.commit,
          armBlocked: context.armBlocked && reading2.raw.arm,
          shared: context.shared && (reading2.raw.arm || reading2.raw.disarm),
          liftNeutral: context.liftNeutral || !reading2.raw.lift,
          resuming: false,
          ...context.relift !== void 0 && { relift }
        };
      },
      arm: ({ context, event }) => {
        return {
          lease: arming.start(event.t),
          shared: sharedShape(context),
          blocked: blockedAtArm(context),
          pending: context.reading?.held.arm ? void 0 : pendingFor(context, "arm"),
          buckets: { arm: context.buckets.arm },
          progress: 0
        };
      },
      renew: ({ context, event }) => {
        return { lease: arming.renew(context.lease, event.t) };
      },
      screenArm: ({ context, event }) => {
        return { lease: event.lease, blocked: blockedAtArm(context), buckets: { arm: context.buckets.arm }, progress: 0 };
      },
      commit: ({ context }) => ({
        lease: context.lease && context.reading?.held.commit ? arming.pointed(context.lease) : context.lease,
        edge: { type: "pointerdown" },
        liftNeutral: !config.latch || config.commit !== config.lift,
        pending: context.reading?.held.commit ? void 0 : pendingFor(context, "commit")
      }),
      lift: ({ context }) => ({
        edge: { type: "pointerup" },
        blocked: !!context.reading?.raw.commit,
        pending: void 0
      }),
      previewLift: ({ context }) => ({ pending: pendingFor(context, "lift") }),
      verify: ({ context, event }) => {
        const { pending, reading: reading2 } = context;
        if (!pending) return {};
        const { role } = pending;
        if (reading2?.held[role] && !rejected(context, event.allowCommit)) {
          const lease = context.lease && role === "commit" ? arming.pointed(context.lease) : context.lease;
          return { pending: void 0, lease };
        }
        return { pending: rejected(context, event.allowCommit) ? void 0 : { ...pending, sawShape: pending.sawShape || !!reading2?.raw[role] } };
      },
      rejectArm: () => ({ ...fresh2(), edge: cancel("early-arm") }),
      rejectDown: ({ context }) => ({ ...fresh2(), lease: context.lease, resuming: true, edge: cancel("early-commit") }),
      disarm: ({ context }) => ({
        lease: void 0,
        holds: {},
        buckets: {},
        progress: 0,
        pending: void 0,
        shared: sharedShape(context),
        armBlocked: sharedShape(context) ? context.armBlocked : !!context.reading?.raw.arm,
        edge: cancel(config.disarm ?? "disarm")
      }),
      screenDisarm: ({ context }) => ({
        lease: void 0,
        holds: {},
        buckets: {},
        progress: 0,
        pending: void 0,
        armBlocked: context.armBlocked || !!context.reading?.raw.arm,
        edge: cancel(config.disarm ?? "disarm")
      }),
      leaseEnd: () => ({ lease: void 0, buckets: {}, progress: 0, pending: void 0, edge: cancel("lease") }),
      geometryCancel: () => ({ pending: void 0, edge: cancel("fist-geometry") }),
      cut: ({ context, event }) => {
        return {
          ...fresh2(),
          lease: context.lease,
          armBlocked: context.armBlocked,
          resuming: true,
          ...event.reason === "jump" && { relift: true },
          edge: cancel(event.reason)
        };
      },
      lost: ({ context }) => {
        const timing = config.timing;
        const buckets = timing ? {
          arm: updateBucket(context.buckets.arm, timing.arm, context.t, false, true),
          disarm: updateBucket(context.buckets.disarm, timing.disarm, context.t, false, true)
        } : {};
        return { reading: void 0, holds: {}, buckets, progress: 0, pending: void 0, early: void 0 };
      },
      // Decide the terminal edge once. An expired stock stroke ends at the
      // last admitted contact sample. No transport cancel precedes this lift.
      lostContact: () => ({ edge: config.finishOnLoss ? { type: "pointerup", reason: "lost" } : cancel("lost") })
    }
  };
}

// core/hand-model/track.ts
var number = (s, key) => {
  const v = s[key];
  if (typeof v !== "number" || !Number.isFinite(v)) throw new Error(`Setting core.${s.stage}.${s.part}.${key} is missing or not a number`);
  return v;
};
var isPoint = (p) => !!p && Number.isFinite(p.x) && Number.isFinite(p.y) && (p.z === void 0 || Number.isFinite(p.z));
var rapierEngine = (R) => ({
  name: "rapier",
  create(s) {
    const lead = rapierLead(R, desp, { horizonMs: number(s, "horizonMs"), alpha: number(s, "alpha"), maxLead: number(s, "maxLead"), dampingPerS: number(s, "dampingPerS"), brakeGain: number(s, "brakeGain"), accelMs: number(s, "accelMs"), speedGate: number(s, "speedGate"), stepMs: number(s, "stepMs") });
    return { step: ({ t, points }) => lead.update({ t, hands: [points] }).hands[0] ?? [], dispose: () => {
      lead.reset();
    } };
  },
  lookAhead: (createDesp, options) => rapierLead(R, createDesp, options)
});
var PARTS = {
  "ik/fittedHand": (_, { fittedHand }) => {
    if (!fittedHand) throw new Error("Setting fittedHand is missing");
    const hand = createFittedHand(fittedHand);
    return { run({ frame: frame3, points }) {
      if (frame3.source !== "hand") return `no bones known for ${frame3.source}`;
      if (points.length !== 21) return `needs 21 points, got ${points.length}`;
      const fit = hand.update({ t: frame3.t, label: frame3.label ?? null, image: points, world: frame3.world ?? null, aspect: frame3.aspect });
      return fit.points ? { points: fit.points, fit } : fit.why;
    } };
  },
  "smoothing/oneEuro": (s) => {
    const options = { minCutoff: number(s, "minCutoff"), beta: number(s, "beta") }, axes = [];
    return { run: ({ frame: frame3, points }) => ({ points: points.map((p, i) => {
      const [x, y, z] = axes[i] ??= [oneEuro(options), oneEuro(options), oneEuro(options)];
      return { x: x.filter(p.x, frame3.t), y: y.filter(p.y, frame3.t), ...p.z === void 0 ? {} : { z: z.filter(p.z, frame3.t) } };
    }) }) };
  },
  "prediction/desp": (s) => {
    const options = { alpha: number(s, "alpha"), predict_ms: number(s, "horizonMs"), max_lead: number(s, "maxLead") }, each = [];
    return { run: ({ frame: frame3, points }) => ({ ahead: points.map((p, i) => {
      const q = (each[i] ??= desp(options)).update({ t: frame3.t, point: p });
      return { ...p, x: q.x, y: q.y };
    }) }) };
  },
  "prediction/physics": (s, { engines = {} }) => {
    const name = String(s["engine"]), engine = Object.hasOwn(engines, name) ? engines[name] : void 0;
    if (!engine) throw new Error(`Physics engine "${name}" is not here. Available: ${Object.keys(engines).join(", ") || "none"}`);
    const body = engine.create(s);
    return {
      run({ frame: frame3, points }) {
        const ahead = body.step({ t: frame3.t, points });
        if (ahead.length !== points.length || !ahead.every(isPoint)) throw new Error(`Physics engine "${name}" gave back broken points`);
        return { ahead };
      },
      dispose: () => {
        body.dispose();
      }
    };
  }
};
function createPointRefinery(options = {}, shape = options) {
  const banks = /* @__PURE__ */ new Map();
  const refine = (points, key, t) => Array.isArray(points) ? points.map((point, i) => {
    if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.y)) return null;
    const id = `${key}:${i}`;
    let bank = banks.get(id);
    if (!bank) banks.set(id, bank = oneEuroAlong(options));
    return { ...point, ...bank.filter(point, t) };
  }).filter((p) => p !== null) : [];
  return {
    update(frame3) {
      const t = Number.isFinite(frame3.t) ? frame3.t : 0;
      return { ...frame3, t, hands: (frame3.hands ?? []).map((h, i) => refine(h, `hand:${i}`, t)), pose: frame3.pose ? refine(frame3.pose, "pose", t) : frame3.pose, refined: true };
    },
    /** A smoother for numbers that belong together, such as the bones of one finger. */
    together: () => oneEuroTogether(shape),
    resetLandmark(index) {
      banks.delete("hand:0:" + index);
    },
    reset() {
      for (const filter of banks.values()) filter.reset();
      banks.clear();
    }
  };
}
function createCore(settings, tools = {}) {
  if (!Array.isArray(settings?.stages) || !Number.isFinite(settings.forgetAfterMs)) throw new Error("Setting core needs stages and forgetAfterMs");
  const stages = settings.stages.filter((s) => s.on), make = stages.map((s) => {
    const part = PARTS[`${s.stage}/${s.part}`];
    if (!part) throw new Error(`Setting core.stages names an unknown part "${s.stage}/${s.part}". Known: ${Object.keys(PARTS).join(", ")}`);
    return () => part(s, tools);
  });
  make.forEach((m) => m().dispose?.());
  const live = /* @__PURE__ */ new Map();
  const drop = (key) => {
    live.get(key)?.parts.forEach((p) => p.dispose?.());
    live.delete(key);
  };
  return {
    /** One frame of one finger, hand or body in; what was measured and what is expected out. Null when the frame can't be used. */
    update(frame3) {
      const key = frame3.source + ":" + frame3.id, points = frame3.points;
      if (!points?.length || !points.every(isPoint) || !Number.isFinite(frame3.t)) {
        drop(key);
        return null;
      }
      for (const [k, v] of live) if (k !== key && frame3.t - v.t > settings.forgetAfterMs) drop(k);
      const was = live.get(key);
      if (was && frame3.t === was.t) return null;
      if (was && (was.count !== points.length || frame3.t < was.t || frame3.t - was.t > settings.forgetAfterMs)) drop(key);
      let mine = live.get(key);
      if (!mine) live.set(key, mine = { parts: make.map((m) => m()), count: points.length, t: frame3.t });
      mine.t = frame3.t;
      let track = { frame: frame3, points, ahead: null, fit: null, notes: [] };
      mine.parts.forEach((part, i) => {
        const got = part.run(track), { stage, part: name } = stages[i];
        track = { ...track, ...typeof got === "string" ? {} : got, notes: [...track.notes, { stage, part: name, note: typeof got === "string" ? got : "ran" }] };
      });
      return track;
    },
    /** How long a hand stays armed, from the press scheme's lease settings. */
    armLease(s) {
      if (![s?.leaseMs, s?.occlusionGraceMs].every(Number.isFinite)) throw new Error("The arm lease needs leaseMs and occlusionGraceMs");
      return createArmLease(s);
    },
    /** The fill behind "hold this sign to turn the hand on or off". slack: how much longer than usual a gap may be, asked at each reading. */
    holdTimer(slack = () => 1) {
      return (previous, settings2, t, matching, uncertain) => fillHold(previous, settings2, t, matching, uncertain, slack());
    },
    /** The rules the press state machine asks, from the press scheme. */
    pressRules(s) {
      return createPressRules(s);
    },
    /** The checks that allow each move, from the press scheme. leadMs: how early a press may come; beforeLine: Fast was chosen. Both asked at each use. */
    pressGuards(s, leadMs, rules, beforeLine) {
      return pressGuards(s, leadMs, rules, beforeLine);
    },
    /** What each move does, from the press scheme, with the machine's own rules, lease and hold fill. */
    pressActions(s, parts) {
      return pressActions(s, parts);
    },
    /** All hands together: who may arm and what each hand's machine is told, in which order. */
    pressCoordinator(s, parts) {
      return pressCoordinator(s, parts);
    },
    /** What the fingers' bend says on each look, from the press scheme and what a person can change while running. */
    curlReader(s, page, readThumb = false) {
      return curlReader(s, page, readThumb);
    },
    /** The usual reader: each look at a hand as the four signs the press machine listens to. */
    handReader(s, page) {
      return handSigns(s, page);
    },
    /** The finger-grammar reader for one chosen fingertip. */
    fingertipReader(s) {
      return fingertipReader(s);
    },
    /** The press state machine's states and moves. */
    pressTable(s, canDisarm) {
      return pressTable(s, canDisarm);
    },
    /** A new smoother for one touching hand, from the settings file's touchSmoothing and shapeSmoothing. */
    touchSmoother() {
      const s = settings.touchSmoothing, shape = settings.shapeSmoothing;
      if (!s || !Number.isFinite(s.minCutoff) || !Number.isFinite(s.beta)) throw new Error("Setting core.touchSmoothing needs minCutoff and beta");
      if (!shape || ![shape.minCutoff, shape.beta, shape.dCutoff].every(Number.isFinite)) throw new Error("Setting core.shapeSmoothing needs minCutoff, beta and dCutoff");
      return createPointRefinery(s, shape);
    },
    /**
     * A new look-ahead for one hand. The settings file's prediction/physics entry names the engine; "on": false means none,
     * and then the points go through as they came.
     */
    lookAhead(createDesp, options) {
      const s = settings.stages.find((x) => x.stage === "prediction" && x.part === "physics");
      if (!s) throw new Error("Setting core.stages needs a prediction/physics entry");
      const name = String(s["engine"]), engine = tools.engines && Object.hasOwn(tools.engines, name) ? tools.engines[name] : void 0;
      if (!engine?.lookAhead) throw new Error(`Physics engine "${name}" has no look-ahead here`);
      return s.on ? engine.lookAhead(createDesp, options) : { update: (frame3) => frame3, reset() {
      } };
    },
    /** The bone hand a screen draws: its joints, placed by the model's fit, from the frame being shown. */
    drawnPoints(R, rest, counts) {
      return createDrawnPoints(R, rest, counts);
    },
    drop(source, id) {
      drop(source + ":" + id);
    },
    dispose() {
      [...live.keys()].forEach(drop);
    }
  };
}
function checkPhysicsEngine(engine, settings) {
  const wrong = [], horizon = number(settings, "horizonMs"), cap2 = number(settings, "maxLead");
  const play = (at5, s = settings) => {
    const body = engine.create(s), rows = [];
    for (let i = 0; i < 40; i++) {
      const now = at5(i * 33), kept2 = JSON.stringify(now), then = body.step({ t: i * 33, points: now });
      if (JSON.stringify(now) !== kept2) wrong.push("changes the points it was given");
      rows.push({ now, then });
    }
    body.dispose();
    return rows;
  };
  const gap3 = (a, b) => a && b ? Math.hypot(a.x - b.x, a.y - b.y) : NaN;
  for (const count of [1, 21, 33]) {
    const name = `${count} point${count > 1 ? "s" : ""}`, still = Array.from({ length: count }, (_, i) => ({ x: 0.3 + i / 100, y: 0.4, z: 0 }));
    const calm = play(() => still.map((p) => ({ ...p })));
    if (!calm.every((r) => r.then.length === count && r.then.every(isPoint))) {
      wrong.push(`${name}: gives back missing or broken points`);
      continue;
    }
    if (calm.some((r) => r.then.some((p, i) => gap3(p, r.now[i]) > 1e-3))) wrong.push(`${name}: moves a hand that is still`);
    const want = 24e-5 * horizon;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [0.6, -0.8]]) {
      const moving = play((t) => still.map((p) => ({ ...p, x: p.x + dx * 24e-5 * (t - 640), y: p.y + dy * 24e-5 * (t - 640) }))).slice(-10);
      const steps = moving.flatMap((r) => r.now.map((p, i) => {
        const q = r.then[i], x = q.x - p.x, y = q.y - p.y;
        return { along: x * dx + y * dy, aside: Math.abs(x * dy - y * dx) };
      }));
      if (steps.some((s) => s.along < want * 0.5 || s.along > want * 1.5)) wrong.push(`${name}: does not look ahead by about ${horizon} ms on a steady move`);
      if (steps.some((s) => s.aside > want * 0.25)) wrong.push(`${name}: goes aside on a steady move`);
    }
    if (play((t) => still.map((p) => ({ ...p, x: t < 660 ? p.x : p.x + 0.5 }))).some((r) => r.then.some((p, i) => gap3(p, r.now[i]) > cap2 * 1.5 + 1e-3))) wrong.push(`${name}: leaps past the allowed lead on a jump`);
  }
  if (play((t) => [{ x: 0.2 + t * 3e-4, y: 0.5 }], { ...settings, horizonMs: 0 }).slice(-10).some((r) => gap3(r.then[0], r.now[0]) > 2e-3)) wrong.push("still leads when told to look 0 ms ahead");
  return [...new Set(wrong)];
}

// core/hand-model/press-gate.ts
function mayStartPress(now) {
  return now.appAllows && !now.zoneNeedsArm && !now.cameraChanging && (!now.zoneEditing || now.stockInput);
}
function pictureTooOld(age, limitMs) {
  return !Number.isFinite(age) || age < 0 || age >= limitMs;
}
function createPictureClock(limitMs) {
  const KEPT3 = 24, ENOUGH2 = 6, SLOW_MS = 125, FAST_MS = 110, PAUSE_MS2 = 1e3, most = 2 * limitMs;
  let rows = [], limit = limitMs, tooSlow = false;
  return {
    reading(age, everyMs) {
      if (!(age >= 0 && everyMs >= 0)) return;
      if (everyMs > PAUSE_MS2) {
        rows = [];
        return;
      }
      rows.push({ age, every: everyMs });
      if (rows.length > KEPT3) rows.shift();
      if (rows.length < ENOUGH2) return;
      const usual = (key) => rows.map((r) => r[key]).sort((a, b) => a - b)[rows.length >> 1];
      limit = Math.min(most, Math.max(limitMs, 2.5 * usual("age"), 3.5 * usual("every")));
      if (rows.length < KEPT3) return;
      const every = rows.reduce((sum, r) => sum + r.every, 0) / KEPT3, late = rows.filter((r) => r.age >= most).length;
      tooSlow = every > (tooSlow ? FAST_MS : SLOW_MS) || late >= KEPT3 / (tooSlow ? 6 : 3);
    },
    get limitMs() {
      return limit;
    },
    get slack() {
      return limit / limitMs;
    },
    get tooSlow() {
      return tooSlow;
    }
  };
}
function handPose(hand) {
  if (hand.inCrop === false || !hand.landmarks || hand.ignored) return "";
  const native = hand.gesture?.name;
  const matches = (role) => {
    const reading2 = hand.blend?.[role];
    return !!reading2 && reading2.blend > 0 && reading2.blend >= reading2.threshold;
  };
  if (native === "Closed_Fist" || matches("disarm")) return "fist";
  if (hand.dwellPose === "point" || matches("commit")) return native === "Open_Palm" ? "" : "point";
  if (hand.dwellPose === "palm" || matches("arm") || matches("lift")) return native === "Pointing_Up" ? "" : "palm";
  return "";
}
function createZoneGate() {
  let needsPalm = false;
  return {
    get needsPalm() {
      return needsPalm;
    },
    changed() {
      needsPalm = true;
    },
    /** True on the reading that lifts the block. */
    seen(hands) {
      if (!needsPalm || !hands.some((hand) => hand.armed && handPose(hand) === "palm")) return false;
      needsPalm = false;
      return true;
    }
  };
}

// core/hand-model/hand-level.ts
function createHandLevel({ slowHz = 12, goodHz = 18, dark = 0.16, bright = 0.22, downMs = 1500, upMs = 4e3, switchHandMs = 500 } = {}) {
  let level = "full", start = 0, last, count = 0, light = 1, seen2 = false, dim = false;
  let since, keeper, keeperAt = 0;
  return {
    get level() {
      return level;
    },
    // Only darkness takes a hand away. Two hands still work on a slow camera, so slowness alone never does.
    get oneHand() {
      return level === "steady" && dim;
    },
    get bright() {
      return seen2 && light >= bright;
    },
    light(value) {
      if (!Number.isFinite(value)) return;
      light = value;
      seen2 = true;
      if (light < dark) dim = true;
      else if (light >= bright) dim = false;
    },
    frame(t) {
      if (!(t - (last ?? -Infinity) < 1600)) {
        start = t;
        count = 0;
        since = void 0;
      } else if (t <= last) return false;
      last = t;
      if (t === start) return false;
      count++;
      if (t - start < 1e3) return false;
      const hz = 1e3 * count / (t - start);
      start = t;
      count = 0;
      const due = level === "full" ? hz < slowHz || light < dark : hz >= goodHz && light >= bright;
      if (!due) {
        since = void 0;
        return false;
      }
      since ??= t;
      if (t - since < (level === "full" ? downMs : upMs) - 1e3) return false;
      level = level === "full" ? "steady" : "full";
      since = void 0;
      keeper = void 0;
      return true;
    },
    // Keep one hand: the one that is touching, or else the one that was kept before. The other hand simply leaves the
    // picture, so the engine ends its press the same way as for a real lost hand.
    limit(frame3, touchingSide) {
      const hands = frame3.hands;
      if (level === "full" || !hands?.length) return frame3;
      const wrist = (i) => hands[i]?.[0];
      let pick;
      const sides = frame3.handedness ?? [];
      if (!keeper && touchingSide && sides.filter((s) => s === touchingSide).length === 1) pick = sides.indexOf(touchingSide);
      else if (keeper) {
        const from = keeper;
        const [gap3, i] = hands.map((_, n2) => [Math.hypot(wrist(n2).x - from.x, wrist(n2).y - from.y), n2]).sort((a, b) => a[0] - b[0])[0];
        if (gap3 < 0.25) pick = i;
        else if (frame3.t - keeperAt < switchHandMs) pick = -1;
      }
      pick ??= hands.map((_, i) => [frame3.handScores?.[i] ?? 0, i]).sort((a, b) => b[0] - a[0])[0][1];
      if (pick >= 0) {
        keeper = { x: wrist(pick).x, y: wrist(pick).y };
        keeperAt = frame3.t;
      }
      const only = (list) => list?.filter((_, i) => i === pick);
      return {
        ...frame3,
        hands: only(hands),
        handedness: only(frame3.handedness),
        gestures: only(frame3.gestures),
        worldLandmarks: only(frame3.worldLandmarks),
        handScores: only(frame3.handScores)
      };
    }
  };
}

// core/hand-model/hands-once.ts
function turn({ landmarks }, aspect) {
  const [wrist, index, little] = [0, 5, 17].map((i) => landmarks[i]);
  const ax = (index.x - wrist.x) * aspect, ay = index.y - wrist.y, bx = (little.x - wrist.x) * aspect, by = little.y - wrist.y;
  return (ax * by - ay * bx) / (Math.hypot(ax, ay) * Math.hypot(bx, by) || 1);
}
var CLEARLY_TURNED = 0.25;
function createHandsOnce({ near, quietMs, behind }) {
  let last = [];
  let two2 = -Infinity, now = -Infinity, resting = false;
  return (t, aspect, hands) => {
    if (t < now) {
      last = [];
      two2 = -Infinity;
    }
    now = t;
    const far2 = (a, b) => Math.hypot((a.x - b.x) * aspect, a.y - b.y);
    const length2 = ({ landmarks }) => far2(landmarks[0], landmarks[9]);
    const ahead = (s) => ({ x: s.x + s.vx * (t - s.t), y: s.y + s.vy * (t - s.t) });
    const rows = hands.map((hand, i) => ({ hand, i, spot: palm(hand.landmarks) }));
    const close = (a, b) => far2(a.spot, b.spot) < near * Math.max(length2(a.hand), length2(b.hand));
    const seen2 = last.filter((s) => t - s.t < quietMs), out = /* @__PURE__ */ new Set(), twins = /* @__PURE__ */ new Map();
    const nearest = (to, where) => seen2.reduce((best, s) => best && far2(where(best), to) <= far2(where(s), to) ? best : s, void 0);
    const opposite = (a, b) => {
      const p = turn(a.hand, aspect), q = turn(b.hand, aspect);
      return p * q < 0 && Math.min(Math.abs(p), Math.abs(q)) >= CLEARLY_TURNED;
    };
    const known = (a, b) => t - two2 < quietMs && (resting || [(s) => s, ahead].some((where) => nearest(a.spot, where) !== nearest(b.spot, where)));
    const lags = (a, b, s) => {
      const dx = (b.spot.x - s.x) * aspect, dy = b.spot.y - s.y, k = ((a.spot.x - s.x) * aspect * dx + (a.spot.y - s.y) * dy) / (dx * dx + dy * dy);
      return k >= behind && k <= 1 && far2(a.spot, { x: s.x + k * (b.spot.x - s.x), y: s.y + k * (b.spot.y - s.y) }) < near * Math.max(length2(a.hand), length2(b.hand));
    };
    for (const a of rows) for (const b of rows.slice(a.i + 1)) {
      if (out.has(a.i) || out.has(b.i) || opposite(a, b) || known(a, b)) continue;
      const was = [nearest(a.spot, ahead), nearest(b.spot, ahead)].filter((s) => s !== void 0).sort((p, q) => Math.min(far2(ahead(p), a.spot), far2(ahead(p), b.spot)) - Math.min(far2(ahead(q), a.spot), far2(ahead(q), b.spot)))[0];
      const leap = close(a, b) ? void 0 : [[a, b], [b, a]].find(([p, q]) => [was, was?.twin].some((s) => s && lags(p, q, s)));
      if (!close(a, b) && !leap) continue;
      const next = was ? ahead(was) : a.spot;
      const [gone, stays] = leap ?? (far2(b.spot, next) < far2(a.spot, next) ? [a, b] : [b, a]);
      out.add(gone.i);
      twins.set(stays.i, gone.spot);
    }
    const kept2 = rows.filter(({ i }) => !out.has(i));
    if (kept2.length > 1) {
      two2 = t;
      resting = kept2.some((a, i) => kept2.slice(i + 1).some((b) => close(a, b)));
    }
    const pairs = kept2.flatMap((row) => seen2.map((s) => ({ row, s, gap: far2(ahead(s), row.spot) }))).sort((a, b) => a.gap - b.gap), past = /* @__PURE__ */ new Map(), used = /* @__PURE__ */ new Set();
    for (const { row, s } of pairs) if (!past.has(row) && !used.has(s)) {
      past.set(row, s);
      used.add(s);
    }
    last = [...seen2.filter((s) => !used.has(s)), ...kept2.map((row) => {
      const was = past.get(row), ms = was ? t - was.t : 0, { x, y } = row.spot;
      return { x, y, t, vx: was && ms > 0 ? (x - was.x) / ms : 0, vy: was && ms > 0 ? (y - was.y) / ms : 0, twin: twins.get(row.i) };
    })];
    return out.size ? kept2.map(({ hand }) => hand) : hands;
  };
}
function oneRowEach(settings) {
  const once = createHandsOnce(settings);
  return (frame3) => {
    const { t, hands, imageSize } = frame3, aspect = imageSize ? imageSize.width / imageSize.height : 16 / 9;
    if (!hands) return frame3;
    const rows = hands.map((landmarks, i) => ({ landmarks, i })), whole4 = rows.filter(({ landmarks }) => landmarks.length === 21), kept2 = once(t, aspect, whole4);
    if (kept2.length === whole4.length) return frame3;
    const stays = new Set([...kept2, ...rows.filter((row) => !whole4.includes(row))].map(({ i }) => i)), keep = (list) => list?.filter((_, i) => stays.has(i));
    return { ...frame3, hands: keep(hands), handedness: keep(frame3.handedness), gestures: keep(frame3.gestures), worldLandmarks: keep(frame3.worldLandmarks), handScores: keep(frame3.handScores) };
  };
}

// core/hand-model/touch-identity.ts
var ROUNDING = Number.EPSILON * 8;
var PREDICT_MS = 100;
var distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
var whole3 = (hand) => !!hand && hand.length === 21 && hand.every(validPoint);
var wristOf = (hand) => hand[0];
var chirality = (a) => a.direction && a.forward ? Math.sign(a.forward.x * a.direction.y - a.forward.y * a.direction.x) : 0;
var polarity = (a, b) => chirality(a) * chirality(b);
function createTouchIdentity(limit, unseenMs, safety) {
  const minPalmReversalDeg = safety.minPalmReversalDeg ?? 165;
  if (!Number.isFinite(minPalmReversalDeg) || minPalmReversalDeg < 90 || minPalmReversalDeg > 180) {
    throw new Error("safety.minPalmReversalDeg must be between 90 and 180 degrees");
  }
  const minimumCosine = Math.cos(minPalmReversalDeg * Math.PI / 180);
  const tracks = /* @__PURE__ */ new Map();
  const slots = Array.from({ length: limit }, (_, i) => i);
  let frame3 = 0;
  function update({ t = 0, hands = [], labels = [], sweepId } = {}, returnFrameMs, allowMovingReturn = false) {
    const previousFrame = frame3++;
    const freed = [];
    const done = () => freed.sort();
    for (const [id, track] of tracks) {
      if (t - track.seen <= unseenMs) continue;
      tracks.delete(id);
      freed.push(id);
    }
    const labelsByHand = new Map(hands.map((h, i) => [h, labels[i]]));
    const detections = hands.filter(whole3).slice(0, limit).map((h) => ({ ...describePalm(h), label: labelsByHand.get(h) }));
    const trustedSide = (s) => (s === "Left" || s === "Right") && detections.filter((d) => d.label === s).length === 1;
    const sideUnique = (s) => trustedSide(s) && [...tracks.values()].filter((track) => track.label === s).length === 1;
    const [firstSeen, secondSeen] = detections;
    const [firstPair, secondPair] = tracks;
    const two2 = firstSeen && secondSeen && firstPair && secondPair && tracks.size === 2 && detections.length === 2 ? { seen: [firstSeen, secondSeen], pair: [firstPair, secondPair] } : void 0;
    const stalePair = two2 && two2.pair.every(([, track]) => t - track.seen > PREDICT_MS && track.frame === previousFrame);
    const distinctOrientation = stalePair && polarity(...two2.seen) < 0 && polarity(two2.pair[0][1], two2.pair[1][1]) < 0 && two2.seen.every((d) => two2.pair.filter(([, track]) => polarity(d, track) > 0).length === 1) && two2.pair.every(([, track]) => two2.seen.filter((d) => polarity(d, track) > 0).length === 1);
    const dropping = [...tracks.values()].filter((track) => track.frame === previousFrame).length > detections.length;
    const choices = detections.flatMap((detection, index) => [...tracks].flatMap(([id, track]) => {
      const size4 = Math.max(detection.size, track.size);
      const dt = Math.max(0, t - track.seen);
      const missedFrames = previousFrame - track.frame;
      const matchMs = matchElapsedMs(dt, missedFrames, returnFrameMs);
      const gate = safety.matchSlackHandSizes + safety.maxMatchHandSizesPerSecond * matchMs / 1e3;
      const displacement = distance(detection.centre, track.centre);
      if (id !== sweepId && displacement > gate * size4 && !(allowMovingReturn && missedFrames === 1 && returnFrameMs !== void 0 && displacement <= (safety.matchSlackHandSizes + safety.maxMatchHandSizesPerSecond * dt / 1e3) * size4 && matchesMovingReturn(track.hand, detection.hand, track.consecutive ? track.velocity : void 0, dt, returnFrameMs, safety.matchSlackHandSizes * size4))) return [];
      if (!matchesHandReturn(track.hand, detection.hand, missedFrames, returnFrameMs, gate * size4)) return [];
      const predicted = track.velocity && dt <= PREDICT_MS ? { x: track.centre.x + track.velocity.x * dt, y: track.centre.y + track.velocity.y * dt } : track.centre;
      const appearance = dropping && track.frame === previousFrame && detection.direction && track.direction ? gate * distance(detection.direction, track.direction) / 2 : 0;
      return [{
        id,
        index,
        detection,
        track,
        sameSide: !!stalePair && (distinctOrientation ? polarity(track, detection) > 0 : sideUnique(detection.label) && track.confirmedLabel === detection.label && track.label === detection.label),
        frame: track.frame,
        cost: distance(detection.centre, predicted) / size4 + appearance,
        reversed: reversedPalm(track, detection, minimumCosine)
      }];
    })).sort((a, b) => Number(b.sameSide) - Number(a.sameSide) || b.frame - a.frame || a.cost - b.cost);
    if (two2) {
      const { pair, seen: seen2 } = two2;
      const priorAgreement = polarity(pair[0][1], pair[1][1]);
      const agreement = polarity(...seen2);
      const priorHold = pair.every(([, v]) => v.deferred || v.recoverSide);
      const a = wristOf(seen2[0].hand), b = wristOf(seen2[1].hand);
      const samePose = seen2[0].hand.every((p, i) => {
        const q = seen2[1].hand[i];
        return q !== void 0 && Math.max(
          Math.abs(p.x - a.x - (q.x - b.x)),
          Math.abs(p.y - a.y - (q.y - b.y)),
          Math.abs((p.z ?? 0) - (a.z ?? 0) - ((q.z ?? 0) - (b.z ?? 0)))
        ) <= ROUNDING;
      });
      const samePlace = distance(a, b) <= ROUNDING;
      const retirePair = () => {
        for (const [id] of pair) {
          tracks.delete(id);
          freed.push(id);
        }
        return { freed: done(), hands: [] };
      };
      if (samePose && samePlace) return retirePair();
      if (priorHold) {
        const options = choices.filter((c) => (c.track.recoverSide || chirality(c.track)) === chirality(c.detection));
        const [one, other] = options;
        if (agreement !== -1 || options.length !== 2 || !one || !other || one.index === other.index || one.id === other.id) return retirePair();
        choices.splice(0, choices.length, ...options.map((c) => ({ ...c, reversed: false })));
      } else if (priorAgreement === -1 && agreement === 1 && pair.every(([, s]) => s.frame === previousFrame)) {
        const candidate = ([id, track]) => {
          const dt = t - track.seen, w = wristOf(track.hand), v = track.wristVelocity;
          if (!(dt > 0 && dt <= unseenMs && track.consecutive && v && (v.x || v.y))) return null;
          const expected = { x: w.x + dt * v.x, y: w.y + dt * v.y };
          const [near, next] = choices.filter((e) => e.id === id).map((e) => {
            const wrist = wristOf(e.detection.hand), size4 = Math.max(track.size, e.detection.size);
            return { e, gap: distance(wrist, expected) / size4, travel: distance(wrist, w) / size4 };
          }).sort((x, y) => x.gap - y.gap);
          if (!near || !(near.gap <= safety.matchSlackHandSizes) || near.travel > safety.matchSlackHandSizes + safety.maxMatchHandSizesPerSecond * dt / 1e3 || next && !(near.gap < next.gap)) return null;
          return near;
        };
        const first = candidate(pair[0]), second = candidate(pair[1]);
        const unorderedSame = seen2.every((d) => pair.some(([, track]) => distance(wristOf(d.hand), wristOf(track.hand)) <= ROUNDING));
        if (samePose && unorderedSame || !first || !second || first.e.index === second.e.index || [first, second].some((c) => c.e.reversed && c.gap >= c.travel) || first.e.reversed && second.e.reversed) {
          for (const [, v] of pair) v.deferred = true;
          return { freed: done(), hands: [], holdPair: true };
        }
        for (const { e } of [first, second]) e.detection.recoverSide = chirality(e.track);
        choices.splice(0, choices.length, ...[first, second].map(({ e }) => ({ ...e, reversed: false })));
      }
    }
    const assigned = /* @__PURE__ */ new Map(), used = /* @__PURE__ */ new Set();
    for (const { id, index, reversed, detection, track } of choices) {
      if (reversed || assigned.has(id) || used.has(index)) continue;
      const dt = Math.max(1, t - track.seen);
      tracks.set(id, {
        ...detection,
        wristVelocity: { x: (wristOf(detection.hand).x - wristOf(track.hand).x) / dt, y: (wristOf(detection.hand).y - wristOf(track.hand).y) / dt },
        confirmedLabel: trustedSide(detection.label) && detection.label === track.label ? detection.label : void 0,
        seen: t,
        frame: frame3,
        consecutive: track.frame === previousFrame && t > track.seen,
        velocity: { x: (detection.centre.x - track.centre.x) / dt, y: (detection.centre.y - track.centre.y) / dt }
      });
      assigned.set(id, detection.hand);
      used.add(index);
    }
    for (const [index, detection] of detections.entries()) {
      if (used.has(index)) continue;
      const displaced = choices.find((choice) => choice.index === index && choice.reversed && !assigned.has(choice.id));
      if (displaced) freed.push(displaced.id);
      let id = displaced?.id ?? slots.find((slot) => !tracks.has(slot));
      if (id === void 0) {
        const oldest = [...tracks].filter(([, track]) => track.frame !== frame3).sort(([, x], [, y]) => x.seen - y.seen || x.frame - y.frame)[0];
        if (oldest) {
          [id] = oldest;
          freed.push(id);
        }
      }
      if (id === void 0) break;
      tracks.set(id, { ...detection, seen: t, frame: frame3 });
      assigned.set(id, detection.hand);
    }
    return { freed: done(), hands: [...assigned].sort(([x], [y]) => x - y).map(([id, hand]) => ({ id, hand })) };
  }
  return { update };
}

// core/hand-model/hand-loss.ts
function returnVerdict({ last, next, elapsedMs, missedFrames, returnFrameMs, limits, allowMovingReturn, swept, handLease, palmConeDeg, mirrored, aspect }) {
  const distance2 = Math.hypot(next.palm.x - last.palm.x, next.palm.y - last.palm.y);
  const size4 = Math.max(next.palm.size, last.palm.size, 1e-6);
  const elapsed = Math.max(0, elapsedMs);
  const matchMs = matchElapsedMs(elapsed, missedFrames, returnFrameMs);
  const gate = limits.matchSlackHandSizes + limits.maxMatchHandSizesPerSecond * matchMs / 1e3;
  const outsideGate = distance2 / size4 > gate;
  const followsMotion = outsideGate && allowMovingReturn && missedFrames === 1 && returnFrameMs !== void 0 && distance2 / size4 <= limits.matchSlackHandSizes + limits.maxMatchHandSizesPerSecond * elapsed / 1e3 && matchesMovingReturn(last.hand, next.hand, last.velocity, elapsed, returnFrameMs, limits.matchSlackHandSizes * size4);
  const far2 = !swept && outsideGate && !followsMotion || !matchesHandReturn(last.hand, next.hand, missedFrames, returnFrameMs, gate * size4);
  const label = next.label;
  const oppositePalm = handLease && last.sideConfirmed && label && label !== last.side && palmConeDeg !== null && facesCamera(last.hand, last.side, mirrored, palmConeDeg, aspect) && facesCamera(next.hand, label, mirrored, palmConeDeg, aspect);
  if (oppositePalm || last.absent && label && last.side && !last.sideConfirmed && label !== last.side || far2 && (last.absent || last.suspect)) return "lost";
  return far2 ? "suspect" : "same";
}
var STAYS_ON = { palms: 0.6, mostPalms: 1.6, further: 1, size: 1.3, sizePerSecond: 0.2 };
function span(hand, aspect) {
  const far2 = (i, j) => {
    const a = hand[i], b = hand[j];
    return a && b ? Math.hypot((a.x - b.x) * aspect, a.y - b.y) : NaN;
  };
  return Math.max(far2(0, 5), far2(0, 9), far2(0, 13), far2(0, 17), far2(5, 17) * 1.3);
}
function offItsWay(last, next, t, aspect) {
  const x = (next.palm.x - last.palm.x) * aspect, y = next.palm.y - last.palm.y, ms = Math.max(0, t - last.t) * STAYS_ON.further;
  const wx = (last.going?.x ?? 0) * aspect * ms, wy = (last.going?.y ?? 0) * ms, way = wx * wx + wy * wy;
  const along = way > 0 ? Math.min(1, Math.max(0, (x * wx + y * wy) / way)) : 0;
  return Math.hypot(x - along * wx, y - along * wy) / Math.max(span(last.hand, aspect), span(next.hand, aspect));
}
function backInPlace(last, next, t, aspect) {
  const a = span(last.hand, aspect), b = span(next.hand, aspect), gone = Math.max(0, t - last.t) / 1e3;
  if (!last.side || next.label !== last.side || !a || !b || Math.max(a, b) > (STAYS_ON.size + STAYS_ON.sizePerSecond * gone) * Math.min(a, b)) return false;
  return offItsWay(last, next, t, aspect) <= STAYS_ON.palms;
}
var COUNTED_CEILING_MS = 600;
function missingVerdict(c) {
  const OVER = { over: true, missedFrames: c.missedFrames, stop: false, release: false };
  if (c.countsReadings && (!c.present || c.wasAbsent) && c.sinceMs >= COUNTED_CEILING_MS) return OVER;
  let missedFrames = c.missedFrames, stop = false, release = false;
  const staysOn = !c.countsReadings && c.handLease && !!c.waitOnMs && c.sinceMs <= c.waitOnMs && (!c.present || !!c.backInPlace?.());
  if (c.missedFrames !== null) {
    missedFrames = c.present ? 0 : c.missedFrames + 1;
    const timedStroke = c.finishOnLoss && c.down && (!c.countsReadings || c.keepsPress());
    const outlasted = c.countsReadings && c.down ? Math.max(c.missedFrames, missedFrames) >= c.lossFrame : missedFrames === c.lossFrame;
    if (outlasted && !timedStroke) {
      if (c.down && !staysOn) return { ...OVER, missedFrames };
      if (c.down) release = true;
      else stop = c.handLease && !staysOn;
    }
  }
  const absent = c.wasAbsent || !c.present;
  if (c.present && c.wasAbsent && !c.down && !c.countsReadings && c.handLease && !!c.waitOnMs && (c.missedFrames ?? 0) >= (c.lossFrame ?? Infinity) && !staysOn) stop = true;
  if (!c.countsReadings && absent && c.sinceMs > c.handLostMs) release ||= !c.keepsPress();
  else if (c.present && absent && c.handLease && c.countsReadings && !c.down) stop = true;
  return { over: false, missedFrames, stop, release, ...release && staysOn ? { staysOn } : {} };
}
var stillPressing = (r) => !!(r.raw.commit && !r.raw.lift && !r.raw.disarm && !r.fist && !r.stopInk);
function strokeMayWait(c) {
  const { last, contact } = c, reading2 = contact?.reading;
  if (!c.allowed || !c.finishOnLoss || c.fingertips || !c.carryOn) return false;
  if (c.sinceMs > c.heldPressGapMs + Math.min(c.everyMs ?? 0, c.stallMs) || c.sinceMs <= 0) return false;
  if (!last.sideConfirmed || last.suspect || !last.strokeVelocity || last.lastLabel !== last.side) return false;
  if (!contact?.armed || contact.state !== "down" || !c.down || !contact.inCrop || contact.ignored || contact.early) return false;
  return !!reading2 && stillPressing(reading2) && c.delivering();
}
function plainlyTheOtherHand({ was, now, down }, strokeSide) {
  return !!(was?.sideConfirmed && !was.suspect && !was.absent && was.lastLabel === was.side && Math.hypot(now.palm.x - was.palm.x, now.palm.y - was.palm.y) <= Math.max(now.palm.size, was.palm.size) && now.label === was.side && was.side !== strokeSide && !down);
}
function rememberHand({ last, now, t, allowMovingReturn, stallMs, down, sameSideName, newPointerId }) {
  const { label, palm: palm2 } = now;
  const dt = last ? t - last.t : 0;
  const speed = () => ({ x: (palm2.x - last.palm.x) / dt, y: (palm2.y - last.palm.y) / dt });
  const steady2 = !!last && !last.absent && !last.suspect && dt > 0;
  const memory = {
    hand: now.hand,
    palm: palm2,
    t,
    absent: false,
    suspect: false,
    strokeVelocity: steady2 && dt < stallMs && down && last.side === label ? speed() : void 0,
    everyMs: last && !last.absent && dt > 0 ? dt : last?.everyMs,
    paceMs: last && !last.absent && dt > 0 ? Math.max(dt, ((last.paceMs ?? dt) * 15 + dt) / 16) : last?.paceMs,
    lastLabel: label,
    pointerId: last?.pointerId ?? newPointerId(),
    ready: last?.ready ?? false,
    // Dwell is available on first use. An explicit disarm persists only for this tracked hand, including short gaps.
    holdAck: last && !last.suspect && dt >= 0 && dt <= 150 ? last.holdAck : void 0,
    dwellOff: last?.dwellOff ?? false,
    readyUntil: last?.readyUntil,
    velocity: allowMovingReturn && steady2 ? speed() : void 0,
    going: steady2 && dt < stallMs ? speed() : void 0,
    side: last?.sideConfirmed ? last.side : !last || label && label === last.lastLabel ? label : last.side,
    sideConfirmed: last?.sideConfirmed || !!(label && label === last?.lastLabel && sameSideName === 1)
  };
  return { memory, learnable: Boolean(label && memory.sideConfirmed && memory.side === label && sameSideName === 1 && !last?.suspect && !last?.absent) };
}

// core/hand-model/short-taps.ts
function shortTaps(waitMs, onSpot = () => false) {
  if (!Number.isFinite(waitMs) || waitMs < 0) throw new Error("the wait of a short tap must be finite and nonnegative");
  const waiting = /* @__PURE__ */ new Map();
  const idOf = (event) => event.pointerId ?? 1;
  return {
    /** What the app hears now, in order. `mayWait` says whether this touch belongs to an app that asked for short taps. */
    admit(events, now, mayWait) {
      return events.flatMap((event) => {
        const id = idOf(event), held2 = waiting.get(id);
        if (event.type === "pointerdown" && !held2 && waitMs > 0 && mayWait(event)) {
          waiting.set(id, { event, due: now + waitMs });
          return [];
        }
        if (!held2 || event.type === "pointerdown") return held2 ? [] : [event];
        if (event.type === "pointermove" && onSpot(held2.event, event)) return [];
        waiting.delete(id);
        return event.type === "pointercancel" ? [] : [held2.event, event];
      });
    },
    /** The touches that have waited long enough. */
    due(now) {
      const ready2 = [...waiting].filter(([, held2]) => now >= held2.due);
      for (const [id] of ready2) waiting.delete(id);
      return ready2.map(([, held2]) => held2.event);
    },
    /** When the next one has. */
    next: () => waiting.size ? Math.min(...[...waiting.values()].map((held2) => held2.due)) : void 0,
    has: (id) => waiting.has(id),
    get size() {
      return waiting.size;
    },
    drop(id) {
      waiting.delete(id);
    },
    clear() {
      waiting.clear();
    }
  };
}
export {
  CLINICAL_CODE,
  COUNTED_CEILING_MS,
  FEWEST,
  FINGERS,
  FORECAST_STEP_MS,
  JUMP,
  LEASH,
  MOVED,
  NEAR,
  OPENXR_JOINTS,
  REPEAT_CODE,
  RULER,
  SEGMENTS,
  SEGMENT_INDEX,
  SOURCE,
  SPEED,
  ZOOM,
  a24StockPoint,
  adaptHand,
  angle,
  apply,
  armedBySettings,
  asSeen,
  asWorld,
  backInPlace,
  bendNow,
  checkPhysicsEngine,
  clinicalHeld,
  clinicalTotal,
  clinicalVersion,
  comesWithin,
  continuesStroke,
  createArmLease,
  createBody,
  createBoneHold,
  createCore,
  createCurlSignal,
  createDrawnHand,
  createDrawnPoints,
  createFittedHand,
  createGapLimit,
  createGoniometer,
  createHandDoor,
  createHandLevel,
  createHandRuler,
  createHandSpeed,
  createHandSwitch,
  createHandsOnce,
  createJointAngleCue,
  createLearn,
  createPersonRange,
  createPictureClock,
  createPointRefinery,
  createPressRules,
  createProcessedHand,
  createRange,
  createSolver,
  createTouchIdentity,
  createTrigger,
  createZoneGate,
  createZoom,
  curl,
  curlReader,
  delta,
  describePalm,
  desp,
  despLead,
  detectorScores,
  digits,
  edgeOn,
  endAtRest,
  facesCamera,
  fillHold,
  fingerBend,
  fingerCurl,
  fingertipReader,
  fitHandIK,
  fluidLead,
  framesNeeded,
  furthest,
  geometricPalmSide,
  handLeaving,
  handPose,
  handSigns,
  handSkeleton,
  handTries,
  hoverLead,
  imageToMetric,
  inWholePicture,
  isFist,
  isOpenPalm,
  isOpenPalmScaled,
  isPointing,
  isPointingToArm,
  jointBends,
  kalmanLead,
  leadEveryPoint,
  least,
  length,
  massLead,
  matchElapsedMs,
  matchesHandReturn,
  matchesMovingReturn,
  mayStartPress,
  missingVerdict,
  mostlyOpen,
  oneEuro,
  oneEuro2D,
  oneHandModel,
  oneRowEach,
  palm,
  palmNormal,
  palmSize,
  path,
  pictureTooOld,
  pinchSign,
  plainlyTheOtherHand,
  pointSmoother,
  pointsFor,
  posed,
  possible,
  pressActions,
  pressCoordinator,
  pressGuards,
  pressTable,
  printed,
  quatFromAxes,
  rangeJoints,
  rangeRows,
  rapierEngine,
  rapierLead,
  reachLost,
  readFrame,
  readHands,
  readPalm,
  readingPace,
  rememberHand,
  repeatBand,
  reported,
  restAngles,
  returnVerdict,
  reversedPalm,
  selectEarlyExit,
  sessionOf,
  settle,
  share,
  shortTaps,
  solve,
  startRapier,
  staysClosed,
  steadyLead,
  stepTrigger,
  stillPressing,
  strokeJump,
  strokeMayWait,
  thumbDirection,
  timeTo,
  together,
  totalNow,
  tryValues,
  turnsOf,
  useHandSettings,
  usedPart,
  validPoint,
  visualLead,
  within
};
