/* global DOMMatrix, document, getComputedStyle, performance */
/**
 * A developer's look at the way from the camera to the screen, for a real phone: add ?trace=camera to the page's address.
 * It follows the picture and one fingertip through every stage, says for each what should arrive and what did, and names the
 * first stage where the two part. It shows sizes and places only. No picture is kept, nothing is stored and nothing is sent.
 * site/trace.check.py runs it with known calibration pictures and plants faults that it has to name.
 */
const SHAPE = .03, PLACE = .02;
const near = (a, b, room) => Math.abs(a / b - 1) <= room;
const share = (v) => (100 * v).toFixed(0) + '%';
const long = (w, h) => Math.max(w, h) / Math.min(w, h);

export function cameraTrace({ video, picture, area, tipOf = 8 }) {
  const panel = document.createElement('pre'), real = ring('#ff2bd6'), place = ring('#00e5ff');
  panel.id = 'camera-trace';
  panel.style.cssText = 'position:fixed;left:6px;bottom:6px;z-index:2147483647;margin:0;padding:8px 10px;max-width:calc(100vw - 32px);'
    + 'font:600 11px/1.45 ui-monospace,monospace;white-space:pre-wrap;color:#fff;background:#000c;border-radius:8px;pointer-events:none';
  document.body.append(panel, real, place);
  let shown = -Infinity, touch = null, before = null;
  const heard = new WeakSet();

  /** Remembers the place of the newest touch that the app itself got, in pixels of the screen. */
  function listen() {
    for (const frame of document.querySelectorAll('iframe')) {
      const inside = frame.contentDocument?.defaultView;
      if (!inside || heard.has(inside)) continue;
      heard.add(inside);
      for (const kind of ['pointerdown', 'pointermove']) inside.addEventListener(kind, (event) => {
        const at = frame.getBoundingClientRect();
        touch = { x: at.x + event.clientX * at.width / inside.innerWidth, y: at.y + event.clientY * at.height / inside.innerHeight, held: event.pointerType === 'touch', t: performance.now() };
      }, true);
      for (const kind of ['pointerup', 'pointercancel']) inside.addEventListener(kind, () => { touch = null; }, true);
    }
  }

  function ring(color) {
    const dot = document.createElement('i');
    dot.style.cssText = `position:fixed;z-index:2147483646;width:22px;height:22px;margin:-11px 0 0 -11px;border:3px solid ${color};border-radius:50%;pointer-events:none;display:none`;
    return dot;
  }
  function put(dot, at) {
    dot.style.display = at ? 'block' : 'none';
    if (at) { dot.style.left = at.x + 'px'; dot.style.top = at.y + 'px'; }
  }

  /** Every stage as { name, want, got, ok }. ok is null where only a person can tell. */
  function look({ input, hand, cursor, leads, rect, screen, direct }) {
    const lens = video.srcObject?.getVideoTracks?.()[0], most = lens?.getCapabilities?.() ?? {}, asked = lens?.getConstraints?.() ?? {};
    const vw = video.videoWidth, vh = video.videoHeight, mw = most.width?.max, mh = most.height?.max;
    const number = (v) => v?.exact ?? v?.ideal ?? v ?? '?', rows = [];
    const add = (name, want, got, ok) => rows.push({ name, want, got, ok });
    add('1 camera', 'its largest picture', mw ? `${mw}x${mh}` : 'not told', mw ? true : null);
    add('2 asked for', 'the camera\'s shape', `${number(asked.width)}x${number(asked.height)}`,
      mw && Number(number(asked.width)) ? near(number(asked.width) / number(asked.height), mw / mh, SHAPE) || long(mw, mh) > 1.42 && long(mw, mh) < 1.68 : null);
    add('3 browser gave', mw ? `shape ${long(mw, mh).toFixed(2)}` : 'the camera\'s shape', `${vw}x${vh}, shape ${long(vw, vh).toFixed(2)}`, mw ? near(long(vw, vh), long(mw, mh), SHAPE) : null);
    add('4 tracker got', `shape ${(vw / vh).toFixed(2)}`, `${input.width}x${input.height}`, near(input.width / input.height, vw / vh, SHAPE));
    const tip = hand?.[tipOf], x = tip && (direct ? 1 - tip.x : tip.x), y = tip?.y; // the hand comes as in a mirror, unless the view is a plain one
    add('5 fingertip', 'inside the picture', tip ? `${share(x)} across, ${share(y)} down` : 'no hand', tip ? x >= 0 && x <= 1 && y >= 0 && y <= 1 : null);
    // rect is where the camera's whole picture would lie, in pixels of the screen. The screen is the active area.
    const left = -rect.left / rect.width, top = -rect.top / rect.height, wide = screen.width / rect.width, high = screen.height / rect.height;
    add('6 active area', 'inside the picture', `${share(left)} to ${share(left + wide)} across, ${share(top)} to ${share(top + high)} down`,
      left >= -.001 && top >= -.001 && left + wide <= 1.001 && top + high <= 1.001);
    const clamp = (v) => Math.min(1, Math.max(0, v));
    const want = tip && { x: clamp((x - left) / wide) * screen.width, y: clamp((y - top) / high) * screen.height };
    const got = cursor && { x: cursor.x * screen.width, y: cursor.y * screen.height };
    const off = want && got && Math.hypot(want.x - got.x, want.y - got.y);
    add('7 screen point', want ? `${want.x.toFixed(0)},${want.y.toFixed(0)}` : 'the fingertip\'s place', got ? `${got.x.toFixed(0)},${got.y.toFixed(0)}` + (want ? `, ${off.toFixed(0)} px off` : '') : 'no cursor',
      off === undefined || off === null ? null : off <= PLACE * Math.max(screen.width, screen.height));
    // An app may follow another place of the hand than the fingertip: leads. Only while it rests, because a moving hand's touch and cursor belong to different moments.
    const spot = leads && { x: leads.x * screen.width, y: leads.y * screen.height };
    const resting = spot && before && Math.hypot(spot.x - before.x, spot.y - before.y) < .004 * screen.width, fresh = touch && (touch.held || performance.now() - touch.t < 400); // a held touch that rests sends nothing new
    const beside = resting && fresh ? Math.hypot(touch.x - spot.x, touch.y - spot.y) : null;
    before = spot;
    add('8 touch in the app', 'on the cursor', beside === null ? 'none while the hand rests' : `${beside.toFixed(0)} px beside the cursor`, beside === null ? null : beside <= PLACE * Math.max(screen.width, screen.height));
    const box = video.getBoundingClientRect(), view = picture.dataset.view;
    const squeeze = box.width / box.height / (vw / vh), seen = view !== 'none' && box.width > 0;
    const turn = new DOMMatrix(getComputedStyle(video).transform), flips = [turn.a < 0 === !!direct && (direct ? 'mirrored' : 'not mirrored'), turn.d < 0 && 'upside down'].filter(Boolean);
    add(view === 'pip' ? '9 small picture' : '9 full screen', 'true shape, as in a mirror', seen ? [`a square is ${squeeze.toFixed(2)} wide, 1 high`, ...flips].join(', ') : 'not shown', seen ? near(squeeze, 1, SHAPE) && !flips.length : null);
    // Where that same fingertip lies in the picture on the screen, from the picture's own place on the page.
    const seenAt = seen && tip ? { x: box.left + x * box.width, y: box.top + y * box.height } : null;
    if (view === 'pip' && seen) {
      const m = area.getBoundingClientRect(), far = Math.max(Math.abs((m.left - box.left) / box.width - left), Math.abs((m.top - box.top) / box.height - top),
        Math.abs(m.width / box.width - wide), Math.abs(m.height / box.height - high));
      add('10 area mark', 'on the active area', `${share(far)} off`, far <= PLACE);
    }
    return { rows, first: rows.find((row) => row.ok === false)?.name ?? null, seenAt, want };
  }

  return function trace(now) {
    listen();
    const { rows, first, seenAt, want } = look(now);
    put(real, seenAt); put(place, want);
    const t = performance.now();
    if (t - shown < 250) return;
    shown = t;
    globalThis.__cameraTrace = { rows, first };
    panel.textContent = 'CAMERA TRACE, nothing is saved or sent\n'
      + rows.map(({ name, want: w, got, ok }) => `${ok === null ? '?' : ok ? '✓' : '✗'} ${name}: ${got}${ok ? '' : ` (want ${w})`}`).join('\n')
      + `\nfirst fault: ${first ?? 'none'}\npink ring = your fingertip in the picture, blue ring = its place on the screen`
      + '\nonly you can see: do the picture\'s edges match your camera app?';
  };
}
