/* global BroadcastChannel, IDBKeyRange, URL, atob, btoa, console, crypto, fetch, indexedDB, localStorage, location, sessionStorage, setTimeout */
// @ts-check
// The one place where every app keeps things on this device. Nothing here sends anything.
// store.json lists what each app may keep, field by field. Anything that is not listed is refused, so a hand point, a picture
// or a video can't be kept by mistake: there is no field for one. A new kind of record is a new entry there.
// Drawings stay where the whiteboard keeps them (site/board-mount.js), and other apps' work where site/kit keeps it; "export everything" and "delete my data" cover both.
// Times are kept in UTC (…Z). local(time) shows one in the reader's own time zone.
const DB = 'posepointer', RECORDS = 'records', BOARD = 'posepointer.board', WORK = 'posepointer.work', BRAND = 'fluid-brand', LOGO = 'fluid-logo', V = 1;

/** @typedef {{app: string, kind: string, id: string, v: number, savedAt: string, [field: string]: any}} Saved */
/** @typedef {{limits: {text: number, list: number}, kinds: Record<string, Record<string, any>>, settings: Record<string, string|number|boolean>}} Rules */

const TIME = /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?Z$/;
/** A clean copy with only the listed fields, or an error that names the field. @param {any} value @param {any} shape @param {string} at @param {Rules['limits']} limits @returns {any} */
export function fit(value, shape, at, limits) {
  /** @param {string} why @returns {never} */
  const no = why => { throw new TypeError(`${at} ${why}, so nothing was saved`); };
  if (Array.isArray(shape)) {
    if (!Array.isArray(value)) no('must be a list');
    if (value.length > limits.list) no(`has more than ${limits.list} entries`);
    return value.map((/** @type {any} */ v, /** @type {number} */ i) => fit(v, shape[0], `${at}[${i}]`, limits));
  }
  if (typeof shape === 'object') {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) no('must be a record');
    for (const k of Object.keys(value)) if (!Object.hasOwn(shape, k) || k[0] === '_') no(`has a field that may not be kept: ${k}`);
    return Object.fromEntries(Object.entries(shape).filter(([k]) => k[0] !== '_').map(([k, s]) => [k, fit(value[k], s, `${at}.${k}`, limits)]));
  }
  if (shape.endsWith('?')) { if (value === null || value === undefined) return null; shape = shape.slice(0, -1); }
  if (shape === 'number') return Number.isFinite(value) ? value : no('must be a number');
  if (shape === 'flag') return typeof value === 'boolean' ? value : no('must be true or false');
  if (typeof value !== 'string') no('must be text');
  if (shape === 'time') return TIME.test(value) && !Number.isNaN(Date.parse(value)) ? value : no('must be a UTC time such as 2026-12-23T19:05:02Z');
  if (value.length > limits.text) no(`is longer than ${limits.text} letters`);
  if (/^data:|^blob:/i.test(value)) no('is a file, not text');
  return value;
}

/** @param {string} time a UTC time @param {Intl.DateTimeFormatOptions} [how] @returns {string} the same moment, in the reader's time zone */
export const local = (time, how = {dateStyle: 'medium', timeStyle: 'short'}) => new Date(time).toLocaleString(undefined, how);

/** @template T @param {IDBRequest<T>} ask @returns {Promise<T>} */
const answer = ask => new Promise((done, fail) => { ask.onsuccess = () => done(ask.result); ask.onerror = () => fail(ask.error); });

/** @type {Promise<IDBDatabase>|null} */ let opened = null;
function open() {
  opened ??= new Promise((done, fail) => {
    const ask = indexedDB.open(DB, 1);
    ask.onupgradeneeded = () => ask.result.createObjectStore(RECORDS, {keyPath: ['app', 'kind', 'id']});
    ask.onsuccess = () => { ask.result.onversionchange = () => { ask.result.close(); opened = null; }; done(ask.result); };
    ask.onerror = ask.onblocked = () => fail(ask.error ?? new Error("the browser's storage is busy"));
  });
  opened.catch(() => { opened = null; });
  return opened;
}
/** Runs one step, and answers only once the browser has written it. @template T @param {IDBTransactionMode} mode @param {(s: IDBObjectStore) => Promise<T>|T} run @returns {Promise<T>} */
async function step(mode, run) {
  const work = (await open()).transaction(RECORDS, mode), over = new Promise((done, fail) => { work.oncomplete = done; work.onabort = work.onerror = () => fail(work.error ?? new Error('nothing was saved')); });
  over.catch(() => {});
  let got;
  try { got = await run(work.objectStore(RECORDS)); } catch (error) { try { work.abort(); } catch { /* over already */ } throw error; }
  await over;
  return got;
}

