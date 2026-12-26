// @ts-check
// Learns how far this person's camera reads from the therapist's own goniometer: difference in degrees, therapist minus camera, for one
// device, camera, joint and movement. One file is one person. The camera's reading is never changed: a corrected one stands beside it.
// It is used only when it does clearly better than the plain camera on whole days it did not learn from. Readings of one day resemble each
// other, so leaving out one pair at a time would flatter it.
// The limits below are PosePointer's own choices, not published standards. fewest: a number made from 20 pairs was wrong 6 to 7 times in 100,
// from one pair 30 (a planted test, 12-22). gain: under 2 degrees nobody can tell with a goniometer.
/** @typedef {import('./record.mjs').Row} Row */

export const RULES = {version: 'days-1', fewest: 20, days: 5, gain: 2, own: 3, differs: 5, reach: 10, forALine: 30, lineNeedsSpread: 30};
// 97.5 % point of Student's t for 4, 5, ... 11 spare days, then the last one: few days, wider band. SURE: the 95 % point for 4, used for the gain.
const T = [2.78, 2.57, 2.45, 2.36, 2.31, 2.26, 2.23, 2.2], SURE = 2.13;

/** @param {number[]} v */
const mean = v => v.reduce((a, b) => a + b, 0) / v.length;
/** @param {number[]} v */
const spread = v => { const m = mean(v); return Math.sqrt(v.reduce((a, x) => a + (x - m) ** 2, 0) / Math.max(1, v.length - 1)); };
/** The calendar day where the reading was made. @param {any} t */
export const dayOf = t => new Date(String(t)).toLocaleDateString('en-CA');

/** Readings that may share one correction. Another device or another camera on it is another group. @param {Row} r */
export const group = r => [r.device ?? r.phone, r.camera, r.joint, r.movement, r.points === 'picture' ? 'picture' : '3d'].join(' | ');

/** @typedef {{group:string, finger:string, side:string, day:string, camera:number, clinic:number, repeats:number[]}} Pair */
/** One pair for each camera row with a goniometer reading of the same day, both made actively. Repeats count once, by their middle.
 * @param {Row[]} rows @returns {Pair[]} */
export function pairs(rows) {
  const own = new Map();
  for (const r of rows) if (r.kind === 'clinic' && !r.sample) (own.get(r.of) ?? own.set(r.of, []).get(r.of)).push(r);
  return rows.filter(c => c.kind === 'camera' && !c.sample && (c.device ?? c.phone)).flatMap(c => {
    const v = (own.get(c.id) ?? []).filter((/** @type {Row} */ r) => r.motion === c.motion && dayOf(r.time) === dayOf(c.time)).map((/** @type {Row} */ r) => Number(r.bend_deg)).sort((/** @type {number} */ a, /** @type {number} */ b) => a - b);
    if (!v.length) return [];
    return [{group: group(c), finger: String(c.finger), side: String(c.side), day: dayOf(c.time), camera: Number(c.bend_deg), clinic: (v[(v.length - 1) >> 1] + v[v.length >> 1]) / 2, repeats: v}];
  });
}
/** How much the therapist's own repeats of one joint differ (standard deviation), and from how many repeated joints. Not the camera's error.
 * @param {Pair[]} p */
export function repeatability(p) {
  const twice = p.filter(q => q.repeats.length > 1), free = twice.reduce((a, q) => a + q.repeats.length - 1, 0);
  return {n: twice.length, sd: free ? Math.sqrt(twice.reduce((a, q) => a + spread(q.repeats) ** 2 * (q.repeats.length - 1), 0) / free) : null};
}

/** clinic = camera + offset + slope * camera. @param {Pair[]} p @param {boolean} line */
function learn(p, line) {
  const x = p.map(q => q.camera), d = p.map(q => q.clinic - q.camera), mx = mean(x), md = mean(d);
  const sxx = x.reduce((a, v) => a + (v - mx) ** 2, 0), slope = line && sxx ? x.reduce((a, v, i) => a + (v - mx) * (d[i] - md), 0) / sxx : 0;
  return {offset: md - slope * mx, slope};
}
/** What is left for each pair when its whole day was kept out of the learning. @param {Pair[]} p @param {string[]} days @param {boolean} line */
function unseen(p, days, line) {
  const models = new Map(days.map(d => [d, learn(p.filter(q => q.day !== d), line)]));
  return p.map(q => { const m = /** @type {{offset:number, slope:number}} */ (models.get(q.day)); return q.clinic - q.camera - m.offset - m.slope * q.camera; });
}
const size = (/** @type {number[]} */ d) => mean(d.map(Math.abs));

