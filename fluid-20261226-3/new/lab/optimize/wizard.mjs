/* global localStorage, performance, setInterval, setTimeout */
// Optimize, with its tutorial. It starts on a safe preset, teaches four hand movements while it measures this device, then tries
// one other preset and keeps it only if it is clearly better. A person can also pick a preset by hand, and Undo puts back what
// was there. Every preset and number is in the settings file, bindings.json "optimize"; this file holds none of them.
// Pasted into the page's app-opening part by sync.py. Change it here. It reaches nothing of the page by name: everything it
// reads or changes is handed to it in `port`.
//   camera()  the running session's camera choices ({status(), choose(key), hand()}), or null while the camera is off
//   paint()   the app's picture levels ({levels heaviest first, chosen, set(level or null)}), or null when it has none
//   app()     which app is on the screen (a paint level belongs to its app)
//   mayOffer()  false where nobody can answer: a public screen (left out: true)
//   range()   the page's record of how far joints go ({of(side), bend(reading, finger, joint)}, degrees), or null

// A preset is offered only when every axis it names is one the page can set today. The others wait in the file, untested.
const SETTABLE = ['id', 'label', 'trackerPicture', 'paint', 'tested'];
export const offered = settings => settings.presets.filter(p => Object.keys(p).every(key => SETTABLE.includes(key)));
// The one other preset worth trying after the safe one read `rate` hand readings a second. Never an untested one.
export const toTry = (settings, rate) => settings.try.find(row => (row.from === undefined || rate >= row.from) && (row.below === undefined || rate < row.below) &&
  offered(settings).some(p => p.id === row.preset && p.tested))?.preset ?? null;
const PICTURE = { light: '360p', balanced: '480p', detail: '720p' };
const KEY = 'posepointer:optimize:v1', OFFERED = 'posepointer:optimize-offered:v1', LIMITS = 'posepointer:finger-limits:v1';
const TICK_MS = 100;

// What a hand (21 points) is doing, from how far each finger reaches past its middle joint.
export function shapeOf(hand) {
  const far = i => Math.hypot(hand[i].x - hand[0].x, hand[i].y - hand[0].y);
  const up = [8, 12, 16, 20].map(tip => far(tip) > 1.15 * far(tip - 2));
  if (up.every(Boolean)) return 'open';
  if (!up.some(Boolean)) return 'fist';
  return up[0] && !up[1] && !up[2] && !up[3] ? 'point' : 'other';
}
// More steps go here (more gestures, a person's range of motion); the wizard only needs an id, a line and when it is done.
export const STEPS = [
  { id: 'move', text: 'Show one hand and move it around.', done: (m, t) => m.spread > t.travel },
  { id: 'point', text: 'Point with one finger.', done: (m, t) => m.pointing >= t.heldLooks },
  { id: 'hold', text: 'Move your hand to the button below and hold it still.', done: m => m.held },
  { id: 'open', text: 'Open your hands wide, fingers straight.', done: (m, t) => m.opened >= t.heldLooks },
  { id: 'fist', text: 'Now make a tight fist with each.', done: (m, t) => m.closed >= t.heldLooks },
];
const FINGERS = ['thumb', 'index', 'middle', 'ring', 'little'];
const jointsOf = finger => finger === 'thumb' ? ['mcp', 'ip'] : ['mcp', 'pip', 'dip'];

