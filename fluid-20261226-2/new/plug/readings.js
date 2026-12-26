// Made from plugins/readings by scripts/plugins.mjs. Do not edit here.
/* global File, URL, clearTimeout, devicePixelRatio, document, innerHeight, innerWidth, navigator, performance, screen, setTimeout */
// plugins/panel.ts
var STYLE = `
.pr{position:fixed;z-index:11;box-sizing:border-box;display:flex;flex-direction:column;gap:10px;padding:14px;top:calc(8px + env(safe-area-inset-top,0px));left:8px;right:8px;max-height:calc(100% - 120px);
border-radius:28px;border:1.5px solid #fff4;background:#10141ce0;color:#fff;box-shadow:0 18px 50px #08101e59;pointer-events:none;font:500 15px/1.35 system-ui,sans-serif;font-variant-numeric:tabular-nums;user-select:none;-webkit-user-select:none}
.pr *{box-sizing:border-box;margin:0;padding:0}.pr[hidden],.pr [hidden]{display:none!important}
.pr[data-open]{pointer-events:auto}
.pr header,.pr-row,.pr-ends{display:flex;justify-content:space-between;gap:10px}.pr header{align-items:center}
.pr h2{font-size:17px;font-weight:700}.pr h3{font-size:12px;font-weight:700;color:#ffffffc2;margin:2px 0 4px}
.pr-status{font-size:13px;font-weight:600;padding:5px 11px;border-radius:99px;background:#ffffff1f;text-align:right}
.pr [data-tone=good]{color:#7ef0b8}.pr [data-tone=warn]{color:#ffd27a}.pr [data-tone=bad]{color:#ff9d96}
.pr-scroll{display:flex;flex-direction:column;gap:10px;min-height:0;overflow:hidden}.pr[data-open] .pr-scroll{overflow-y:auto;overscroll-behavior:contain}
.pr-trends{display:grid;gap:6px;flex:none}.pr-trend{display:grid;grid-template-columns:minmax(108px,34%) 1fr;column-gap:10px;align-items:center;background:#ffffff17;border-radius:16px;padding:3px 12px}
.pr-label,.pr-ends,.pr-foot{font-size:12px;color:#ffffffc2}.pr-label{font-weight:600}.pr-ends{grid-column:1/-1}
.pr-num{font-size:21px;font-weight:700;line-height:1.1;white-space:nowrap}.pr-num small{font-size:13px;font-weight:600;color:#ffffffc2;margin-left:3px}
.pr svg{display:block;width:100%;height:30px}.pr polyline,.pr path{fill:none;stroke:currentColor;stroke-width:2;vector-effect:non-scaling-stroke}.pr path{stroke:#ff6b61;stroke-width:3}
.pr-hands{display:flex;flex-wrap:wrap;gap:6px;flex:none}.pr-hands span{font-size:13px;font-weight:600;border-radius:99px;padding:5px 11px;border:1.5px solid #fff4}
.pr-details{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;flex:none}
.pr-row{padding:6px 0;border-top:1px solid #ffffff21;flex-wrap:wrap}.pr-row span:last-child{font-weight:650;text-align:right;overflow-wrap:anywhere;margin-left:auto}
.pr-buttons{display:flex;gap:8px;flex:none}.pr button{flex:1;min-width:0;min-height:72px;border-radius:24px;border:1.5px solid #ffffff3d;background:#ffffff21;color:#fff;font:650 16px/1.2 system-ui,sans-serif;pointer-events:auto;cursor:pointer;touch-action:manipulation}
.pr button:active{background:#ffffff42}.pr button:focus-visible{outline:3px solid #7ef0b8;outline-offset:2px}
@media (min-width:900px),(orientation:landscape) and (min-width:600px){.pr{right:auto;width:min(380px,46vw);top:12px;left:12px;max-height:calc(100% - 120px)}.pr[data-side=right]{left:auto;right:12px}}
@media (max-height:500px){.pr{top:8px;max-height:calc(100% - 16px);width:min(330px,42vw);padding:10px;gap:6px}.pr h2,.pr-foot,.pr-ends{display:none!important}.pr header{justify-content:flex-end}.pr-trends{grid-template-columns:repeat(3,1fr)}.pr-trend{grid-template-columns:1fr;padding:5px 8px}.pr-num{font-size:20px}.pr svg{height:18px}}`;
function el(parent, tag, cls = "") {
  const node = parent.ownerDocument.createElement(tag);
  if (cls) node.className = cls;
  parent.append(node);
  return node;
}
var put = (node, text) => {
  if (node.textContent !== text) node.textContent = text;
};
var tone = (node, t) => {
  if (t) node.dataset.tone = t;
  else delete node.dataset.tone;
};
var shown = (n) => n === null ? "–" : String(n);
function keep(made, parent, items, make, fill) {
  while (made.length > items.length) made.pop()?.node.remove();
  items.forEach((item, i) => {
    const one = made[i] ??= make();
    if (!one.node.isConnected) parent.append(one.node);
    fill(one.parts, item);
  });
}
function createPanel({ mount, title, side = "left", keepClear, close }) {
  const doc = mount.ownerDocument, root = el(mount, "section", "pr");
  root.dataset.side = side;
  el(root, "style").textContent = STYLE;
  root.setAttribute("aria-label", title);
  const head = el(root, "header");
  put(el(head, "h2"), title);
  const status = el(head, "span", "pr-status"), scroll = el(root, "div", "pr-scroll"), trends = el(scroll, "div", "pr-trends"), hands = el(scroll, "div", "pr-hands"), details = el(scroll, "div", "pr-details");
  const buttons = el(root, "div", "pr-buttons"), foot = el(root, "p", "pr-foot");
  let view, open2 = false;
  const svgPart = (name) => doc.createElementNS("http://www.w3.org/2000/svg", name);
  const madeTrends = [];
  function makeTrend() {
    const node = el(trends, "div", "pr-trend"), left = el(node, "div"), label = el(left, "div", "pr-label"), num = el(left, "div", "pr-num"), value = el(num, "span"), unit = el(num, "small");
    const svg = svgPart("svg"), line = svgPart("polyline"), bars = svgPart("path");
    svg.setAttribute("viewBox", "0 0 100 22");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");
    svg.append(line, bars);
    node.append(svg);
    const under = el(node, "div", "pr-ends");
    return { node, parts: { label, num, value, unit, line, bars, ends: el(under, "span"), note: el(under, "span") } };
  }
  function drawTrend(p, t) {
    put(p.label, t.label);
    put(p.value, shown(t.value));
    put(p.unit, t.unit);
    tone(p.num, t.tone);
    put(p.ends, `low ${shown(t.low)} · high ${shown(t.high)}`);
    put(p.note, t.note);
    const top = Math.max(1, ...t.history.filter((n) => n !== null)) * 1.1, x = (i) => (i / Math.max(1, t.history.length - 1) * 100).toFixed(1);
    p.line.setAttribute("points", t.history.flatMap((n, i) => n === null ? [] : `${x(i)},${(21 - n / top * 20).toFixed(1)}`).join(" "));
    p.bars.setAttribute("d", t.marks.map((on, i) => on ? `M${x(i)} 0V22` : "").join("") || "M0 0");
  }
  const madeHands = [], madeButtons = [];
  function makeButton() {
    const button = el(buttons, "button");
    button.type = "button";
    button.dataset.dwell = "";
    button.addEventListener("click", (e) => {
      all().find((a) => a.id === button.dataset.action)?.run(e.isTrusted);
    });
    return { node: button, parts: button };
  }
  function all() {
    const more = { id: "more", label: "More ↓", run() {
      scroll.scrollTop = scroll.scrollTop + scroll.clientHeight >= scroll.scrollHeight - 2 ? 0 : scroll.scrollTop + scroll.clientHeight * 0.8;
    } };
    return [{ id: "details", label: open2 ? "Less" : "Details", run() {
      open2 = !open2;
      draw();
    } }, ...open2 ? [more] : [], ...view?.actions ?? [], { id: "close", label: "Close", run: close }];
  }
  function draw() {
    if (!view) return;
    root.toggleAttribute("data-open", open2);
    put(status, view.status.text);
    tone(status, view.status.tone);
    keep(madeTrends, trends, view.trends, makeTrend, drawTrend);
    keep(madeHands, hands, view.hands, () => {
      const node = el(hands, "span");
      return { node, parts: node };
    }, put);
    details.hidden = !open2;
    details.replaceChildren();
    if (open2) for (const { title: name, rows } of view.groups) {
      const group = el(details, "div");
      put(el(group, "h3"), name);
      for (const [label, value] of rows) {
        const row = el(group, "div", "pr-row");
        put(el(row, "span"), label);
        put(el(row, "span"), value ?? "–");
      }
    }
    keep(madeButtons, buttons, all(), makeButton, (button, a) => {
      button.dataset.action = a.id;
      put(button, a.label);
    });
    put(foot, view.foot);
    root.style.maxHeight = "";
    const bar = keepClear()?.getBoundingClientRect(), box = root.getBoundingClientRect();
    if (bar?.width && box.left < bar.right && box.right > bar.left && box.top < bar.top && box.bottom > bar.top - 8) root.style.maxHeight = `${bar.top - box.top - 8}px`;
  }
  return { root, show(next) {
    view = next;
    draw();
  }, remove() {
    root.remove();
  } };
}

