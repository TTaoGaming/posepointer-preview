// @ts-check
// The person's own range-of-motion file. Nothing is kept by the tool: the user exports it, opens it next time to add
// to it, and saves a new copy. Rows are only ever added. A therapist's or a clinic's reading is a row of its own that
// points at the camera row, so the camera value is never overwritten.
// Angles are bend in degrees: 0 = straight, positive = toward the palm, negative = bent back (rom.mjs's convention).

export const FORMAT = 'posepointer-hand-rom', VERSION = 1;
export const COLUMNS = ['id', 'kind', 'of', 'time', 'side', 'finger', 'joint', 'movement', 'motion', 'bend_deg', 'by', 'method',
  'tries', 'trust', 'points', 'other_deg', 'low_deg', 'high_deg', 'p05_deg', 'p95_deg', 'readings', 'skipped', 'seconds', 'line', 'device', 'phone', 'camera', 'palm_share', 'hand_view', 'app_version', 'sample',
  'value_deg', 'band_low_deg', 'band_high_deg', 'band_view', 'band_enough', 'band_source', 'band_version', 'taken', 'band_caution',
  'repeat_low_deg', 'repeat_high_deg', 'repeat_tries', 'repeat_note', 'repeat_version'];
// tries: the held tries behind a camera value. trust: 'rough' when one front camera cannot carry that joint and movement.
// points: which of the tracker's points the angle came from, '3d' (also when empty) or 'picture'; other_deg: what the
// other points gave for the same tries. The two are never mixed in one history or one correction.
// low_deg, high_deg: 5th and 95th percentile of the readings while this shape was held. p05_deg, p95_deg: the same over the
// whole session; readings: how many; skipped: how many were left out because no hand can do them; seconds: how long; line: the bend over the
// session in equal steps, '-' where nothing was read. All of it is the camera's own spread, not its error.
// value_deg to band_version: the hand model's best estimate of what a goniometer would show, and how far off it may be. bend_deg stays
// what the camera read. band_source is JSON text, {name, link, from}. No value_deg beside a band_view: it can't tell.
// band_caution: words that are printed beside value_deg wherever it shows, when the study can't vouch for it.
// taken: 'guided' = the person was asked to open and close; 'play' = the hand was only seen while an app was used. Older files have none of these.
// repeat_low_deg to repeat_version: where one more try by this hand, that day, would likely land (hand model, repeat.ts). It says how closely the
// tries agree and not how far off the camera is. No numbers: repeat_note says why. Older files have none of these either.
// joint 'total': the finger's joints added up, knuckle to tip (total active motion).
// device: a random id made for this file, so readings from two phones never mix. It is kept only in the person's file.
// palm_share: palm length as a share of the picture height, to see whether the hand was as close as last time.
const KINDS = ['camera', 'therapist', 'clinic'], NUMBERS = ['bend_deg', 'other_deg', 'low_deg', 'high_deg', 'p05_deg', 'p95_deg', 'readings', 'skipped', 'seconds', 'palm_share', 'value_deg', 'band_low_deg', 'band_high_deg', 'repeat_low_deg', 'repeat_high_deg', 'repeat_tries'], TRUTHS = ['sample', 'band_enough'];
const ONE_OF = {side: ['Left', 'Right'], finger: ['thumb', 'index', 'middle', 'ring', 'little'], joint: ['mcp', 'pip', 'dip', 'ip', 'total'],
  movement: ['flexion', 'extension'], motion: ['active', 'passive']};

/** @typedef {Record<string, string|number|boolean|null>} Row */

/** Returns a clean copy, or throws saying what is wrong. @param {any} raw @param {number} n @returns {Row} */
function row(raw, n) {
  const bad = (/** @type {string} */ why) => { throw new Error(`row ${n}: ${why}`); };
  if (!raw || typeof raw !== 'object') bad('not a row');
  /** @type {Row} */ const out = {};
  for (const k of COLUMNS) {
    const v = raw[k] ?? null;
    if (v !== null && (NUMBERS.includes(k) ? !Number.isFinite(v) : TRUTHS.includes(k) ? typeof v !== 'boolean' : typeof v !== 'string')) bad(`${k} is damaged`);
    out[k] = v;
  }
  if (!out.id) bad('no id');
  if (!KINDS.includes(String(out.kind))) bad('unknown kind');
  if (!out.time || Number.isNaN(Date.parse(String(out.time)))) bad('no time');
  for (const [k, ok] of Object.entries(ONE_OF)) if (!ok.includes(String(out[k]))) bad(`${k} is not one of ${ok.join(', ')}`);
  if (out.bend_deg === null || Math.abs(Number(out.bend_deg)) > (out.joint === 'total' ? 360 : 180)) bad('angle out of range');
  const band = [out.band_low_deg, out.value_deg, out.band_high_deg], most = out.joint === 'total' ? 360 : 180;
  if (band.some(v => v !== null) && (band.includes(null) || Number(band[0]) > Number(band[1]) || Number(band[1]) > Number(band[2]) || band.some(v => Math.abs(Number(v)) > most))) bad('error bar is damaged');
  const again = [out.repeat_low_deg, out.repeat_high_deg];
  if (again.some(v => v !== null) && (again.includes(null) || Number(again[0]) > Number(again[1]) || again.some(v => Math.abs(Number(v)) > 2 * most))) bad('repeat range is damaged');
  if (out.taken !== null && !['guided', 'play'].includes(String(out.taken))) bad('does not say how it was taken');
  if (out.kind !== 'camera' && !out.of) bad('does not say which camera row it belongs to');
  return out;
}

/** @param {string} text the file the user opened @returns {Row[]} */
export function open(text) {
  let file;
  try { file = JSON.parse(text); } catch { throw new Error('This file is damaged or is not a hand record.'); }
  if (file?.format !== FORMAT || !Array.isArray(file.rows)) throw new Error('This file is damaged or is not a hand record.');
  if (file.version !== VERSION) throw new Error(`This file is version ${file.version}; this app reads version ${VERSION}.`);
  return append([], file.rows);
}

/** Old rows stay exactly as they were. The same row twice is skipped; the same id with other values is refused.
 * @param {Row[]} old @param {any[]} added @returns {Row[]} */
export function append(old, added) {
  const out = old.slice(), seen = new Map(old.map(r => [r.id, JSON.stringify(r)]));
  added.forEach((raw, i) => {
    const r = row(raw, out.length + 1 + i), was = seen.get(r.id), now = JSON.stringify(r);
    if (was === now) return;
    if (was) throw new Error(`Two different rows share the id ${r.id}. Nothing was added.`);
    seen.set(r.id, now);
    out.push(r);
  });
  const camera = new Set(out.filter(r => r.kind === 'camera').map(r => r.id));
  for (const r of out) if (r.kind !== 'camera' && !camera.has(r.of)) throw new Error(`Row ${r.id} points at a camera row that is not in the file.`);
  return out;
}

/** extra: other parts that travel in the same file (profile.mjs). A reader that does not know them skips them.
 * @param {Row[]} rows @param {object} [extra] */
export const toJSON = (rows, extra = {}) => JSON.stringify({...extra, format: FORMAT, version: VERSION, rows}, null, 1);

/** One spreadsheet cell. @param {Row[string]} v */
export function csvCell(v) {
  let s = v === null ? '' : String(v);
  // a spreadsheet would run text that starts like a formula
  if (typeof v === 'string' && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}
/** @param {Row[]} rows */
export const toCSV = rows => [COLUMNS.join(','), ...rows.map(r => COLUMNS.map(k => csvCell(r[k])).join(','))].join('\r\n') + '\r\n';