/** @type {Promise<Rules>|null} */ let ruled = null;
const rules = () => { ruled ??= fetch(new URL('store.json', import.meta.url)).then(r => { if (!r.ok) throw new Error('store.json is missing'); return r.json(); }); ruled.catch(() => { ruled = null; }); return ruled; };
const SETTING = {app: 'core', kind: 'settings'};

/** What the person chose, or what store.json starts with. @param {string} name @returns {Promise<any>} */
export async function setting(name) {
  const {settings} = await rules();
  if (!Object.hasOwn(settings, name)) throw new TypeError(`${name} is not a setting in store.json`);
  const row = await step('readonly', s => answer(s.get([SETTING.app, SETTING.kind, name])));
  return row && typeof row.value === typeof settings[name] ? row.value : settings[name];
}
/** @param {string} name @param {string|number|boolean} value */
export async function choose(name, value) {
  const {settings} = await rules();
  if (!Object.hasOwn(settings, name) || typeof value !== typeof settings[name]) throw new TypeError(`${name} can't be set to ${value}`);
  await step('readwrite', s => answer(s.put({...SETTING, id: name, v: V, savedAt: new Date().toISOString(), value})));
}

/** One app's records. @param {string} app its id in site/apps.json */
export function keep(app) {
  /** @param {string} kind */
  const shape = async kind => { const all = await rules(), s = all.kinds[app]; if (!s || !Object.hasOwn(s, kind)) throw new TypeError(`${app}.${kind} is not in store.json`); return {shape: s[kind], limits: all.limits}; };
  return {
    /** Saves a record, or writes over the one with this id. Answers with it as kept, or null when its switch is off and nothing was kept.
     * @param {string} kind @param {Record<string, any>} record @param {string} [id] @returns {Promise<Saved|null>} */
    async save(kind, record, id = crypto.randomUUID()) {
      const {shape: s, limits} = await shape(kind), clean = fit(record, s, `${app}.${kind}`, limits);
      if (s._switch && (await setting(s._switch)) !== true) return null;
      const row = {...clean, app, kind, id: String(id), v: V, savedAt: new Date().toISOString()};
      await step('readwrite', st => answer(st.put(row)));
      return row;
    },
    /** Newest first. @param {string} kind @returns {Promise<Saved[]>} */
    async list(kind) {
      await shape(kind);
      const rows = await step('readonly', s => answer(s.getAll(IDBKeyRange.bound([app, kind], [app, kind, []]))));
      return rows.sort((a, b) => a.savedAt < b.savedAt ? 1 : a.savedAt > b.savedAt ? -1 : 0);
    },
    /** @param {string} kind @param {string} id */
    async remove(kind, id) { await shape(kind); await step('readwrite', s => answer(s.delete([app, kind, String(id)]))); }
  };
}

/** Storage that belongs to another part of the site, only if it is there: opening a missing one would make an empty one its owner can't use.
 * @template T @param {string} name @param {string} place @param {IDBTransactionMode} mode @param {(s: IDBObjectStore) => Promise<T>} run @returns {Promise<T|null>} */
