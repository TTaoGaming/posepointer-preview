// Made from plugins/hand-looks/looks/dots.ts by scripts/plugins.mjs. Do not edit here.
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

// plugins/hand-looks/looks/dots.ts
var look = {
  port: PORT,
  load: async () => ({
    draw(g, frame) {
      g.lineCap = "round";
      g.lineJoin = "round";
      for (const hand of frame.hands) {
        g.save();
        for (const [wide, colour] of [[7, "#06101a"], [4, hand.active ? "#ffffff" : "#909090"]]) {
          g.beginPath();
          for (const chain of CHAINS) chain.forEach((j, i) => {
            const p = hand.joints[j];
            if (p) {
              if (i) g.lineTo(p.x, p.y);
              else g.moveTo(p.x, p.y);
            }
          });
          g.globalAlpha *= 0.55;
          g.lineWidth = wide;
          g.strokeStyle = colour;
          g.stroke();
          g.globalAlpha /= 0.55;
        }
        g.restore();
        for (const joint of [...hand.joints].sort((a, b) => a.z - b.z)) {
          g.beginPath();
          g.arc(joint.x, joint.y, Math.min(14, Math.max(3, joint.radius * 0.45)), 0, 2 * Math.PI);
          g.fillStyle = hand.active ? hand.color : "#909090";
          g.fill();
          g.lineWidth = 3;
          g.strokeStyle = "#06101a";
          g.stroke();
          g.lineWidth = 1.2;
          g.strokeStyle = "#ffffff";
          g.stroke();
        }
      }
    },
    dispose() {
    }
  })
};
var dots_default = look;
export {
  dots_default as default
};
