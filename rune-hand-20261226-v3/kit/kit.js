// @ts-check
/* global Blob, BroadcastChannel, Event, FileReader, HTMLAnchorElement, IDBKeyRange, Storage, URL, addEventListener, atob, clearTimeout, console, crypto, dispatchEvent, document, getComputedStyle, history, indexedDB, localStorage, location, navigator, queueMicrotask, requestAnimationFrame, sessionStorage, setTimeout, window */
// Keeps an app's work on this device, brings it back, and lets a person take it along. README.md in this folder has the spec lines.
// site/build.py puts this into the page of every app with a "work" entry in site/apps.json, ahead of the app's own scripts:
// data-app is its id, data-label its name, data-work the entry. Nothing here is sent anywhere.
// Every visit writes to places of its own and never over those of another visit, so two tabs or a damaged copy cost nothing.
(() => {
  const SETTLE = 400; // ms after the last press, key or change until a copy is written
  const SPARE = 6; // earlier copies that stay
  const ASIDE = 6; // on top of those: what a person had when other work took its place
  const LONGEST = 5000; // ms of one stroke after another until a copy is written between two of them
  const STEADY = 3000; // ms an opened copy must have stood before it counts as one that does not stop the page
  const words = {
    button: 'Save and share', title: 'Save and share', picture: 'Save a picture', work: 'Save my work', open: 'Open saved work', close: 'Close', earlier: 'Earlier copies on this device', before: {file: 'Before you opened the data file: ', opened: 'Before you opened other work: ', cleared: 'Before you started over: ', unread: 'Could not be opened: '},
    kept: 'Your work is kept on this device by itself.', nothing: 'Nothing to keep yet. Your work is kept on this device by itself.', only: 'Take a picture of what you see.',
    full: 'Your last changes could not be kept on this device. Save a copy before you leave: open Menu, then Save and share.',
    unkept: 'Your last changes are not kept on this device.', damaged: 'The last copy of your work could not be opened, so the one before it is here.', none: 'The work kept here could not be opened, so you start anew. It stays on this device.',
    closed: 'This browser does not let this page keep anything, so what you do here is gone when you leave.',
    unread: 'The work kept on this device could not be read. New work is not kept in this visit, so that nothing is written over.',
    stopped: 'The last copy of your work stopped this page twice, so the one before it is here. You can still open it from Save and share.',
    noRoom: 'There is no room on this device to open the work kept here. It is still kept. Make room, then open the app again.', noPicture: 'A picture could not be made here.', noFile: 'The file could not be made.', saved: 'Saved as ', opened: 'Opened.', notOurs: 'This is not a file from Save my work.', other: 'This file is from another app.', version: 'This file is from another version of this app and can\'t be opened here.', wrong: 'This file could not be opened. Your work is as it was.'
  };
  /** @typedef {string|ArrayBuffer} Data */
  /** @typedef {{app: string, id: string, n: number, savedAt: string, read: string, data: Data, pin?: boolean, why?: 'file'|'opened'|'cleared'|'unread', opened?: boolean}} Row a pinned copy never makes way for newer ones; why: what took its place; opened: it came from a file or another copy, and nothing was done to it since */
  /** @typedef {{save: () => Data, open: (data: Data, first: boolean) => void}} Port what a page gives as posePointerPage.work */
  const tag = /** @type {HTMLScriptElement} */ (document.currentScript), app = tag.dataset.app ?? '', label = tag.dataset.label ?? app;
  /** @type {{read: 'address'|'storage'|'page'|'none', keys?: string, clears?: string[], files?: {label: string, end: string, call: string}[]}} */
  const work = JSON.parse(tag.dataset.work ?? '{}');
  const NOTE = 'posepointer.work.note:' + app, OPENING = 'posepointer.work.opening:' + app, AGAIN = 'posepointer.work.again:' + app, SAYS = 'posepointer.work.says:' + app;
  let TAB = crypto.randomUUID();

  // ---- the device ----
  /** @template T @param {IDBRequest<T>} ask @returns {Promise<T>} */
  /** @type {Promise<IDBDatabase>|null} */ let opened = null, /** @type {IDBDatabase|null} */ held = null;
  function database() {
    opened ??= new Promise((done, fail) => {
      const ask = indexedDB.open('posepointer.work', 1);
      ask.onupgradeneeded = () => ask.result.createObjectStore('work', {keyPath: ['app', 'id']});
      ask.onsuccess = () => { ask.result.onversionchange = ask.result.onclose = () => { ask.result.close(); opened = held = null; }; done(held = ask.result); };
      ask.onerror = ask.onblocked = () => fail(ask.error ?? new Error('the storage is busy'));
    });
    opened.catch(() => { opened = null; });
    return opened;
  }
  /** One step, over only when the browser has written it. With the storage open it is handed over at once, whole, so it also gets through from a page that is just going. @template T @param {IDBTransactionMode} mode @param {(s: IDBObjectStore) => T} run @returns {Promise<T>} */
  async function step(mode, run) {
    const deal = (held ?? await database()).transaction('work', mode), over = new Promise((done, fail) => { deal.oncomplete = done; deal.onabort = deal.onerror = () => fail(deal.error ?? new Error('nothing was written')); });
    over.catch(() => {});
    const got = run(deal.objectStore('work')); if (mode === 'readwrite') deal.commit?.(); await over; return got;
  }
  /** Newest first. @returns {Promise<Row[]>} */
  const list = async () => { const asked = await step('readonly', s => s.getAll(IDBKeyRange.bound([app], [app, []]))); return asked.result.sort((a, b) => b.n - a.n); };
  /** @param {string} key @param {string|null} value @returns {boolean} whether it stands there now */
  const note = (key, value) => { try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value); return true; } catch { return false; } };
  /** @param {string} key @returns {any} */
  const noted = key => { try { return JSON.parse(localStorage.getItem(key) ?? 'null'); } catch { return null; } };

  // ---- where this app has its work ----
  const setItem = Storage.prototype.setItem;
  /** The browser refuses storage altogether, as with all cookies blocked. */ const closed = (() => { try { return !localStorage || !sessionStorage; } catch { return true; } })();
  const own = () => closed ? [] : Object.keys(localStorage).filter(k => k.startsWith(work.keys ?? '\0') && !k.startsWith('posepointer.')).sort();
  /** What the app wanted to keep by itself and the browser refused. It is still in the copy and in the saved file. @type {Map<string, string>} */ const missed = new Map();
  /** @returns {[string, string][]} */
  const entries = () => [...new Map([...own().map(k => /** @type {[string, string]} */ ([k, localStorage.getItem(k) ?? ''])), ...missed])].sort((a, b) => a[0] < b[0] ? -1 : 1);
  /** Work that is text must be in its place before the app starts, so these two open by starting the app again. @type {Record<string, Port>} */
  const texts = {
    address: {save: () => location.hash, open: data => { if (typeof data !== 'string' || data[0] !== '#') throw new TypeError('not an address'); history.replaceState(null, '', location.pathname + location.search + data); }},
    storage: {save: () => { const all = entries(); return all.length ? JSON.stringify(all) : ''; }, open: data => {
      const all = JSON.parse(/** @type {string} */ (data));
      if (!Array.isArray(all) || !all.every(e => Array.isArray(e) && typeof e[0] === 'string' && e[0].startsWith(work.keys ?? '\0') && typeof e[1] === 'string')) throw new TypeError('not this app\'s entries');
      const was = entries(), put = (/** @type {[string, string][]} */ list) => { for (const k of own()) localStorage.removeItem(k); for (const [k, v] of list) setItem.call(localStorage, k, v); };
      try { put(all); missed.clear(); } catch (error) { try { put(was); } catch { /* as much of it as fits */ } throw error; } // never half of one and half of the other
    }}
  };
  const isText = work.read in texts;
  /** @type {Port|null} */ let port = texts[work.read] ?? null;

  // ---- keeping ----
  /** @typedef {Pick<Row, 'id'|'n'|'pin'|'why'|'opened'>} Place @param {Row} row @returns {Place} */ const placed = ({id, n, pin, why, opened}) => ({id, n, pin, why, opened});
  /** @type {Place[]} */ let index = []; // the copies on this device, newest first
  let ready = false, over = false, failed = false, borrowed = false, top = 0, turns = 0, /** @type {string|null} */ current = null, /** @type {Data|null} */ last = null;
  /** @type {ReturnType<typeof setTimeout>|undefined} */ let timer;
  let since = 0; // when the first thing happened that no copy has yet
  const lost = () => failed || missed.size > 0;
  const pressed = new Set();
  /** @param {Data|null} a @param {Data|null} b */
  function same(a, b) {
    if (a === null || b === null || typeof a === 'string' || typeof b === 'string') return a === b;
    if (a.byteLength !== b.byteLength) return false;
    const x = new Uint8Array(a), y = new Uint8Array(b); return x.every((v, i) => v === y[i]);
  }
  /** The oldest copies make way for this one. @param {Row} row */
  async function store(row) {
    const mine = index.filter(r => r.id !== row.id), loose = mine.filter(r => !r.pin), aside = loose.filter(r => r.why), plain = loose.filter(r => !r.why);
    const fits = (/** @type {Place[]} */ old) => step('readwrite', s => { for (const r of old) s.delete([app, r.id]); s.put(row); }).then(() => { index = [placed(row), ...mine.filter(r => !old.includes(r))].sort((a, b) => b.n - a.n); });
    // Only looked at and not changed, a copy is here twice. Those go first, or looking through the earlier copies would use them up.
    try { await fits([...aside.slice(ASIDE), ...plain.filter(r => r.opened).slice(2), ...plain.filter(r => !r.opened).slice(SPARE)]); }
    // No room: the earlier copies make way, all but the newest, and the newest that other work took the place of. If it still does not fit, that step undoes itself and they are all still there.
    catch (error) { const old = loose.filter(r => r !== mine[0] && r !== aside[0]); if (!old.length) throw error; await fits(old); }
  }
  /** Two places take turns, so the copy before this one stays until this one is whole. @param {Data} data */
  async function write(data, opened = false) {
    const id = TAB + (turns++ % 2 ? ':b' : ':a'), n = top = Math.max(Date.now(), top + 1); borrowed = opened;
    const noteStands = !isText || note(NOTE, JSON.stringify({n, data}));
    await store({app, id, n, savedAt: new Date().toISOString(), read: work.read, data, opened});
    if (!noteStands) note(NOTE, null); // an older note would come back in place of this copy
    current = id;
  }
  /** Other work is about to take the place of this. What is here is taken at once, and keeps a place that later changes don't write to. @param {'opened'|'cleared'} why */
  async function setAside(why) {
    const kept = keep(true); if (!ready || over || !port || borrowed) return kept;
    const data = port.save(), was = TAB, n = top = Math.max(Date.now(), top + 1); TAB = crypto.randomUUID();
    await kept; if (!data || !isText && !current && !failed) return; // nothing was done here yet
    const rows = await list(), there = rows.find(r => (r.pin || r.why) && same(r.data, data)); if (there) { current = there.id; return; }
    const here = rows.find(r => r.id === current && same(r.data, data));
    const row = here?.id.startsWith(was) ? here : {app, id: was + ':aside', n, savedAt: here?.savedAt ?? new Date().toISOString(), read: work.read, data}; // a place of another visit may still be written to by that one
    await store({...row, why}); current = row.id;
  }
  /** The work that was here is open, and from now on changes are kept. */
  const start = () => { ready = true; document.documentElement.dataset.kit = 'ready'; };
  async function keep(closing = false, opened = false) {
    clearTimeout(timer);
    if (!ready || over || !port) return;
    if (pressed.size && !closing) return;
    since = 0;
    let data; try { data = port.save(); } catch (error) { console.warn('The work could not be read:', error); return; }
    if (isText && !data || same(data, last)) return; // no text at all is storage that was emptied, not work
    const before = last; last = data;
    try { await write(data, opened); if (failed) { failed = false; if (!lost()) say(''); } remain(); }
    catch (error) { console.warn('The work was not kept:', error); if (last === data) last = before; failed = true; say(words.full); }
  }
  const soon = () => { if (!ready) return; since ||= Date.now(); clearTimeout(timer); timer = setTimeout(keep, Date.now() - since > LONGEST ? 0 : SETTLE); };
  // Asked once, after there is something to lose. Firefox would put a question to the person, so there it is left out.
  let asked = false;
  const remain = () => { if (!asked && !('mozInnerScreenX' in window)) { asked = true; navigator.storage?.persist?.().catch(() => {}); } };
  addEventListener('pointerdown', e => pressed.add(e.pointerId), true);
  for (const type of ['pointerup', 'pointercancel']) addEventListener(type, e => { pressed.delete(/** @type {PointerEvent} */ (e).pointerId); soon(); }, true);
  for (const type of ['keyup', 'input', 'change', 'click', 'drop']) addEventListener(type, soon, true);
  addEventListener('blur', () => pressed.clear());
  document.addEventListener('visibilitychange', () => { if (document.hidden) void keep(true); });
  addEventListener('pagehide', () => { note(OPENING, null); void keep(true); });
  addEventListener('beforeunload', e => { if (lost()) e.preventDefault(); });
  // An app that keeps itself in localStorage mostly says nothing when the browser refuses. The kit hears it here and says it.
  if (work.read === 'storage' && !closed) {
    Storage.prototype.setItem = function (/** @type {string} */ key, /** @type {string} */ value) {
      const its = String(key).startsWith(work.keys ?? '\0') && this !== sessionStorage;
      try { setItem.call(this, key, value); } catch (error) { if (its) { missed.set(String(key), String(value)); say(words.full); soon(); } throw error; }
      if (its) { if (missed.delete(String(key)) && !lost()) say(''); soon(); }
    };
  }

  // ---- bringing back ----
  /** How often this copy was begun and the page was gone before it stood. @param {string} id */
  const tried = id => noted(OPENING)?.[id] ?? 0;
  /** A copy that does not open here may still open in a later version, so it stays. @param {Row} row */
  const hold = row => row.why === 'unread' ? null : store({...row, pin: true, why: 'unread'}).catch(error => console.warn('It could not be marked:', error));
  /** @param {(row: Row) => void} open */
  async function bring(open) {
    const rows = await list(); index = rows.map(placed); top = rows[0]?.n ?? 0;
    let why = '', here = false;
    for (const row of rows) {
      if (tried(row.id) >= 2) { why ||= words.stopped; await hold(row); continue; }
      note(OPENING, JSON.stringify({...noted(OPENING), [row.id]: tried(row.id) + 1}));
      try { open(row); here = true; current = row.id; borrowed = !!row.opened; setTimeout(() => note(OPENING, null), STEADY); break; }
      catch (error) { console.warn('A copy could not be opened:', error); why ||= words.damaged; await hold(row); }
    }
    if (why) say(here ? why : words.none);
  }
  const unread = (/** @type {unknown} */ error) => { console.warn('The kept work could not be opened:', error); failed = true; say(closed ? words.closed : /** @type {any} */ (error)?.name === 'QuotaExceededError' ? words.noRoom : words.unread); };
  let begun = false;
  /** The page has said how its work is read. @param {Port} its */
  function begin(its) {
    if (begun || work.read !== 'page') return;
    begun = true; port = its;
    const plain = its.save();
    bring(row => its.open(row.data, true)).then(() => { last = index.length ? its.save() : plain; start(); }, unread);
  }
  // An app whose work is text starts with it. If that stops the app, the kit takes it out again: a bad file goes, a bad copy is left alone.
  let broke = false; if (isText) addEventListener('error', e => { if (e.error) broke = true; });
  const said = (/** @type {string} */ from) => { try { const key = sessionStorage.getItem(from); sessionStorage.removeItem(from); return key; } catch { return null; } };
  /** What this start was asked to open. tried: the copies that this chain of starts has tried, so that it ends. @typedef {{tried: string[], file?: boolean, back?: string|null, last?: boolean}} Again */
  const askAgain = (/** @type {Again} */ again) => { try { sessionStorage.setItem(AGAIN, JSON.stringify(again)); } catch { /* then the start is not looked at */ } };
  /** Starts with the newest copy that opens. @param {Row[]} rows @param {string[]} tried @param {'damaged'|'wrong'|''} why */
  async function next(rows, tried, why) {
    const must = !!why; // the app stands still with what it has now
    for (const row of rows) {
      if (row.why === 'unread' || tried.includes(row.id)) continue;
      tried = [...tried, row.id];
      try { askAgain({tried}); if (why) sessionStorage.setItem(SAYS, why); return restart(row.data, row.n); }
      catch (error) { said(AGAIN); if (/** @type {any} */ (error)?.name === 'QuotaExceededError') throw error; console.warn('A copy could not be opened:', error); why ||= 'damaged'; await hold(row); }
    }
    if (!must) return say(words.none);
    askAgain({tried, last: true}); sessionStorage.setItem(SAYS, why === 'wrong' ? why : 'none'); note(NOTE, null);
    for (const k of own()) localStorage.removeItem(k);
    history.replaceState(null, '', location.pathname + location.search); over = true; location.reload();
  }
  if (closed && isText) { failed = true; queueMicrotask(() => say(words.closed)); }
  else if (isText) {
    const its = /** @type {Port} */ (port), late = noted(NOTE), empty = !its.save();
    if (empty && typeof late?.data === 'string') try { its.open(late.data, true); } catch (error) { console.warn('The note could not be opened:', error); }
    // The app has started and has written what it starts with. Only a change after that is work.
    addEventListener('load', () => setTimeout(async () => {
      try {
        const rows = await list(); index = rows.map(placed); top = Math.max(rows[0]?.n ?? 0, late?.n ?? 0); last = its.save(); const mine = rows.find(r => r.data === last), asked = said(AGAIN), /** @type {Again|null} */ again = asked && JSON.parse(asked); current = mine?.id ?? null; borrowed = !!mine?.opened;
        if (again) await new Promise(done => setTimeout(done, 400)); // a stop can come a moment after the start
        if (again && broke && !again.last) { // by its id: the app may have written something else in its place by now
          const bad = rows.find(r => r.id === again.tried.at(-1));
          if (again.file && bad) { await step('readwrite', s => s.delete([app, bad.id])); index = index.filter(r => r.id !== bad.id); } else if (bad) await hold(bad);
          return await next(rows.sort((a, b) => +(b.id === again.back) - +(a.id === again.back)), again.tried, again.file ? 'wrong' : 'damaged');
        }
        // After a power cut the note can be older than the copy. Then the app starts once more, with the copy.
        // The same when the newest copy came from "Open my data file". What the app has by itself becomes a copy first, and that one stays.
        const brought = rows[0]?.id.endsWith(':file') && rows[0].data !== last;
        if (brought && last && !current) { const mine = /** @type {Row} */ ({app, id: TAB + ':own', n: rows[0].n - 1, savedAt: new Date().toISOString(), read: work.read, data: last, pin: true, why: 'file'}); await store(mine); rows.splice(1, 0, mine); }
        const best = rows.find(r => r.why !== 'unread'); if ((empty || brought) && best && best.n > (late?.n ?? 0) && !again) { await next(rows, [], ''); if (over) return; }
        start(); const key = said(SAYS); if (key) say(/** @type {any} */ (words)[key]);
      } catch (error) { unread(error); }
    }), {once: true});
  } else if (work.read === 'none') start();
  /** Starts the app again with this copy in place. @param {Data} data @param {number} n */
  function restart(data, n) {
    /** @type {Port} */ (port).open(data, false); // throws with everything as it was when the text is not this app's or does not fit
    if (!note(NOTE, JSON.stringify({n, data}))) note(NOTE, null); // the work is in its place already, so this start does not need the note
    over = true; location.reload();
  }
  /** Opens other work in the running app. What was there is a copy first. @param {Data} data */
  async function change(data) {
    await setAside('opened');
    if (isText) {
      const back = current;
      /** @type {Port} */ (port).open(data, false); over = true;
      let kept = ''; await write(data, true).then(() => { kept = current ?? ''; }, error => console.warn('It is open, but there is no copy of it yet:', error)); // the newest copy, so that it also comes back in another tab
      askAgain({tried: [kept], file: true, back});
      return location.reload();
    }
    const its = /** @type {Port} */ (port), was = its.save();
    try { its.open(data, false); } catch (error) { its.open(was, false); throw error; }
    await keep(true, true);
  }

  // "Delete my data" (flagship/lab/store/store.mjs): from the first word on nothing is kept, and at the last the app starts anew.
  if (typeof BroadcastChannel === 'function') new BroadcastChannel('posepointer.work').onmessage = ({data}) => {
    if (data === 'forget') { over = true; clearTimeout(timer); }
    if (data === 'forgotten') { try { sessionStorage.removeItem(AGAIN); } catch { /* none */ } history.replaceState(null, '', location.pathname + location.search); location.reload(); }
  };

  // ---- taking along ----
  /** @param {Blob} blob @param {string} name */
  function give(blob, name) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000); tell(words.saved + name);
  }
  const named = (/** @type {string} */ end) => { const t = new Date(), two = (/** @type {number} */ v) => String(v).padStart(2, '0'); return `${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${t.getFullYear()}-${two(t.getMonth() + 1)}-${two(t.getDate())}-${two(t.getHours())}${two(t.getMinutes())}.${end}`; };
  const pictures = () => [...document.body.querySelectorAll('canvas')].map(c => ({c, r: c.getBoundingClientRect()})).filter(({c, r}) => c.width && r.width > 1 && r.height > 1 && c.checkVisibility?.({visibilityProperty: true, opacityProperty: true}) !== false);
  /** All canvases as they lie on the page. A 3D picture is there only in the frame it was drawn in, so this looks again until it has caught one. */
  async function picture() {
    const all = pictures();
    if (!all.length) return null;
    const left = Math.min(...all.map(a => a.r.left)), up = Math.min(...all.map(a => a.r.top)), big = all.reduce((a, b) => b.r.width * b.r.height > a.r.width * a.r.height ? b : a), scale = big.c.width / big.r.width;
    const k = document.createElement('canvas'), g = /** @type {CanvasRenderingContext2D} */ (k.getContext('2d')), small = document.createElement('canvas'), s = /** @type {CanvasRenderingContext2D} */ (small.getContext('2d', {willReadFrequently: true}));
    k.width = Math.round((Math.max(...all.map(a => a.r.right)) - left) * scale); k.height = Math.round((Math.max(...all.map(a => a.r.bottom)) - up) * scale); small.width = small.height = 48;
    /** @type {Promise<Blob|null>|null} */ let flat = null;
    for (let i = 0; i < 40; i++) {
      if (i === 10) dispatchEvent(new Event('resize')); // an app that draws only when something changes
      await new Promise(requestAnimationFrame);
      g.clearRect(0, 0, k.width, k.height); s.clearRect(0, 0, 48, 48);
      for (const {c, r} of all) g.drawImage(c, (r.left - left) * scale, (r.top - up) * scale, r.width * scale, r.height * scale);
      s.drawImage(k, 0, 0, 48, 48);
      const seen = s.getImageData(0, 0, 48, 48).data; if (seen.every(v => !v)) continue;
      const back = [document.body, document.documentElement].map(e => getComputedStyle(e).backgroundColor).find(c => c && !/^(transparent|rgba\(.*, 0\))$/.test(c)) ?? '#fff';
      g.globalCompositeOperation = 'destination-over'; g.fillStyle = back; g.fillRect(0, 0, k.width, k.height);
      const made = new Promise((/** @type {(b: Blob|null) => void} */ done) => k.toBlob(done, 'image/png'));
      if (seen.some((v, j) => v !== seen[j % 4])) return made;
      flat = made; // all one color: mostly a 3D picture that is gone already, and only when it stays so the picture itself
    }
    return flat;
  }
  /** @param {ArrayBuffer} bytes @returns {Promise<string>} */
  const base64 = bytes => new Promise((done, fail) => { const r = new FileReader(); r.onload = () => done(String(r.result).split(',')[1] ?? ''); r.onerror = () => fail(r.error); r.readAsDataURL(new Blob([bytes])); });
  async function file() {
    const data = /** @type {Port} */ (port).save();
    return new Blob([JSON.stringify({format: 'posepointer-work', version: 1, app, read: work.read, savedAt: new Date().toISOString(), data: typeof data === 'string' ? data : {base64: await base64(data)}})], {type: 'application/json'});
  }
  /** @param {string} text @returns {Data} */
  function read(text) {
    let all; try { all = JSON.parse(text); } catch { throw new Error(words.notOurs); }
    if (all?.format === 'posepointer-work' && all.version > 1) throw new Error(words.version);
    if (all?.format !== 'posepointer-work' || all.version !== 1 || typeof all.data !== 'string' && typeof all.data?.base64 !== 'string') throw new Error(words.notOurs);
    if (all.app !== app) throw new Error(words.other);
    if (all.read !== work.read) throw new Error(words.version);
    if (typeof all.data === 'string') return all.data;
    try { return Uint8Array.from(atob(all.data.base64), c => c.charCodeAt(0)).buffer; } catch { throw new Error(words.notOurs); }
  }
  /** The app's own way to make a file, under a name that says what it is. @param {{end: string, call: string}} kind */
  function appFile({end, call}) {
    const way = call.split('.'), name = named(end), link = HTMLAnchorElement.prototype, was = /** @type {PropertyDescriptor} */ (Object.getOwnPropertyDescriptor(link, 'download'));
    const last = /** @type {string} */ (way.pop()), at = way.reduce((o, k) => o[k], /** @type {any} */ (window));
    Object.defineProperty(link, 'download', {...was, set() { was.set?.call(this, name); }});
    try { at[last](); tell(words.saved + name); } finally { Object.defineProperty(link, 'download', was); }
  }

  // ---- on the screen ----
  // Both hang on the page's root: an app may hide what it does not know in its body.
  /** @type {HTMLElement|null} */ let line = null;
  /** @type {HTMLDialogElement|null} */ let box = null;
  /** @type {ReturnType<typeof setTimeout>|undefined} */ let hush;
  function style() {
    if (document.getElementById('kit-style')) return;
    const css = document.createElement('style'); css.id = 'kit-style';
    // First everything the app's own style says about buttons and text is taken back, or it would also shape these.
    css.textContent = `#kit,#kit-say,#kit :is(h2,h3,p,button,input){all:revert}#kit button::before,#kit button::after{content:none}
#kit-say,#kit{--kit-back:#ffffffd9;--kit-ink:#1b1b1f;--kit-soft:#0000000f;color:var(--kit-ink);background:var(--kit-back);backdrop-filter:blur(24px) saturate(1.6);-webkit-backdrop-filter:blur(24px) saturate(1.6);border:1px solid #ffffff66;box-shadow:0 8px 40px #0004;font:500 1.0625rem/1.4 system-ui,sans-serif;text-align:left;user-select:none;-webkit-user-select:none}
@media(prefers-color-scheme:dark){#kit-say,#kit{--kit-back:#26262bd9;--kit-ink:#fff;--kit-soft:#ffffff1f;border-color:#ffffff2e}}
@media(prefers-reduced-transparency:reduce){#kit-say,#kit{backdrop-filter:none;-webkit-backdrop-filter:none;--kit-back:#fff}}
#kit-say{position:fixed;z-index:2147483000;top:max(12px,env(safe-area-inset-top));left:0;right:0;margin:auto;width:fit-content;max-width:min(34rem,calc(100% - 2rem));box-sizing:border-box;padding:.75rem 1.125rem;border-radius:1.25rem;pointer-events:none}#kit-say[hidden]{display:none}
#kit{box-sizing:border-box;width:min(26rem,calc(100% - 2rem));max-height:calc(100% - 2rem);overflow:auto;margin:auto;padding:1.25rem;border-radius:1.75rem}#kit::backdrop{background:#0003}
#kit h2{margin:0 0 .25rem;font:700 1.25rem/1.3 system-ui,sans-serif}#kit h3{margin:1rem 0 .5rem;font:600 1rem/1.3 system-ui,sans-serif}#kit p{margin:0 0 1rem}
#kit button{display:block;box-sizing:border-box;width:100%;min-height:3.25rem;margin:.5rem 0 0;padding:.5rem 1rem;border:0;border-radius:1rem;background:var(--kit-soft);color:inherit;font:600 1.0625rem/1.3 system-ui,sans-serif;text-align:center;cursor:pointer}#kit button:focus-visible{outline:3px solid #2f7bff;outline-offset:2px}`;
    document.documentElement.append(css);
  }
  /** A line that stays while something is wrong, and otherwise goes by itself. @param {string} text */
  function say(text) {
    clearTimeout(hush); style();
    if (!line) { line = document.createElement('p'); line.id = 'kit-say'; line.setAttribute('role', 'alert'); document.documentElement.append(line); }
    line.textContent = text; line.hidden = !text; if (text && !lost()) hush = setTimeout(say, 9000, '');
  }
  /** @param {string} text */
  const tell = text => { const p = box?.querySelector('p'); if (box?.open && p) p.textContent = text; else say(text); };
  async function sheet() {
    style(); await keep(true);
    box?.remove(); const d = box = document.createElement('dialog'); d.id = 'kit'; d.setAttribute('aria-labelledby', 'kit-title');
    const put = (/** @type {string} */ kind, /** @type {string} */ text) => { const e = document.createElement(kind); e.textContent = text; d.append(e); return e; };
    const button = (/** @type {string} */ text, /** @type {() => unknown} */ run, /** @type {string} */ sorry) => { const b = /** @type {HTMLButtonElement} */ (put('button', text)); b.type = 'button'; b.onclick = async () => { try { await run(); } catch (error) { console.warn(error); tell(sorry); } }; return b; };
    put('h2', words.title).id = 'kit-title'; put('p', lost() ? line?.textContent || words.full : work.read === 'none' ? words.only : index.length ? words.kept : words.nothing).setAttribute('role', 'status');
    if (pictures().length || work.read === 'none') button(words.picture, async () => { const p = await picture(); if (p) give(p, named('png')); else tell(words.noPicture); }, words.noPicture);
    if (port && !(closed && isText)) {
      button(words.work, async () => give(await file(), named('json')), words.noFile);
      for (const kind of work.files ?? []) button(kind.label, () => appFile(kind), words.noFile);
      const pick = document.createElement('input'); pick.type = 'file'; pick.accept = '.json,application/json'; pick.hidden = true; d.append(pick);
      pick.onchange = async () => {
        const f = pick.files?.[0]; pick.value = ''; if (!f) return;
        let data; try { data = read(await f.text()); } catch (error) { return tell(/** @type {Error} */ (error).message); }
        try { await change(data); tell(words.opened); } catch (error) { console.warn(error); tell(words.wrong); }
      };
      button(words.open, () => pick.click(), words.wrong).dataset.tapOnly = ''; // a browser opens a file only for a real tap
      const rows = (await list().catch(() => [])).sort((a, b) => +!!(b.pin || b.why) - +!!(a.pin || a.why) || b.n - a.n), here = rows.find(r => r.id === current); // each work once, and under the words that say what it is
      const earlier = rows.filter((r, i) => r !== here && !(here && same(r.data, here.data)) && !rows.slice(0, i).some(q => same(q.data, r.data))).sort((a, b) => b.n - a.n);
      if (earlier.length) put('h3', words.earlier);
      for (const r of earlier) button((r.why || r.pin ? words.before[r.why ?? 'file'] : '') + new Date(r.savedAt).toLocaleString(undefined, {dateStyle: 'medium', timeStyle: 'short'}), async () => { note(OPENING, null); await change(r.data); d.close(); }, words.wrong).dataset.earlier = r.id;
    }
    button(words.close, () => d.close(), '');
    for (const type of ['pointerdown', 'pointermove', 'pointerup', 'mousedown', 'mousemove', 'mouseup', 'touchstart', 'touchmove', 'touchend', 'wheel']) d.addEventListener(type, e => e.stopPropagation()); // not a stroke in the app
    d.addEventListener('close', () => { d.remove(); if (box === d) box = null; });
    document.documentElement.append(d); d.showModal();
  }

  // ---- into the shell's Menu ----
  // The page goes on writing window.posePointerPage as it always did. The shell reads the same, with one more button, and hears of a loss only when there is one.
  const mine = {label: words.button, run: () => void sheet()};
  /** @param {any} a one of the app's own buttons */
  const safe = a => work.clears?.includes(a.label) ? {...a, run: () => { setAside('cleared').catch(error => console.warn('It was not set aside:', error)); return a.run(); }} : a;
  /** @param {any} its */
  const wrap = its => new Proxy(its, {
    get(page, key) {
      if (key === 'actions') { if (page.work) begin(page.work); return [...Array.isArray(page.actions) ? page.actions.map(safe) : [], mine]; }
      if (key === 'leave') return () => { if (work.read === 'none' || work.read === 'page' && !begun) return page.leave?.() ?? ''; void keep(true); return lost() ? words.unkept : ''; };
      return Reflect.get(page, key, page);
    },
    has: (page, key) => key === 'actions' || key === 'leave' || key in page,
    set(page, key, value) { page[key] = value; if (key === 'work') begin(value); return true; }
  });
  let shown = wrap({});
  Object.defineProperty(window, 'posePointerPage', {configurable: true, get: () => shown, set(its) { shown = wrap(its ?? {}); if (its?.work) begin(its.work); }});
})();
