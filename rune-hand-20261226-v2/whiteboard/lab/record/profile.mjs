// @ts-check
// Each finger's own open and curled bend, so hand control can use a person's own range instead of one fixed angle.
// It travels in the same file as the range-of-motion rows. hand-profile.mjs is the one reader and the one definition of
// the bend; it is a byte copy of the trigger's own file, so change it there first.
// The bend is raw and is not a clinical angle.

import {KIND, VERSION, SIGNAL, bend} from './hand-profile.mjs';

const FINGER = ['index', 'middle', 'ring', 'little'], SIDES = ['Left', 'Right'], POSES = /** @type {const} */ (['open', 'point', 'fist']);
/** The newest visits that make up a person's present range; a hand in therapy changes. */
const RECENT = 5;

/** @typedef {{time:string, device:string, sample?:boolean, side:string, finger:string, open:number[], point:number[], fist:number[]}} Curl */
/** @param {number[]} v */
const median = v => { const s = [...v].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

/** @param {{x:number,y:number,z:number}[]} p 21 picture points @param {number} aspect @returns {Record<string, number|null>} */
export const curlOf = (p, aspect) => Object.fromEntries(FINGER.map(f => { const v = bend(p, f, aspect); return [f, Number.isFinite(v) ? v : null]; }));

/** Clean copies, or an error that says what is wrong. @param {any} list @returns {Curl[]} */
export function curls(list) {
  if (list === undefined) return [];
  const bad = () => { throw new Error('The finger ranges in this file are damaged.'); };
  if (!Array.isArray(list)) return bad();
  return list.map(c => {
    if (!c || !SIDES.includes(c.side) || !FINGER.includes(c.finger) || typeof c.device !== 'string' || Number.isNaN(Date.parse(c.time))) bad();
    for (const k of POSES) if (!Array.isArray(c[k]) || !c[k].every((/** @type {any} */ v) => Number.isFinite(v) && v >= 0 && v <= 360)) bad();
    return {time: c.time, device: c.device, sample: c.sample === true, side: c.side, finger: c.finger, open: [...c.open], point: [...c.point], fist: [...c.fist]};
  });
}
/** @param {Curl} c */
const key = c => `${c.time}/${c.side}/${c.finger}`;
/** @param {Curl[]} old @param {Curl[]} added */
export const addCurls = (old, added) => { const seen = new Set(old.map(key)); return [...old, ...added.filter(c => !seen.has(key(c)))]; };

/** What the trigger reads: one device's present range for each hand and finger, never mixed with another device.
 * curled is null until that finger has been seen curled, and the trigger then keeps its own default.
 * @param {Curl[]} all @param {string|null} device */
export function profile(all, device) {
  // a recorded hand never becomes part of a person's own range
  const sample = !!all.at(-1)?.sample;
  const hands = Object.fromEntries(SIDES.map(side => [side.toLowerCase(), {fingers: Object.fromEntries(FINGER.map(finger => {
    const mine = all.filter(c => !!c.sample === sample && c.device === device && c.side === side && c.finger === finger).sort((a, b) => Date.parse(a.time) - Date.parse(b.time)).slice(-RECENT);
    // the index is only curled in a fist; a point keeps it straight
    const curl = (/** @type {Curl} */ c) => c.fist.length ? c.fist : finger === 'index' ? [] : c.point;
    const sum = (/** @type {(c:Curl)=>number[]} */ pick) => {
      const visits = mine.map(pick).filter(v => v.length), v = visits.flat();
      return v.length ? [Math.round(median(visits.map(median))), Math.round(Math.max(...v) - Math.min(...v))] : [null, null];
    };
    const [open, openSpread] = sum(c => c.open), [curled, curledSpread] = sum(curl);
    return [finger, {open, curled, openSpread, curledSpread, visits: mine.length}];
  }))}]));
  return {kind: KIND, version: VERSION, device, signal: SIGNAL, sample, hands};
}