// plugins/readings/recorder.ts
var EVERY_MS = 250;
var KEEP = 120;
var FILE_MS = 6e4;
var LISTED = 30;
function createRecorder(clock) {
  const rows = [], kept = [], marks = [];
  let now, began = 0, stalls = 0, freezes = 0, lastLook;
  let session, seen = -Infinity, countedStalls = 0;
  let offAt = -Infinity, broken = true;
  function mark(text) {
    marks.unshift({ time: clock(), text });
    marks.length = Math.min(marks.length, LISTED);
  }
  function add(look, at, hidden) {
    if (lastLook === void 0) began ||= at;
    else if (!hidden && at - lastLook - EVERY_MS > 200) {
      freezes++;
      mark(`The page froze for ${Math.round(at - lastLook - EVERY_MS)} ms`);
    }
    lastLook = hidden ? void 0 : at;
    if (look.session !== session) {
      const opened = session === void 0;
      session = look.session;
      broken = true;
      seen = opened ? look.readings.at(-1)?.handled ?? -Infinity : -Infinity;
      countedStalls = opened ? look.stalls : 0;
    }
    const on = look.running && !look.paused && !hidden;
    if (!on) {
      offAt = at;
      broken = true;
    }
    let gap = null;
    for (const { taken, handled, late } of look.readings) {
      if (handled <= seen) continue;
      const wait = broken || !Number.isFinite(seen) ? null : handled - seen;
      seen = handled;
      if (!on) continue;
      broken = false;
      kept.push({ at: handled, gap: wait, delay: handled - taken, late });
      if (wait !== null) gap = Math.max(gap ?? 0, wait);
    }
    while (kept[0] && at - kept[0].at > FILE_MS) kept.shift();
    const newest = look.readings.at(-1), since = newest ? at - newest.handled : Infinity;
    const silent = on && !broken && since > 150 ? since : null;
    if (silent !== null) gap = Math.max(gap ?? 0, silent);
    const fresh = on && since < 1e3, first = look.readings[0];
    const rate = on && first && at - offAt >= 1e3 && at - first.handled >= 1e3 ? look.readings.filter((r) => at - r.handled < 1e3).length : null;
    const delay = fresh && newest ? newest.handled - newest.taken : null;
    const stalled = look.stalls > countedStalls;
    if (stalled) {
      stalls += look.stalls - countedStalls;
      mark(`No reading in time, the hand was let go${now?.rate ? ` (was ${now.rate} a second)` : ""}`);
    }
    countedStalls = look.stalls;
    const fast = rate === null ? null : look.fast ?? null;
    rows.push({ t: at, rate, fast, delay, gap: on ? gap : null, stalled, hands: look.hands.length });
    if (rows.length > KEEP) rows.shift();
    now = { look, fresh, rate, fast, delay, gap: on ? gap : null, silent };
  }
  return {
    add,
    rows,
    kept,
    marks,
    /** A page put away has not frozen, also when the timer never ran while it was hidden. */
    rest() {
      lastLook = void 0;
    },
    /** The first second has too few readings to call a rate. */
    settled: () => rows.filter((r) => r.t - began >= 1e3),
    get stalls() {
      return stalls;
    },
    get freezes() {
      return freezes;
    },
    get now() {
      return now;
    }
  };
}
var numbers = (list) => list.filter((n) => n !== null && Number.isFinite(n)).sort((a, b) => a - b);
function spread(list) {
  const sorted = numbers(list), at = (part) => {
    const n = sorted[Math.min(sorted.length - 1, Math.floor(part * sorted.length))];
    return n === void 0 ? null : Math.round(n);
  };
  return { count: sorted.length, low: at(0), tenth: at(0.1), middle: at(0.5), ninetieth: at(0.9), high: at(1) };
}
function summaryOf(rec) {
  const ended = rec.kept.flatMap((r) => r.gap ?? []), silent = rec.now?.silent ?? null, gaps = silent === null ? ended : [...ended, silent], waited = gaps.reduce((a, b) => a + b, 0);
  return {
    seconds: Math.round(waited / 1e3),
    readingsPerSecond: waited ? Number((ended.length * 1e3 / waited).toFixed(1)) : null,
    delayMs: spread(rec.kept.map((r) => r.delay)),
    gapMs: spread(gaps),
    silentNowMs: silent === null ? null : Math.round(silent),
    readingsTooLate: rec.kept.filter((r) => r.late).length,
    stalls: rec.stalls,
    pageFreezes: rec.freezes
  };
}