// How far each joint of each hand went in these readings, as [most open, most bent] in degrees. A hand counts as measured only
// when every finger was seen both open and closed; otherwise it gets the average limits and says so. Nothing presses by these.
export function fingerLimits(range, since, settings) {
  const hands = {};
  for (const side of ['Left', 'Right']) {
    const seen = range.of(side).filter(kept => kept.t >= since).map(kept => kept.hand), joints = {};
    let complete = seen.length > 0;
    for (const finger of FINGERS) {
      const totals = [], values = Object.fromEntries(jointsOf(finger).map(joint => [joint, []]));
      for (const hand of seen) {
        const bends = jointsOf(finger).map(joint => range.bend(hand, finger, joint));
        if (!bends.every(Number.isFinite)) continue;
        totals.push(bends.reduce((a, b) => a + b, 0));
        jointsOf(finger).forEach((joint, i) => values[joint].push(bends[i]));
      }
      // The thumb's travel is small and hard to see from one side, so it does not decide whether the sweep was complete.
      if (finger !== 'thumb' && !(totals.filter(t => t <= settings.openUnder).length >= settings.fewest && totals.filter(t => t >= settings.closedOver).length >= settings.fewest)) complete = false;
      joints[finger] = Object.fromEntries(Object.entries(values).map(([joint, list]) => {
        const sorted = list.sort((a, b) => a - b), at = p => Math.round(sorted[Math.round(p * (sorted.length - 1))]);
        return [joint, sorted.length ? [at(.05), at(.95)] : null];
      }));
    }
    if (!complete) for (const finger of FINGERS) joints[finger] = Object.fromEntries(jointsOf(finger).map(joint => [joint, settings.average[finger === 'thumb' ? 'thumb' : 'finger'][joint]]));
    hands[side] = { measured: complete, joints };
  }
  return hands;
}

const keptInBrowser = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)) } catch { return null } },
  set(row) { try { if (row) localStorage.setItem(KEY, JSON.stringify(row)); else localStorage.removeItem(KEY) } catch { /* private window: Undo lasts until reload */ } },
  offered() { try { return localStorage.getItem(OFFERED) === 'yes' } catch { return true } },
  offer() { try { localStorage.setItem(OFFERED, 'yes') } catch { /* private window: offered again next time */ } },
  // Kept on this device only.
  limits(row) { try { localStorage.setItem(LIMITS, JSON.stringify(row)) } catch { /* private window: not kept */ } },
};

