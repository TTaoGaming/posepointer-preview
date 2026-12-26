// Made from plugins/cursors by scripts/plugins.mjs. Do not edit here.
/* global Path2D, cancelAnimationFrame, performance, requestAnimationFrame, window */
// plugins/panel.ts
var STYLE = `
.pr{position:fixed;z-index:11;box-sizing:border-box;display:flex;flex-direction:column;gap:10px;padding:14px;top:calc(8px + env(safe-area-inset-top,0px));left:8px;right:8px;max-height:calc(100% - 120px);
border-radius:28px;border:1.5px solid #fff4;background:#10141ce0;color:#fff;box-shadow:0 18px 50px #08101e59;pointer-events:none;font:500 15px/1.35 system-ui,sans-serif;font-variant-numeric:tabular-nums;user-select:none;-webkit-user-select:none}
.pr *{box-sizing:border-box;margin:0;padding:0}.pr [hidden]{display:none!important}
.pr[data-open]{pointer-events:auto}
.pr header,.pr-row,.pr-ends{display:flex;justify-content:space-between;gap:10px}.pr header{align-items:center}
.pr h2{font-size:17px;font-weight:700}.pr h3{font-size:12px;font-weight:700;color:#ffffffc2;margin:2px 0 4px}
.pr-status{font-size:13px;font-weight:600;padding:5px 11px;border-radius:99px;background:#ffffff1f;text-align:right}
.pr [data-tone=good]{color:#7ef0b8}.pr [data-tone=warn]{color:#ffd27a}.pr [data-tone=bad]{color:#ff9d96}
.pr-scroll{display:flex;flex-direction:column;gap:10px;min-height:0;overflow:hidden}.pr[data-open] .pr-scroll{overflow-y:auto;overscroll-behavior:contain}
.pr-trends{display:grid;gap:6px;flex:none}.pr-trend{display:grid;grid-template-columns:minmax(108px,34%) 1fr;column-gap:10px;align-items:center;background:#ffffff17;border-radius:16px;padding:7px 12px}
.pr-label,.pr-ends,.pr-foot{font-size:12px;color:#ffffffc2}.pr-label{font-weight:600}.pr-ends{grid-column:1/-1}
.pr-num{font-size:26px;font-weight:700;line-height:1.1;white-space:nowrap}.pr-num small{font-size:13px;font-weight:600;color:#ffffffc2;margin-left:3px}
.pr svg{display:block;width:100%;height:44px}.pr polyline,.pr path{fill:none;stroke:currentColor;stroke-width:2;vector-effect:non-scaling-stroke}.pr path{stroke:#ff6b61;stroke-width:3}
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
  return { show(next) {
    view = next;
    draw();
  }, remove() {
    root.remove();
  } };
}

// plugins/cursors/draw.ts
var CURSORS = [
  { key: "camera", sign: "✕", name: "Camera", colour: "#ffffff" },
  { key: "steady", sign: "○", name: "Steady", colour: "#5cc8ff" },
  { key: "ahead", sign: "◇", name: "Ahead", colour: "#7ef0b8" }
];
var TAIL_MS = 350;
var GONE_MS = 150;
var SIZE = 11;
var ROUND = 17;
var WIDE = 20;
var shape = {
  camera(g, { x, y }) {
    g.moveTo(x - SIZE, y - SIZE);
    g.lineTo(x + SIZE, y + SIZE);
    g.moveTo(x + SIZE, y - SIZE);
    g.lineTo(x - SIZE, y + SIZE);
  },
  steady(g, { x, y }) {
    g.moveTo(x + ROUND, y);
    g.arc(x, y, ROUND, 0, Math.PI * 2);
  },
  // Wide enough to be seen round the page's own cursor, which lies on it.
  ahead(g, { x, y }) {
    g.moveTo(x, y - WIDE);
    g.lineTo(x + WIDE, y);
    g.lineTo(x, y + WIDE);
    g.lineTo(x - WIDE, y);
    g.closePath();
  }
};
function createDrawing(mount) {
  const canvas = mount.ownerDocument.createElement("canvas"), g = canvas.getContext("2d");
  canvas.className = "three-cursors";
  canvas.ariaHidden = "true";
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:10;pointer-events:none";
  mount.append(canvas);
  let rows = [], empty = true;
  function stroke(line, colour, wide) {
    if (!g) return;
    for (const [ink, more] of [["#0b0f16", 3], [colour, 0]]) {
      g.strokeStyle = ink;
      g.lineWidth = wide + more;
      if (line) g.stroke(line);
      else g.stroke();
    }
  }
  return {
    show(more, now) {
      rows = [...rows, ...more].filter((r) => now - r.at < TAIL_MS);
      if (!g || !rows.length && empty) return;
      const { innerWidth: w, innerHeight: h, devicePixelRatio: sharp } = window;
      if (canvas.width !== Math.round(w * sharp) || canvas.height !== Math.round(h * sharp)) {
        canvas.width = Math.round(w * sharp);
        canvas.height = Math.round(h * sharp);
      }
      g.setTransform(sharp, 0, 0, sharp, 0, 0);
      g.clearRect(0, 0, w, h);
      empty = !rows.length;
      g.lineJoin = g.lineCap = "round";
      for (const hand of new Set(rows.map((r) => r.hand))) {
        const own = rows.filter((r) => r.hand === hand), last = own.at(-1);
        if (!last || now - last.at > GONE_MS) continue;
        for (const { key, colour } of CURSORS) {
          const tail = new Path2D();
          own.forEach((r, i) => {
            if (i) tail.lineTo(r[key].x, r[key].y);
            else tail.moveTo(r[key].x, r[key].y);
          });
          stroke(tail, colour, 1.5);
        }
        for (const { key, colour } of CURSORS) {
          g.beginPath();
          shape[key](g, last[key]);
          stroke(null, colour, 3);
        }
      }
    },
    remove() {
      canvas.remove();
    }
  };
}

// plugins/cursors/lead.ts
var AFTER_MS = 200;
var BEFORE_MS = 120;
var MOVING_PX_S = 150;
var KEEP_MS = 4e3;
var LEAST = 12;
var BESIDE_PX = 25;
var FAR_MS = 100;
var FAR_READINGS = 1.5;
var LEAST_MS = 5;
var VERDICTS = ["wrong", "off", "partly", "works"];
var far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function passed(path, place) {
  let off = Infinity, at = 0;
  path.forEach((b, i) => {
    const a = path[i - 1];
    if (!a) return;
    const dx = b.x - a.x, dy = b.y - a.y, long = dx * dx + dy * dy;
    const part = long ? Math.min(1, Math.max(0, ((place.x - a.x) * dx + (place.y - a.y) * dy) / long)) : 0;
    const here = far(place, { x: a.x + part * dx, y: a.y + part * dy });
    if (here < off) {
      off = here;
      at = a.at + part * (b.at - a.at);
    }
  });
  return { at, off };
}
function createLead() {
  const hands = /* @__PURE__ */ new Map();
  let done = [];
  function judge(hand, drawn) {
    const near = hand.path.filter((p) => p.at >= drawn.at - BEFORE_MS && p.at <= drawn.at + AFTER_MS), first = near[0], last = near.at(-1);
    if (!first || !last || near.length < 3) return;
    const travelled = far(first, last), walked = near.reduce((sum, p, i) => sum + (i ? far(p, near[i - 1] ?? p) : 0), 0);
    if (travelled < MOVING_PX_S * (last.at - first.at) / 1e3 || travelled < 0.95 * walked) return;
    const plain = passed(near, drawn.camera).at, led = passed(near, drawn.ahead), ahead = led.at - plain;
    done.push({ at: drawn.at, hand: drawn.hand, ahead, steady: passed(near, drawn.steady).at - plain, apart: far(drawn.ahead, drawn.camera), wrong: led.off > BESIDE_PX || ahead > FAR_MS + FAR_READINGS * (last.at - first.at) / (near.length - 1) });
  }
  return {
    add(rows, now) {
      for (const row of rows) {
        let hand = hands.get(row.hand);
        if (!hand) hands.set(row.hand, hand = { path: [], waiting: [] });
        const seen = hand.path.at(-1);
        if (!seen || far(seen, row.camera) > 0) hand.path.push({ ...row.camera, at: row.at });
        hand.waiting.push(row);
      }
      for (const [id, hand] of hands) {
        for (let first = hand.waiting[0]; first && first.at + AFTER_MS <= now; first = hand.waiting[0]) {
          judge(hand, first);
          hand.waiting.shift();
        }
        while (hand.path[0] && now - hand.path[0].at > AFTER_MS + BEFORE_MS) hand.path.shift();
        if (!hand.path.length && !hand.waiting.length) hands.delete(id);
      }
      done = done.filter((d) => now - d.at < KEEP_MS);
    },
    reset() {
      hands.clear();
      done = [];
    },
    /** The middle of the last seconds in which a finger moved. With two hands, the one that does worse. Null is "not known", never 0. */
    get now() {
      const known = [...new Set(done.map((d) => d.hand))].map((hand) => done.filter((d) => d.hand === hand)).filter((own) => own.length >= LEAST).map((own) => {
        const middle = (key) => own.map((d) => d[key]).sort((a, b) => a - b)[own.length >> 1] ?? 0;
        const share = (is) => own.filter(is).length / own.length;
        const leads = share((d) => !d.wrong && d.ahead >= LEAST_MS), verdict = share((d) => d.wrong) > 0.2 ? "wrong" : leads < 0.3 ? "off" : leads < 0.5 ? "partly" : "works";
        return { verdict, leads, ahead: middle("ahead"), steady: middle("steady"), apart: middle("apart") };
      });
      return known.sort((a, b) => VERDICTS.indexOf(a.verdict) - VERDICTS.indexOf(b.verdict) || a.ahead - b.ahead)[0] ?? null;
    }
  };
}

// plugins/cursors/view.ts
var KEEP = 120;
var SAYS = {
  works: { text: "Look-ahead works", tone: "good" },
  partly: { text: "Look-ahead comes and goes", tone: "warn" },
  off: { text: "No look-ahead", tone: "bad" },
  wrong: { text: "Look-ahead is wrong", tone: "bad" }
};
function statusOf({ running, paused, fault }, lead) {
  if (!running) return { text: "Camera off", tone: "quiet" };
  if (paused) return { text: "Paused", tone: "quiet" };
  if (fault) return { text: "Look-ahead failed", tone: "bad" };
  return lead ? SAYS[lead.verdict] : { text: "Move your hand", tone: "quiet" };
}
var shownOf = (lead) => ({ ahead: lead && lead.verdict !== "wrong" ? Math.round(lead.ahead) : null, apart: lead && Math.round(lead.apart) });
function viewOf(look, lead, shown2) {
  const line = (label, unit, key, note) => {
    const known = shown2.flatMap((s) => s[key] ?? []), value = shownOf(lead)[key];
    return { label, unit, value, low: known.length ? Math.min(...known) : null, high: known.length ? Math.max(...known) : null, note, tone: null, history: shown2.map((s) => s[key]), marks: [] };
  };
  const behind = lead && Math.round(-lead.steady);
  return {
    status: statusOf(look, lead),
    trends: [line("Ahead by", "ms", "ahead", "of a plain cursor"), line("Apart", "px", "apart", "camera to ahead")],
    hands: CURSORS.map((c) => `${c.sign} ${c.name}`),
    groups: [
      { title: "The three cursors", rows: [["✕ Camera", "where the camera last saw the finger"], ["○ Steady", "the same without tremble"], ["◇ Ahead", "where the page draws the cursor"]] },
      { title: "While the hand moves", rows: [["It leads", lead && `${Math.round(lead.leads * 100)} % of the time`], ["Steady is behind the camera by", behind === null ? null : `${Math.max(0, behind)} ms`], ["What failed", look.fault ?? "nothing"]] }
    ],
    actions: [],
    foot: "Measured from the last seconds in which a finger moved."
  };
}

// plugins/cursors/index.ts
var port = "cursor-watcher@1";
var WORDS_MS = 250;
var open = ({ look, mount, keepClear, failed }) => {
  const lead = createLead(), shown2 = [], drawing = createDrawing(mount);
  const panel = createPanel({ mount, title: "Three cursors", side: "right", keepClear, close });
  let next = 0, last = performance.now(), said = -Infinity, closed = false;
  function close() {
    if (closed) return;
    closed = true;
    cancelAnimationFrame(next);
    drawing.remove();
    panel.remove();
  }
  function tick() {
    try {
      const { drawn, ...state } = look(last), now = performance.now();
      last = drawn.at(-1)?.at ?? last;
      if (!state.running || state.paused) lead.reset();
      lead.add(drawn, now);
      drawing.show(drawn, now);
      if (now - said >= WORDS_MS) {
        said = now;
        const is = lead.now;
        shown2.push(shownOf(is));
        if (shown2.length > KEEP) shown2.shift();
        panel.show(viewOf(state, is, shown2));
      }
      next = requestAnimationFrame(tick);
    } catch (error) {
      close();
      failed(error);
    }
  }
  tick();
  return { close };
};
export {
  open,
  port
};