async function other(name, place, mode, run) {
  const ask = indexedDB.open(name);
  ask.onupgradeneeded = () => ask.transaction?.abort();
  let db; try { db = await answer(ask); } catch (error) { if (/** @type {any} */ (error)?.name === 'AbortError') return null; throw error; }
  try {
    const work = db.transaction(place, mode), over = new Promise((done, fail) => { work.oncomplete = done; work.onabort = work.onerror = () => fail(work.error); });
    over.catch(() => {});
    const got = await run(work.objectStore(place)); await over; return got;
  } finally { db.close(); }
}
/** The whiteboard's. @template T @param {IDBTransactionMode} mode @param {(s: IDBObjectStore) => Promise<T>} run */
const board = (mode, run) => other(BOARD, 'board', mode, run);
/** The other apps', kept by site/kit/kit.js. @template T @param {IDBTransactionMode} mode @param {(s: IDBObjectStore) => Promise<T>} run */
const kit = (mode, run) => other(WORK, 'work', mode, run);
/** A customer's own logo and colors, kept by Fluid colors. @template T @param {IDBTransactionMode} mode @param {(s: IDBObjectStore) => Promise<T>} run */
const brand = (mode, run) => other(BRAND, 'brand', mode, run);
/** A person's own words or logo for the paint, kept by Fluid Colors (site/apps/fluid/logo.js). @template T @param {IDBTransactionMode} mode @param {(s: IDBObjectStore) => Promise<T>} run */
const logo = (mode, run) => other(LOGO, 'logo', mode, run);
/** Text stays text, and bytes become text. @param {string|ArrayBuffer} data */
function written(data) { if (typeof data === 'string') return data; const bytes = new Uint8Array(data), parts = []; for (let i = 0; i < bytes.length; i += 32768) parts.push(String.fromCharCode(...bytes.subarray(i, i + 32768))); return btoa(parts.join('')); }

/** Everything kept on this device, as one file's text. The drawing in it is a file that Excalidraw opens by itself. @returns {Promise<string>} */
export async function exportEverything() {
  const records = await step('readonly', s => answer(s.getAll()));
  const drawing = await board('readonly', async s => { const [now, files] = await Promise.all([answer(s.get('now')), answer(s.get('files'))]); return now && {type: 'excalidraw', version: 2, source: location.origin, elements: now.elements, appState: now.view ?? {}, files: files ?? {}}; });
  const rows = await kit('readonly', s => answer(s.getAll())), work = (rows ?? []).map(r => ({app: r.app, read: r.read, savedAt: r.savedAt, bytes: typeof r.data !== 'string', data: written(r.data)}));
  const own = await brand('readonly', s => answer(s.get('own'))), mine = await logo('readonly', s => answer(s.get('own')));
  const settings = Object.fromEntries(Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)]));
  return JSON.stringify({format: 'posepointer-my-data', version: 1, exportedAt: new Date().toISOString(), records, drawing: drawing ?? null, work, brand: own ?? null, logo: mine ?? null, settings}, null, 1);
}

/** Opens such a file on this device, or another one. Nothing that is here is written over: what is missing is added, and of each app's work the newest
 * copy becomes the one that opens next, and the work that was here an earlier copy that never makes way for newer ones. The drawing is given back as a file for the whiteboard, because
 * one board holds one drawing. Every record has to pass the same rules as a new one. @param {string} text @returns {Promise<{records: number, apps: string[], left: number, drawing: string|null}>} */