export function createOptimize(port, { settings = port.settings, now = () => performance.now(), wait = ms => new Promise(done => setTimeout(done, ms)), store = keptInBrowser, hidden = () => false, notify = () => {} } = {}) {
  let turn = 0, view = { state: 'idle' }, held = false, skipped = false;
  const show = next => { view = next; notify(view) };
  const preset = id => offered(settings).find(p => p.id === id);
  const level = (paint, p) => paint.levels[Math.min(p.paint, paint.levels.length - 1)];
  const busy = () => view.state === 'tutorial' || view.state === 'measuring';
  const { tutorial, measure: limits } = settings;
  // What is on now. paint is written only for an app that has levels: null there means the app decides.
  const here = () => { const paint = port.paint(); return { app: port.app(), mode: port.camera().status().mode, ...paint && { paint: paint.chosen ?? null } } };
  // paints: whether the paint is set too. Without it the app goes on deciding by itself how heavy its paint may be.
  function apply(id, paints = true) {
    const camera = port.camera(), paint = port.paint(), p = preset(id);
    if (!camera) throw new Error('camera');
    if (paint && paints) paint.set(level(paint, p));
    camera.choose(p.trackerPicture);
    if (camera.status().mode !== p.trackerPicture) throw new Error('camera');
  }
  // false while it cannot be done yet (camera off); it is then tried again.
  function restore(to) {
    const camera = port.camera(), paint = port.paint();
    if (!camera) return false;
    if ('paint' in to) {
      if (to.app !== port.app() || !paint) return false;
      paint.set(to.paint);
    }
    if (camera.status().mode !== to.mode) camera.choose(to.mode);
    return camera.status().mode === to.mode;
  }
  // One tick of waiting, with a look at what has changed meanwhile.
  async function tick(mine, seen) {
    await wait(TICK_MS);
    if (mine !== turn) throw new Error('stopped');
    const camera = port.camera();
    if (!camera || hidden()) throw new Error('camera');
    // Hand readings a second. Only windows with a hand in view count: without one the tracker has less to do.
    if (seen && now() - seen.at >= limits.windowMs) {
      seen.at = now();
      const status = camera.status();
      if (status.checkRate > 0 && status.handRate >= .7 * status.checkRate) seen.rates.push(status.checkRate);
    }
    return camera;
  }
  const middle = rates => { const last = rates.slice(-6).sort((a, b) => a - b); return (last[(last.length - 1) >> 1] + last[last.length >> 1]) / 2 };
  const reading = () => ({ at: now(), rates: [] });
  async function settle(mine) { for (const end = now() + tutorial.settleMs; now() < end;) await tick(mine) }
  async function measure(mine, label, seen = reading()) {
    for (const end = now() + 1000 * limits.maxSeconds; seen.rates.length < limits.windows && now() < end;) {
      await tick(mine, seen);
      show({ state: 'measuring', label, done: seen.rates.length / limits.windows });
    }
    if (seen.rates.length < limits.windows) throw new Error('hand');
    return middle(seen.rates);
  }
  // The four movements. A step that is not seen is passed over after a while, so nobody is held up.
  async function teach(mine, seen) {
    const learned = [];
    for (const [index, step] of STEPS.entries()) {
      const m = { spread: 0, pointing: 0, opened: 0, closed: 0, held: false }, xs = [], ys = [];
      held = skipped = false;
      const at = found => show({ state: 'tutorial', step: step.id, number: index + 1, of: STEPS.length, label: step.text, found, done: index / STEPS.length });
      at(false);
      let done = false;
      for (const end = now() + 1000 * tutorial.stepSeconds; !done && !skipped && now() < end;) {
        const camera = await tick(mine, seen), hand = camera.hand();
        if (hand) {
          xs.push(hand[9].x); ys.push(hand[9].y);
          m.spread = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
          const shape = shapeOf(hand);
          m.pointing = shape === 'point' ? m.pointing + 1 : 0;
          m.opened = shape === 'open' ? m.opened + 1 : 0;
          m.closed = shape === 'fist' ? m.closed + 1 : 0;
        }
        m.held = held;
        done = step.done(m, tutorial);
      }
      if (done) { learned.push(step.id); at(true); for (const end = now() + 600; now() < end;) await tick(mine, seen) }
    }
    return learned;
  }
  const WHY = {
    hand: 'No hand was seen, so nothing was changed. Show one open hand, or pick a preset yourself.',
    camera: 'The camera was not ready, so nothing was changed. Try again.',
  };
  // Puts back what a run changed; the record of an earlier Apply stays.
  function back() {
    const row = store.get();
    if (row && !row.applied && restore(row.back)) store.set(row.old ?? null);
  }
  async function start(pick) {
    if (!port.camera() || busy() || pick && !preset(pick)) return false;
    const mine = ++turn, found = store.get();
    if (!store.offered()) store.offer();
    // A preview that is still on is taken off first, so its Undo keeps pointing at what the person had.
    if (found && !found.applied && restore(found.back)) store.set(found.old ?? null);
    const row = store.get(), current = here();
    store.set({ back: row && !row.applied ? row.back : current, old: row?.applied ? row : row?.old, applied: false });
    try {
      const result = { state: 'ready', byHand: !!pick, preset: pick, before: null, tried: null, after: null, learned: null };
      if (!pick) {
        apply(settings.safe);
        show({ state: 'tutorial', label: 'Hold up one hand.', done: 0 });
        await settle(mine);
        const seen = reading(), since = now();
        result.learned = await teach(mine, seen);
        const range = port.range?.();
        if (range) {
          const hands = fingerLimits(range, since, settings.range);
          store.limits({ at: new Date().toISOString(), hands });
          result.measuredHands = Object.values(hands).filter(hand => hand.measured).length;
        }
        result.before = await measure(mine, 'Keep your hand in view while this device is measured.', seen);
        result.preset = settings.safe;
        result.tried = toTry(settings, result.before);
      }
      const next = pick ?? result.tried;
      if (next) {
        const label = 'Trying ' + preset(next).label + '. Keep your hand in view.';
        apply(next);
        show({ state: 'measuring', label, done: 0 });
        await settle(mine);
        result.after = await measure(mine, label);
        if (!pick) {
          // Less to draw or to look at has to read clearly more; more to draw only has to hold what the safe preset did.
          const lighter = preset(next).paint >= preset(settings.safe).paint;
          if (result.after >= result.before * (lighter ? 1 + limits.clearlyBetter : 1 - limits.mayLose)) result.preset = next;
          else apply(settings.safe);
        }
      }
      const paint = port.paint(), chosen = preset(result.preset);
      show({ ...result, rate: result.preset === next ? result.after : result.before, paint: paint ? level(paint, chosen) : null });
      return true;
    } catch (error) {
      if (mine !== turn) return false;
      back();
      show(error.message === 'stopped' ? { state: 'idle' } : { state: 'failed', text: WHY[error.message] ?? WHY.camera });
      return false;
    }
  }
  // The offer on the first start. Left alone, it takes the safe preset by itself, except for the paint, which nobody picked. Menu offers no Undo
  // for it: whoever answered nothing would not know what it takes back.
  function safely() {
    if (view.state !== 'offer') return;
    turn++;
    try {
      const current = here();
      apply(settings.safe, false);
      store.set({ back: current, applied: true, byItself: true });
    } catch { /* the camera went off: nothing changes */ }
    show({ state: 'idle' });
  }
  async function offer() {
    if (view.state !== 'idle' || store.offered() || !port.camera()) return;
    store.offer();
    const mine = ++turn;
    for (let left = settings.countdownSeconds; left > 0; left--) {
      show({ state: 'offer', seconds: left });
      await wait(1000);
      if (mine !== turn) return;
    }
    safely();
  }
  return {
    settings,
    preset,
    offer,
    safely,
    picture: id => PICTURE[preset(id).trackerPicture],
    get view() { return view },
    get running() { return busy() },
    start,
    skip() { skipped = true },
    held() { held = true },
    stop() { if (!busy()) return; turn++; back(); show({ state: 'idle' }) },
    apply() {
      const row = store.get();
      if (view.state !== 'ready' || !row) return false;
      // Undo goes back to what was there before the last Apply.
      store.set({ back: row.back, applied: true });
      show({ ...view, state: 'applied' });
      return true;
    },
    canUndo() { const row = store.get(); return !!row?.applied && !row.byItself && !!port.camera() && (!('paint' in row.back) || row.back.app === port.app()) },
    undo() {
      const row = store.get();
      if (!row || busy() || !restore(row.back)) return false;
      store.set(null);
      show({ state: 'undone' });
      return true;
    },
    close() {
      if (busy()) return;
      back();
      show({ state: 'idle' });
    },
    // A run that never finished (the page was closed): its change is taken off once the camera is on again.
    heal() { if (view.state === 'idle' || view.state === 'failed') back() },
  };
}