/** One group of pairs. use=false means show the camera's reading alone; why says the reason in the words a therapist sees. @param {Pair[]} p */
export function fit(p) {
  const days = [...new Set(p.map(q => q.day))], raw = p.map(q => q.clinic - q.camera), n = p.length;
  const base = {n, days: days.length, off: n ? mean(raw) : null, about: n ? mean(p.map(q => q.clinic)) : null, varies: n > 1 ? spread(raw) : null, repeat: repeatability(p), version: RULES.version};
  if (n < RULES.fewest || days.length < RULES.days) return {...base, use: false, why: `${n} of ${RULES.fewest} pairs, ${days.length} of ${RULES.days} days`};
  const x = p.map(q => q.camera), from = Math.min(...x), to = Math.max(...x), flat = unseen(p, days, false);
  const bent = n >= RULES.forALine && to - from >= RULES.lineNeedsSpread ? unseen(p, days, true) : null, line = !!bent && size(bent) < size(flat) - 1, left = line && bent ? bent : flat;
  // better on most days, not only on average: the gain of each day, against how much the days differ
  const gains = days.map(d => size(raw.filter((_, i) => p[i].day === d)) - size(left.filter((_, i) => p[i].day === d))), gain = mean(gains);
  const use = gain >= RULES.gain && gain > SURE * spread(gains) / Math.sqrt(days.length);
  const t = T[Math.min(days.length - RULES.days, T.length - 1)], band = Math.abs(mean(left)) + t * spread(left) * Math.sqrt(1 + 1 / days.length);
  // All fingers of one joint teach one correction. A finger keeps the plain reading when it has too few pairs of its own, when the shared
  // correction does not help it, or when it clearly differs from the rest: what is left for it leans one way by `differs` degrees or more.
  const all = [...new Set(p.map(q => `${q.side} ${q.finger}`))], fingers = all.filter(f => {
    const mine = p.map((q, i) => i).filter(i => `${p[i].side} ${p[i].finger}` === f), rest = mine.map(i => left[i]);
    const leans = Math.abs(mean(rest)), odd = leans >= RULES.differs && leans > SURE * spread(rest) / Math.sqrt(rest.length);
    return mine.length >= RULES.own && !odd && size(rest) < size(mine.map(i => raw[i]));
  });
  return {...base, use, ...learn(p, line), from, to, fingers, without: all.filter(f => !fingers.includes(f)), band, before: size(raw), after: size(left),
    why: use ? 'in use' : 'tested, not clearly better, so not used'};
}

/** @param {Row[]} rows @returns {Map<string, ReturnType<typeof fit>>} */
export function fitAll(rows) {
  const groups = new Map();
  for (const p of pairs(rows)) (groups.get(p.group) ?? groups.set(p.group, []).get(p.group)).push(p);
  return new Map([...groups].map(([k, p]) => [k, fit(p)]));
}

/** The corrected reading and its band, or null. Never for a finger, camera or bend the correction was not tested on.
 * @param {Row} c @param {ReturnType<typeof fitAll>} fits */
export function correct(c, fits) {
  const f = fits.get(group(c)), v = Number(c.bend_deg);
  if (!f?.use || !('offset' in f) || !f.fingers.includes(`${c.side} ${c.finger}`) || v < f.from - RULES.reach || v > f.to + RULES.reach) return null;
  const by = f.offset + f.slope * v;
  return {bend_deg: v + by, by, band: f.band, pairs: f.n, days: f.days, version: f.version};
}

/** The corrections as plain data, for the shared hand model. It says what it was learned on; whoever reads it must match all of that.
 * Made from the rows each time, so it is never the only copy. @param {Row[]} rows */
export function table(rows) {
  return [...fitAll(rows)].filter(([, f]) => f.use && 'offset' in f).map(([key, f]) => {
    const r = /** @type {Row} */ (rows.find(r => r.kind === 'camera' && group(r) === key)), q = /** @type {any} */ (f), one = (/** @type {number} */ v) => Math.round(v * 1000) / 1000;
    return {kind: 'joint-correction', version: f.version, device: r.device ?? r.phone, camera: r.camera, joint: r.joint, movement: r.movement, motion: r.motion, points: r.points ?? '3d',
      fingers: q.fingers, offset_deg: one(q.offset), slope: one(q.slope), band_deg: one(q.band), from_deg: q.from, to_deg: q.to, pairs: f.n, days: f.days, before_deg: one(q.before), after_deg: one(q.after)};
  });
}