export async function importEverything(text) {
  let all; try { all = JSON.parse(text); } catch { throw new TypeError('not a file from "Export everything"'); }
  if (all?.format !== 'posepointer-my-data' || all.version !== 1 || !Array.isArray(all.records) || !Array.isArray(all.work ?? [])) throw new TypeError('not a file from "Export everything"');
  const {kinds, limits, settings} = await rules(); let records = 0, left = 0;
  const add = async (/** @type {Saved} */ row) => { const added = await step('readwrite', async s => { if (await answer(s.get([row.app, row.kind, row.id]))) return 0; await answer(s.put(row)); return 1; }); records += added; };
  const isSetting = (/** @type {any} */ r) => r?.app === SETTING.app && r.kind === SETTING.kind;
  for (const r of [...all.records.filter(isSetting), ...all.records.filter((/** @type {any} */ r) => !isSetting(r))]) try { // the switches first: they say what may be kept
    if (typeof r.id !== 'string' || r.id.length > limits.text || !TIME.test(r.savedAt)) throw new TypeError('no id or time');
    if (isSetting(r)) { if (!Object.hasOwn(settings, r.id) || typeof r.value !== typeof settings[r.id]) throw new TypeError('not a setting'); await add({...SETTING, id: r.id, v: V, savedAt: r.savedAt, value: r.value}); continue; }
    if (!Object.hasOwn(kinds, r.app) || !Object.hasOwn(kinds[r.app], r.kind)) throw new TypeError('not a kind of record');
    const shape = kinds[r.app][r.kind], {app, kind, id, savedAt} = r, fields = Object.fromEntries(Object.entries(r).filter(([k]) => !['app', 'kind', 'id', 'v', 'savedAt'].includes(k)));
    if (shape._switch && (await setting(shape._switch)) !== true) { left++; continue; }
    await add({...fit(fields, shape, `${app}.${kind}`, limits), app, kind, id, v: V, savedAt});
  } catch (error) { if (!(error instanceof TypeError)) throw error; console.warn('One record was left out:', error.message); left++; }
  /** @type {Map<string, any>} */ const newest = new Map();
  for (const w of all.work ?? []) if (typeof w?.app === 'string' && typeof w.data === 'string' && ['address', 'storage', 'page'].includes(w.read) && TIME.test(w.savedAt) && !(newest.get(w.app)?.savedAt >= w.savedAt)) newest.set(w.app, w);
  const apps = [];
  if (newest.size) {
    const ask = indexedDB.open(WORK, 1); ask.onupgradeneeded = () => ask.result.createObjectStore('work', {keyPath: ['app', 'id']}); (await answer(ask)).close(); // as site/kit/kit.js makes it
    const here = await kit('readonly', s => answer(s.getAll())) ?? [];
    for (const w of newest.values()) {
      const mine = here.filter(r => r.app === w.app).sort((a, b) => b.n - a.n), was = mine.find(r => r.why !== 'unread'); if (was && written(was.data) === w.data) continue;
      let data; try { data = w.bytes ? Uint8Array.from(atob(w.data), c => c.charCodeAt(0)).buffer : w.data; } catch { left++; continue; }
      const row = {app: w.app, id: crypto.randomUUID() + ':file', n: Math.max(Date.now(), (mine[0]?.n ?? 0) + 1), savedAt: w.savedAt, read: w.read, data};
      await kit('readwrite', async s => { if (was && !was.pin) { s.delete([w.app, was.id]); s.put({...was, id: crypto.randomUUID() + ':before', pin: true, why: 'file'}); } return answer(s.put(row)); }); apps.push(w.app); // under a new name, so that an app that is still open does not write over it
    }
  }
  for (const [k, value] of Object.entries(all.settings ?? {})) if (typeof value === 'string' && !k.startsWith(WORK + '.') && !k.startsWith(BOARD) && localStorage.getItem(k) === null) localStorage.setItem(k, value);
  if (all.brand && typeof all.brand === 'object') {
    const ask = indexedDB.open(BRAND, 1); ask.onupgradeneeded = () => ask.result.createObjectStore('brand'); (await answer(ask)).close(); // as site/apps/fluid/brand.js makes it, which checks a brand each time it opens one
    await brand('readwrite', async s => { if (!await answer(s.get('own'))) await answer(s.put(all.brand, 'own')); });
  }
  if (all.logo) { // words of one or two lines, or a picture that is in the file itself: an address would call another computer
    const {words, picture} = all.logo, fine = typeof words === 'string' ? words.trim() && words.length <= limits.text && {words} : typeof picture === 'string' && /^data:image\/png;base64,[\w+/=]+$/.test(picture) && {picture};
    if (fine) {
      const ask = indexedDB.open(LOGO); ask.onupgradeneeded = () => ask.result.createObjectStore('logo'); (await answer(ask)).close(); // as site/apps/fluid/logo-page.js makes it
      await logo('readwrite', async s => { if (!await answer(s.get('own'))) await answer(s.put(fine, 'own')); });
    } else left++;
  }
  return {records, apps, left, drawing: all.drawing?.type === 'excalidraw' ? JSON.stringify(all.drawing) : null};
}

/** Deletes all of it: records, settings, the drawing and the other apps' work. A board or an app that is open anywhere is emptied too, or it would keep its work again. */
export async function deleteMyData() {
  const news = new BroadcastChannel(BOARD), apps = new BroadcastChannel(WORK);
  apps.postMessage('forget');
  try {
    // An open board answers once it has let go of its drawing. With none open nobody answers, so this waits only a moment.
    await new Promise(done => { news.onmessage = ({data}) => { if (data === 'forgotten') done(0); }; news.postMessage('forget'); setTimeout(done, 1000, 0); });
    await step('readwrite', s => answer(s.clear()));
    await board('readwrite', s => answer(s.clear()));
    await kit('readwrite', s => answer(s.clear()));
    await brand('readwrite', s => answer(s.clear()));
    await logo('readwrite', s => answer(s.clear()));
    localStorage.clear(); sessionStorage.clear();
  } finally { apps.postMessage('forgotten'); news.close(); apps.close(); }
}