const CSS = `#wizard-shade{position:fixed;inset:0;z-index:2147482999;background:#0006;pointer-events:auto}
#wizard{position:fixed;left:8px;right:8px;--foot:calc(100px + env(safe-area-inset-bottom));bottom:var(--foot);margin:0 auto;max-width:430px;max-height:calc(100% - var(--foot) - 16px);overflow:auto;z-index:2147483000;box-sizing:border-box;padding:14px 16px;border-radius:24px;background:#10141e;color:#f4f7ff;box-shadow:0 12px 40px #0008;border:1px solid #ffffff1f;font:14px/1.35 system-ui,sans-serif;pointer-events:auto}
#wizard[hidden],#wizard-shade[hidden]{display:none}#wizard h2{margin:0 0 4px;font-size:18px}#wizard p{margin:0 0 8px;font-size:15px}
#wizard .wizard-bar{height:8px;margin:0 0 10px;border-radius:4px;background:#ffffff26;overflow:hidden}#wizard .wizard-bar i{display:block;height:100%;background:#6ee7ff;transition:width .3s}
#wizard .wizard-rate{font:700 24px/1.2 system-ui,sans-serif;font-variant-numeric:tabular-nums;margin:0 0 4px}#wizard .wizard-small{font-size:13px;color:#b8c2d8}
#wizard .wizard-buttons{display:flex;gap:10px;margin-top:8px}#wizard .wizard-picks{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#wizard button{flex:1;min-height:56px;border-radius:28px;border:1px solid #ffffff45;background:#ffffff17;color:#fff;font:700 16px system-ui,sans-serif;cursor:pointer}
#wizard #wizard-hold{width:100%;min-height:96px;margin:0 0 4px;font-size:20px}
#wizard button.main,#wizard button[aria-pressed="true"]{background:#6ee7ff;color:#06131f;border-color:transparent}#wizard [hidden]{display:none}`;