// plugins/readings/view.ts
var doing = (h) => h.off ? "Fist, hand off" : h.touching ? "Touching" : h.pose === "point" ? "Pointing" : h.pose === "palm" ? "Open palm" : h.ready ? "Ready" : "Seen, not on yet";
var FROM = { camera: "the camera picture", arrival: "when the app got the picture" };
function device() {
  const { hardwareConcurrency, userAgent } = navigator, memory = "deviceMemory" in navigator && typeof navigator.deviceMemory === "number" ? navigator.deviceMemory : null;
  return { browser: userAgent, screen: `${screen.width} × ${screen.height}`, window: `${innerWidth} × ${innerHeight}`, pixelRatio: devicePixelRatio, processorCores: hardwareConcurrency, memoryGB: memory };
}
function viewOf(rec) {
  if (!rec.now) return null;
  const { look, fresh, rate, fast, delay, gap } = rec.now, { camera, tracker } = look, about = device();
  const status = look.error ? { text: look.error, tone: "bad" } : !look.running ? { text: look.busy ? "Camera starting" : "Camera off", tone: "quiet" } : look.paused ? { text: "Paused", tone: "quiet" } : look.tooSlow ? { text: "Too slow for the hand", tone: "bad" } : look.stalled ? { text: "Stalled", tone: "bad" } : !fresh ? { text: "Waiting for the camera", tone: "warn" } : { text: "Tracking", tone: "good" };
  const line = (label, unit, key, value, bad, warn, note, from) => {
    const { low, high } = spread(from);
    return { label, unit, value: value === null ? null : Math.round(value), low, high, note, tone: value === null ? null : bad ? "bad" : warn ? "warn" : null, history: rec.rows.map((r) => r[key]), marks: rec.rows.map((r) => r.stalled) };
  };
  const of = (key, rows = rec.rows) => rows.map((r) => r[key]), since = rec.rows[0]?.t ?? 0;
  const n = (value, unit) => value === null || value === void 0 ? null : `${Math.round(value)}${unit}`;
  return {
    status,
    trends: [
      line("Slow tracker", "/s", "rate", rate, (rate ?? 0) < 12, (rate ?? 0) < 24, look.chip ? `finds the hand, on ${look.chip}` : "finds the hand", of("rate", rec.settled())),
      line("Fast tracker", "/s", "fast", fast, false, false, fast === 0 ? "not moving the finger now" : "follows the fingertip", of("fast", rec.settled())),
      line("Delay", "ms", "delay", delay, (delay ?? 0) > 150, (delay ?? 0) > 100, "last 30 s", rec.kept.filter((r) => r.at >= since).map((r) => r.delay)),
      line("Gap", "ms", "gap", gap, (gap ?? 0) >= 200, (gap ?? 0) > 120, rec.stalls ? `${rec.stalls} stall${rec.stalls > 1 ? "s" : ""}, in red` : "no stalls", of("gap"))
    ],
    hands: !fresh ? ["No reading"] : look.hands.length ? look.hands.map((h) => (h.side ? `${h.side}: ` : "") + doing(h)) : ["No hand seen"],
    groups: [
      { title: "Camera and hand model", rows: [
        ["Camera gives", camera?.gives],
        ["Hand model looks at", camera?.looksAt],
        ["Hand model runs on", look.chip],
        ["It runs", tracker && (tracker.place === "worker" ? "beside the page" : "on the page itself")],
        ...tracker?.why ? [["Why on the page", tracker.why]] : [],
        ["Its size", tracker?.model],
        ["Hands looked for", n(tracker?.hands, "")],
        ["Test at the start", tracker && [["processor", tracker.cpuMs], ["graphics chip", tracker.gpuMs]].flatMap(([name, ms]) => ms === null ? [] : `${name} ${Math.round(ms)} ms`).join(", ") || null],
        ["Hand model takes", n(camera?.costMs, " ms")],
        ["Readings with a hand", n(camera?.handRate, " a second")],
        ["Delay is measured from", look.takenFrom && FROM[look.takenFrom]],
        ["Part that failed", look.fault ?? "none"]
      ] },
      { title: "This device", rows: [["Screen", about.screen], ["Window", about.window], ["Pixel ratio", String(about.pixelRatio)], ["Processor cores", String(about.processorCores)], ["Memory, rough", n(about.memoryGB, " GB")]] },
      { title: "Stalls and freezes", rows: rec.marks.length ? rec.marks.map((m) => [m.time, m.text]) : [["None since this opened", ""]] }
    ],
    foot: "Point to press by hand. Delay ends when the app gets the touch."
  };
}
function fileOf(rec, build) {
  return {
    kind: "posepointer-readings",
    version: 5,
    savedAt: (/* @__PURE__ */ new Date()).toISOString(),
    build,
    device: device(),
    summary: summaryOf(rec),
    now: rec.now && { ...rec.now.look, readings: void 0 },
    marks: rec.marks,
    last30s: rec.rows,
    last60sReadings: rec.kept,
    note: "No pictures, hand positions or names. Numbers, and the words of the browser, the camera and errors. The panel was open while this was measured."
  };
}

