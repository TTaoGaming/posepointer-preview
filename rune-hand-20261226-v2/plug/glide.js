// Made from plugins/glide by scripts/plugins.mjs. Do not edit here.
// plugins/glide/index.ts
var port = "glide@1";
var SLOWS = 27559e-9 * 96;
var SCREENS = 3;
var BACK = 100;
var UNSEEN = 350;
var SLOW_CAMERA = 50;
var ENOUGH = 0.3;
var slope = (from, to) => (to.at - from.at) / (to.t - from.t);
function speedOf(track) {
  const lifted = track.at(-1), seen = track.filter((m) => m.t < (lifted?.t ?? 0)), last = seen.at(-1), before = seen.at(-2);
  if (!lifted || !last || lifted.t - last.t > UNSEEN) return 0;
  const back = Math.max(BACK, lifted.t - last.t), near = track.filter((m) => lifted.t - m.t <= back);
  const mean = (of) => near.reduce((sum, m) => sum + of(m), 0) / near.length, t = mean((m) => m.t), at = mean((m) => m.at);
  const speed = mean((m) => (m.t - t) * (m.at - at)) / mean((m) => (m.t - t) ** 2);
  if (!before || lifted.t - last.t <= SLOW_CAMERA || last.t - before.t > UNSEEN) return speed;
  const then = slope(before, last), share = speed / then;
  return share > 0 && share < 1 ? then * Math.min(1, share / ENOUGH) : speed;
}
var lift = (track, size) => {
  const hand = speedOf(track), speed = Math.min(Math.abs(hand), Math.sqrt(2 * SLOWS * SCREENS * size));
  return speed > 0 ? (ms) => ms < speed / SLOWS ? Math.sign(hand) * (speed - SLOWS * ms / 2) * ms : void 0 : void 0;
};
export {
  lift,
  port
};
/*! How far and how long a page glides in Chromium on Windows and Linux for a finger: ui/events/gestures/physics_based_fling_curve.cc,
 * Copyright 2019 The Chromium Authors, BSD-3-Clause (https://chromium.googlesource.com/chromium/src/+/main/LICENSE), read on 25 December 2026. */
