// Made from plugins/hand-looks/looks/robot.ts by scripts/plugins.mjs. Do not edit here.
/* eslint-disable @typescript-eslint/no-unused-vars */
// plugins/hand-looks/port.ts
var PORT = "hand-look@1";

// plugins/hand-looks/wireframe.ts
var CHAINS = [
  [1, 2, 3, 4, 5],
  [1, 6, 7, 8, 9, 10],
  [1, 11, 12, 13, 14, 15],
  [1, 16, 17, 18, 19, 20],
  [1, 21, 22, 23, 24, 25]
];

// plugins/hand-looks/looks/robot.ts
var EDGE = "#06101a";
var METAL = "#e3e9f0";
var PLATE = "#aab6c4";
var GRAY = "#909090";
var BONES = CHAINS.flatMap((chain, finger) => chain.slice(finger ? 2 : 1, -1).map((from, i) => [from, chain[(finger ? 3 : 2) + i] ?? from]));
var PALM = [1, 3, 7, 12, 17, 22, 21];
function hand(g, h) {
  const at = (j) => h.joints[j], size = (j) => Math.min(26, Math.max(7, (at(j)?.radius ?? 0) * 1.1));
  const stroke = (width, colour) => {
    g.lineWidth = width;
    g.strokeStyle = colour;
    g.stroke();
  };
  const disc = (x, y, r, colour) => {
    g.beginPath();
    g.arc(x, y, r, 0, 2 * Math.PI);
    g.fillStyle = colour;
    g.fill();
  };
  g.beginPath();
  PALM.forEach((j, i) => {
    const p = at(j);
    if (p) {
      if (i) g.lineTo(p.x, p.y);
      else g.moveTo(p.x, p.y);
    }
  });
  g.closePath();
  stroke(size(12) + 6, EDGE);
  stroke(size(12), PLATE);
  g.fillStyle = PLATE;
  g.fill();
  const far = ([a, b]) => (at(a)?.z ?? 0) + (at(b)?.z ?? 0);
  for (const [a, b] of [...BONES].sort((x, y) => far(x) - far(y))) {
    const p = at(a), q = at(b);
    if (!p || !q) continue;
    const dx = q.x - p.x, dy = q.y - p.y, cut = Math.min(0.2, size(a) * 0.3 / (Math.hypot(dx, dy) || 1)), width = (size(a) + size(b)) / 2;
    g.beginPath();
    g.moveTo(p.x + dx * cut, p.y + dy * cut);
    g.lineTo(q.x - dx * cut, q.y - dy * cut);
    stroke(width + 6, EDGE);
    stroke(width, h.active ? METAL : GRAY);
  }
  const ink = h.active ? h.color : GRAY;
  for (const [a, b] of BONES) {
    for (const j of [a, b]) {
      const p = at(j);
      if (!p) continue;
      const r = size(j) * 0.42;
      disc(p.x, p.y, r + 2.5, EDGE);
      disc(p.x, p.y, r, ink);
      disc(p.x, p.y, r * 0.4, "#ffffff");
    }
  }
  const wrist = at(1);
  if (wrist) {
    disc(wrist.x, wrist.y, size(1) * 0.8 + 3, EDGE);
    disc(wrist.x, wrist.y, size(1) * 0.8, ink);
    disc(wrist.x, wrist.y, size(1) * 0.3, "#ffffff");
  }
}
var look = {
  port: PORT,
  load: async () => ({
    draw(g, frame) {
      g.lineCap = "round";
      g.lineJoin = "round";
      for (const h of frame.hands) hand(g, h);
    },
    dispose() {
    }
  })
};
var robot_default = look;
export {
  robot_default as default
};
