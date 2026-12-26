// Made from plugins/hand-looks by scripts/plugins.mjs. Do not edit here.
/* eslint-disable @typescript-eslint/no-unused-vars */
/* global clearTimeout, console, performance, setTimeout */
// core/hand-model/openxr.ts
var OPENXR_JOINTS = [
  "PALM",
  "WRIST",
  "THUMB_METACARPAL",
  "THUMB_PROXIMAL",
  "THUMB_DISTAL",
  "THUMB_TIP",
  ...["INDEX", "MIDDLE", "RING", "LITTLE"].flatMap((f) => ["METACARPAL", "PROXIMAL", "INTERMEDIATE", "DISTAL", "TIP"].map((j) => `${f}_${j}`))
];
var RADIUS_RATIO = [0.3, 0.22, 0.15, 0.14, 0.12, 0.1, 0.15, 0.115, 0.1, 0.09, 0.085, 0.15, 0.115, 0.1, 0.09, 0.085, 0.14, 0.11, 0.095, 0.085, 0.08, 0.13, 0.1, 0.09, 0.08, 0.075];

// plugins/hand-looks/port.ts
var PORT = "hand-look@1";

// plugins/hand-looks/wireframe.ts
var FINGER_COLORS = ["#ff453a", "#32d74b", "#0a84ff", "#ffd60a", "#bf5af2"];
var CHAINS = [
  [1, 2, 3, 4, 5],
  [1, 6, 7, 8, 9, 10],
  [1, 11, 12, 13, 14, 15],
  [1, 16, 17, 18, 19, 20],
  [1, 21, 22, 23, 24, 25]
];
var EDGE = "#06101a";
function hand(g, h) {
  const path = (chain) => {
    g.beginPath();
    chain.forEach((j, i) => {
      const p = h.joints[j];
      if (!p) return;
      if (i) g.lineTo(p.x, p.y);
      else g.moveTo(p.x, p.y);
    });
  };
  const dot = (j, color, size) => {
    const p = h.joints[j];
    if (!p) return;
    g.beginPath();
    g.arc(p.x, p.y, size, 0, 2 * Math.PI);
    g.fillStyle = color;
    g.fill();
    g.lineWidth = 1.5;
    g.strokeStyle = EDGE;
    g.stroke();
  };
  const colorOf = (finger) => h.active ? FINGER_COLORS[finger] ?? "#ffffff" : "#909090";
  CHAINS.forEach((chain, finger) => {
    path(chain);
    g.lineWidth = 6;
    g.strokeStyle = EDGE;
    g.stroke();
    g.lineWidth = 3;
    g.strokeStyle = colorOf(finger);
    g.stroke();
  });
  path([7, 12, 17, 22]);
  g.lineWidth = 2;
  g.strokeStyle = h.active ? "#ffffff" : "#909090";
  g.stroke();
  CHAINS.forEach((chain, finger) => chain.slice(1).forEach((j, i) => dot(j, colorOf(finger), i === chain.length - 2 ? 5 : 3.5)));
  dot(1, h.color, 7);
}
var wireframe = {
  draw(g, frame) {
    g.lineCap = "round";
    g.lineJoin = "round";
    for (const h of frame.hands) hand(g, h);
  },
  dispose() {
  }
};

// plugins/hand-looks/index.ts
var LOOKS = {
  "hand-rgb": { label: "RGB wireframe", file: null },
  "hand-layers": { label: "Anatomy layers", file: "hand-looks-layers.js" },
  "hand-rune": { label: "Rune bones", file: "hand-looks-rune.js" },
  "hand-glove": { label: "WebXR glove", file: "hand-looks-glove.js" },
  "hand-robot": { label: "Robot hand", file: "hand-looks-robot.js" },
  "hand-dots": { label: "Joint dots", file: "hand-looks-dots.js" }
};
var BUDGET_MS = 16;
var WINDOW = 30;
var LOAD_MS = 2e4;
function shownHand(h) {
  const wrist = h.joints[1], knuckle = h.joints[12];
  const size = wrist && knuckle ? Math.hypot(knuckle.x - wrist.x, knuckle.y - wrist.y, knuckle.z - wrist.z) : 0;
  return { ...h, joints: h.joints.map((j, i) => ({ x: j.x, y: j.y, z: j.z, radius: (RADIUS_RATIO[i] ?? 0) * size })) };
}
function open(id, o) {
  const look = LOOKS[id];
  if (!look) throw Error(`Unknown hand look "${id}"`);
  const now = o.now ?? (() => performance.now());
  let state = look.file === null ? "ready" : "loading", drawer = null, closed = false, total = 0, count = 0;
  let late;
  const giveUp = (why) => {
    if (closed || state.startsWith("fallback")) return;
    state = `fallback: ${why}`;
    try {
      drawer?.dispose();
    } catch (error) {
      console.warn(error);
    }
    drawer = null;
    console.warn(`Hand look "${look.label}" ${why}. Showing the RGB wireframe.`);
    o.fault(`${look.label} ${why}. Showing the RGB wireframe.`);
  };
  if (look.file !== null) {
    late = setTimeout(() => giveUp("did not load in time"), LOAD_MS);
    const load = o.load ?? ((file) => import(o.env.asset(`../${file}`)));
    load(look.file).then(async ({ default: file }) => {
      if (file.port !== PORT) throw Error(`look file speaks ${String(file.port)}, not ${PORT}`);
      const made = await file.load(o.env);
      if (closed || state !== "loading") {
        made.dispose();
        return;
      }
      drawer = made;
      state = "ready";
    }).catch((error) => {
      console.warn(error);
      giveUp("could not load");
    }).finally(() => clearTimeout(late));
  }
  const paint = (with_, g, frame, scale) => {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, g.canvas.width, g.canvas.height);
    g.save();
    g.setTransform(scale, 0, 0, scale, 0, 0);
    with_.draw(g, frame);
    g.restore();
  };
  const wipe = (g) => {
    const { width } = g.canvas;
    g.canvas.width = width;
  };
  return {
    get state() {
      return state;
    },
    draw(g, frame, scale) {
      const chosen = drawer;
      if (!chosen) {
        paint(wireframe, g, frame, scale);
        return;
      }
      const before = now();
      try {
        paint(chosen, g, frame, scale);
      } catch (error) {
        console.warn(error);
        giveUp("stopped working");
        wipe(g);
        paint(wireframe, g, frame, scale);
        return;
      }
      if (!frame.hands.length) return;
      total += now() - before;
      if (total > BUDGET_MS * WINDOW) {
        giveUp("is too slow on this device");
        total = count = 0;
      } else if (++count === WINDOW) total = count = 0;
    },
    dispose() {
      closed = true;
      clearTimeout(late);
      try {
        drawer?.dispose();
      } catch (error) {
        console.warn(error);
      }
      drawer = null;
    }
  };
}
export {
  BUDGET_MS,
  LOAD_MS,
  LOOKS,
  PORT,
  open,
  shownHand
};