// plugins/readings/index.ts
var port = "watcher@1";
async function save(data, byFinger) {
  const file = new File([JSON.stringify(data, null, 1)], `posepointer-readings-${data.savedAt.replace(/[:.]/g, "-")}.json`, { type: "application/json" });
  if (byFinger && "canShare" in navigator && navigator.canShare({ files: [file] })) try {
    await navigator.share({ files: [file], title: "PosePointer readings" });
    return "Shared";
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") return "Not sent";
  }
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  link.click();
  setTimeout(() => {
    URL.revokeObjectURL(link.href);
  }, 1e4);
  return "Saved";
}
var open = ({ look, mount, build, keepClear, failed }) => {
  const rec = createRecorder(() => (/* @__PURE__ */ new Date()).toLocaleTimeString([], { hour: "numeric", minute: "2-digit", second: "2-digit" }));
  let started = false;
  let timer, said = "", saidUntil = 0, closed = false;
  const panel = createPanel({ mount, title: "Live readings", keepClear, close });
  panel.root.hidden = true;
  document.addEventListener("visibilitychange", rec.rest);
  function close() {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", rec.rest);
    panel.remove();
  }
  function draw() {
    const view = viewOf(rec);
    if (view && !closed) panel.show({ ...view, actions: [{ id: "save", label: performance.now() < saidUntil ? said : "Save", run(byFinger) {
      const tell = (words) => {
        said = words;
        saidUntil = performance.now() + 2500;
        draw();
      };
      save(fileOf(rec, build), byFinger).then(tell, () => {
        tell("Could not save");
      });
    } }] });
  }
  function tick() {
    try {
      const now = look();
      started ||= now.running;
      panel.root.hidden = !started;
      rec.add(now, performance.now(), document.hidden);
      if (started && !document.hidden) draw();
      timer = setTimeout(tick, EVERY_MS);
    } catch (error) {
      close();
      failed(error);
    }
  }
  tick();
  return { close, box: panel.root };
};
export {
  open,
  port
};