// The card. root: where it is put; dock: the bar, which it stands above; panel: the Menu, which it steps aside for; rest(): a hand resting now
// presses nothing.
export function mountOptimize({ root, dock, panel, rest, ...port }, options = {}) {
  const doc = root.ownerDocument;
  let card = null, shown = '', more = false, latest = null;
  const wizard = createOptimize(port, { ...options, hidden: () => doc.hidden, notify: view => draw(view) });
  const make = (tag, props = {}, ...children) => { const el = Object.assign(doc.createElement(tag), props); el.append(...children); return el };
  const set = (el, text) => { if (el.textContent !== text) el.textContent = text; el.hidden = !text };
  function press(id, label, act, main) {
    const button = make('button', { id: 'wizard-' + id, type: 'button', textContent: label, className: main ? 'main' : '' });
    button.setAttribute('data-dwell', '');
    button.addEventListener('click', act);
    return button;
  }
  function build() {
    const text = make('p', { id: 'wizard-text' }), rate = make('p', { id: 'wizard-rate', className: 'wizard-rate' });
    const detail = make('p', { id: 'wizard-detail', className: 'wizard-small' }), note = make('p', { id: 'wizard-note', className: 'wizard-small' }), fill = make('i');
    const bar = make('div', { className: 'wizard-bar' }, fill);
    bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-label', 'Optimize'); text.setAttribute('role', 'status');
    const hold = press('hold', 'Hold here', () => wizard.held(), true);
    const buttons = {
      more: press('more', '', () => { more = !more; draw(latest); rest() }),
      start: press('start', 'Start', () => void wizard.start(), true),
      later: press('later', 'Skip', () => wizard.safely()),
      skip: press('skip', 'Skip', () => wizard.skip()),
      stop: press('stop', 'Stop', () => wizard.stop()),
      apply: press('apply', 'Apply', () => wizard.apply(), true),
      cancel: press('cancel', 'Cancel', () => wizard.close()),
      undo: press('undo', 'Undo', () => wizard.undo()),
      again: press('again', 'Measure again', () => void wizard.start()),
      close: press('close', 'Close', () => wizard.close(), true),
    };
    const picks = Object.fromEntries(offered(wizard.settings).map(p => [p.id, press('pick-' + p.id, p.label, () => void wizard.start(p.id))]));
    const pickRow = make('div', { id: 'wizard-picks', className: 'wizard-picks' }, ...Object.values(picks));
    const { more: moreButton, ...others } = buttons;
    const box = make('section', { id: 'wizard' }, make('h2', { textContent: 'Optimize' }), text, bar, hold, rate, detail, note,
      make('div', { className: 'wizard-buttons' }, ...Object.values(others)), make('div', { className: 'wizard-buttons' }, moreButton), pickRow);
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Optimize');
    // While it runs, a hand is held up, often resting over something: the shade keeps everything but the card out of reach.
    const shade = make('div', { id: 'wizard-shade' });
    root.append(make('style', { textContent: CSS }), shade, box);
    // Menu opens over the same part of the screen, so the card steps out of its way and comes back when Menu closes.
    new doc.defaultView.MutationObserver(() => { box.style.visibility = panel.hidden ? '' : 'hidden' })
      .observe(panel, { attributes: true, attributeFilter: ['hidden'] });
    return { box, shade, text, rate, detail, note, bar, fill, hold, buttons, picks, pickRow };
  }
  function draw(view) {
    latest = view;
    if (view.state === 'idle') { if (card) card.box.hidden = card.shade.hidden = true; shown = ''; more = false; return }
    card ??= build();
    const { box, shade, text, rate, detail, note, bar, fill, hold, buttons, picks, pickRow } = card;
    const running = view.state === 'tutorial' || view.state === 'measuring', done = view.state === 'ready' || view.state === 'applied';
    const chosen = done ? wizard.preset(view.preset) : null, name = id => wizard.preset(id).label;
    // An app with buttons of its own along the lower edge has the bar higher up. A bar that was moved to the upper half is out of the way.
    const { top, height } = dock.getBoundingClientRect(), high = doc.defaultView.innerHeight;
    if (height && top > high / 2) box.style.setProperty('--foot', Math.round(high - top + 6) + 'px'); else box.style.removeProperty('--foot');
    box.hidden = false; box.dataset.state = view.state; box.dataset.step = view.step ?? ''; shade.hidden = !running;
    set(text, running ? (view.number ? view.number + ' of ' + view.of + '. ' + (view.found ? 'Got it.' : view.label) : view.label)
      : view.state === 'offer' ? 'Set up for this device? About 30 seconds: a few hand movements while it measures.'
      : view.state === 'failed' ? view.text : view.state === 'undone' ? 'Undone. Your earlier settings are back.'
      : view.state === 'applied' ? chosen.label + ' preset is applied.'
      : view.byHand ? chosen.label + ' preset, picked by you. It is on now.'
      : view.tried && view.preset !== view.tried ? 'Nothing was clearly better, so ' + chosen.label + ' is kept.'
      : chosen.label + ' preset is on now.');
    bar.hidden = !running; const percent = Math.round(100 * (view.done ?? 0)); fill.style.width = percent + '%'; bar.setAttribute('aria-valuenow', percent);
    hold.hidden = view.step !== 'hold' || view.found;
    set(rate, done ? Math.round(view.rate) + ' hand readings a second' : '');
    set(detail, !done ? '' : [
      'Measured just now on this device.',
      ...view.tried ? ['Before: ' + Math.round(view.before) + ' on ' + name(wizard.settings.safe) + '. After: ' + Math.round(view.after) + ' on ' + name(view.tried) + '.'] : [],
      ...view.learned && view.learned.length < STEPS.length ? [view.learned.length + ' of ' + STEPS.length + ' movements were seen.'] : [],
      ...view.measuredHands === undefined ? [] : [view.measuredHands ? 'Finger limits saved for ' + view.measuredHands + (view.measuredHands > 1 ? ' hands.' : ' hand.')
        : 'The finger sweep was not complete, so average finger limits are used.'],
    ].join(' '));
    // The rest waits behind one button, so the answer fits a small screen.
    set(note, !done ? '' : [chosen.tested ? 'This preset was tested on ' + chosen.tested.machine + ', not on a phone.' : 'This preset is untested.',
      ...more ? ['Tracker picture ' + wizard.picture(view.preset) + (view.paint ? ', paint ' + view.paint + '.' : '. This app has no paint setting.'),
        'Graphics chip, number of hands, camera and cursor are not changed yet.'] : []].join(' '));
    pickRow.hidden = view.state !== 'failed' && !(done && more);
    set(buttons.more, more ? 'Fewer choices' : 'Other presets');
    for (const [id, button] of Object.entries(picks)) button.setAttribute('aria-pressed', String(id === chosen?.id));
    set(buttons.later, view.state === 'offer' ? 'Skip (' + view.seconds + ')' : 'Skip');
    const want = { start: view.state === 'offer', later: view.state === 'offer', skip: view.state === 'tutorial' && !!view.number, stop: running,
      apply: view.state === 'ready', cancel: view.state === 'ready', undo: view.state === 'applied', again: view.state === 'failed',
      close: ['applied', 'failed', 'undone'].includes(view.state), more: done };
    for (const [key, button] of Object.entries(buttons)) button.hidden = !want[key];
    // Buttons that turn up under a hand resting where another was must not be pressed by it.
    const look = view.state + (view.step ?? '');
    if (look !== shown) { shown = look; rest() }
  }
  setInterval(() => {
    wizard.heal();
    // Once the tracker reads, so the offer is not up while the camera is still starting.
    if (wizard.settings.offerOnStart && port.mayOffer?.() !== false && port.camera()?.status().checkRate > 0) void wizard.offer();
  }, 1000);
  return {
    open: () => void wizard.start(),
    undo: () => void wizard.undo(),
    canUndo: () => wizard.canUndo(),
    get running() { return wizard.running },
    ready: () => !!port.camera(),
  };
}
