// Made from plugins/hand-looks/looks/glove.ts by scripts/plugins.mjs. Do not edit here.
/* eslint-disable @typescript-eslint/no-unused-vars */
/* global TextDecoder, document, fetch, performance */
// plugins/hand-looks/port.ts
var PORT = "hand-look@1";

// plugins/hand-looks/glb.ts
var WEBXR_JOINTS = [
  "wrist",
  "thumb-metacarpal",
  "thumb-phalanx-proximal",
  "thumb-phalanx-distal",
  "thumb-tip",
  ...["index-finger", "middle-finger", "ring-finger", "pinky-finger"].flatMap((f) => [`${f}-metacarpal`, `${f}-phalanx-proximal`, `${f}-phalanx-intermediate`, `${f}-phalanx-distal`, `${f}-tip`])
];
var SIZE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
var BYTES = { 5121: 1, 5123: 2, 5125: 4, 5126: 4 };
function readHandMesh(buffer) {
  const view = new DataView(buffer);
  if (view.getUint32(0, true) !== 1179937895) throw Error("not a GLB file");
  const jsonLength = view.getUint32(12, true);
  const doc = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 20, jsonLength)));
  const bin = 20 + jsonLength + 8;
  const read = (n) => {
    const a = doc.accessors[n], v = a && doc.bufferViews[a.bufferView];
    if (!a || !v) throw Error(`no accessor ${n}`);
    const each = SIZE[a.type] ?? 0, bytes = BYTES[a.componentType] ?? 0, stride = v.byteStride ?? each * bytes;
    const start = bin + (v.byteOffset ?? 0) + (a.byteOffset ?? 0), out = new Array(a.count * each);
    for (let i = 0; i < a.count; i++) for (let k = 0; k < each; k++) {
      const at = start + i * stride + k * bytes;
      out[i * each + k] = a.componentType === 5126 ? view.getFloat32(at, true) : a.componentType === 5123 ? view.getUint16(at, true) : a.componentType === 5125 ? view.getUint32(at, true) : view.getUint8(at);
    }
    return out;
  };
  const skin = doc.skins[0], part = doc.meshes[0]?.primitives[0];
  if (!skin || !part) throw Error("no skinned mesh");
  const attr = (name) => {
    const n = part.attributes[name];
    if (n === void 0) throw Error(`no ${name}`);
    return read(n);
  };
  const inverse = read(skin.inverseBindMatrices);
  const rig = skin.joints.map((node, i) => {
    const at = WEBXR_JOINTS.indexOf(doc.nodes[node]?.name ?? "");
    if (at < 0) throw Error(`unknown joint ${doc.nodes[node]?.name}`);
    const m = inverse.slice(i * 16, i * 16 + 16), t = [m[12] ?? 0, m[13] ?? 0, m[14] ?? 0];
    const axis = (c) => -((m[c * 4] ?? 0) * t[0] + (m[c * 4 + 1] ?? 0) * t[1] + (m[c * 4 + 2] ?? 0) * t[2]) / ((m[c * 4] ?? 0) ** 2 + (m[c * 4 + 1] ?? 0) ** 2 + (m[c * 4 + 2] ?? 0) ** 2);
    return { joint: at + 1, rest: [axis(0), axis(1), axis(2)] };
  });
  return {
    positions: Float32Array.from(attr("POSITION")),
    normals: Float32Array.from(attr("NORMAL")),
    indices: Uint16Array.from(read(part.indices)),
    joints: Uint8Array.from(attr("JOINTS_0")),
    weights: Float32Array.from(attr("WEIGHTS_0")),
    rig
  };
}

// plugins/hand-looks/skin.ts
var sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var len = (a) => Math.hypot(a[0], a[1], a[2]);
var unit = (a) => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
var NEXT = { 1: 12, 2: 3, 3: 4, 4: 5 };
for (let base = 6; base < 26; base += 5) for (let k = 0; k < 4; k++) NEXT[base + k] = base + k + 1;
function frames(at) {
  const wrist = at(1), normal = unit(cross(sub(at(7), wrist), sub(at(22), wrist)));
  return (j) => {
    const next = NEXT[j], from = next === void 0 ? at(j - 1) : at(j), to = next === void 0 ? at(j) : at(next);
    const d = sub(to, from), along = unit(d);
    let up = sub(normal, [along[0] * dot(normal, along), along[1] * dot(normal, along), along[2] * dot(normal, along)]);
    if (len(up) < 1e-4) up = cross(along, [1, 0, 0]);
    up = unit(up);
    return { side: cross(up, along), up, along, origin: at(j), length: len(d) };
  };
}
var palmLength = (at) => len(sub(at(12), at(1)));
async function loadHandMesh(env, side) {
  const reply = await fetch(env.asset(`generic-hand-${side.toLowerCase()}.glb`));
  if (!reply.ok) throw Error(`hand model ${reply.status}`);
  return readHandMesh(await reply.arrayBuffer());
}
function skinner(mesh) {
  const rest = new Map(mesh.rig.map((r) => [r.joint, [...r.rest]]));
  const restAt = (j) => rest.get(j) ?? [0, 0, 0];
  const restFrame = frames(restAt), restPalm = palmLength(restAt);
  const bones = mesh.rig.map((r) => restFrame(r.joint));
  return function pose(hand, height, positions, normals) {
    const at = (j) => {
      const p = hand.joints[j];
      return p ? [p.x, height - p.y, p.z] : [0, 0, 0];
    };
    const nowFrame = frames(at), scale = palmLength(at) / restPalm;
    const now = mesh.rig.map((r) => nowFrame(r.joint));
    for (let v = 0; v < mesh.positions.length / 3; v++) {
      const i = v * 3, out = [0, 0, 0], nrm = [0, 0, 0];
      const p = [mesh.positions[i] ?? 0, mesh.positions[i + 1] ?? 0, mesh.positions[i + 2] ?? 0];
      const n = [mesh.normals[i] ?? 0, mesh.normals[i + 1] ?? 0, mesh.normals[i + 2] ?? 0];
      for (let k = 0; k < 4; k++) {
        const w = mesh.weights[v * 4 + k] ?? 0;
        if (!w) continue;
        const bone = mesh.joints[v * 4 + k] ?? 0, a = bones[bone], b = now[bone];
        if (!a || !b) continue;
        const rel = sub(p, a.origin), stretch = a.length > 1e-6 ? b.length / a.length : scale;
        const x = dot(rel, a.side) * scale, y = dot(rel, a.up) * scale, z = dot(rel, a.along) * stretch;
        const nx = dot(n, a.side), ny = dot(n, a.up), nz = dot(n, a.along);
        for (let c = 0; c < 3; c++) {
          out[c] = (out[c] ?? 0) + w * ((b.origin[c] ?? 0) + (b.side[c] ?? 0) * x + (b.up[c] ?? 0) * y + (b.along[c] ?? 0) * z);
          nrm[c] = (nrm[c] ?? 0) + w * ((b.side[c] ?? 0) * nx + (b.up[c] ?? 0) * ny + (b.along[c] ?? 0) * nz);
        }
      }
      const u = unit(nrm);
      positions.set(out, i);
      normals.set(u, i);
    }
  };
}

// plugins/hand-looks/stage.ts
function bounds(frame) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const hand of frame.hands) for (const j of hand.joints) {
    const pad = j.radius * 2 + 12;
    x0 = Math.min(x0, j.x - pad);
    y0 = Math.min(y0, j.y - pad);
    x1 = Math.max(x1, j.x + pad);
    y1 = Math.max(y1, j.y + pad);
  }
  x0 = Math.max(0, Math.floor(x0));
  y0 = Math.max(0, Math.floor(y0));
  x1 = Math.min(frame.width, x1);
  y1 = Math.min(frame.height, y1);
  return x1 > x0 && y1 > y0 ? { x: x0, y: y0, width: x1 - x0, height: y1 - y0 } : null;
}
async function openStage(env) {
  const T = await import(env.three);
  const canvas = document.createElement("canvas");
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setClearColor(0, 0);
  const scene = new T.Scene(), camera = new T.OrthographicCamera(0, 1, 1, 0, 0.1, 2e4);
  camera.position.set(0, 0, 1e4);
  const sky = new T.HemisphereLight(16777215, 4608786, 2);
  scene.add(sky);
  const light = new T.DirectionalLight(16777215, 2.2);
  light.position.set(-0.4, 0.7, 1);
  scene.add(light);
  let boxW = 0, boxH = 0, sharp = 1, spent = 0, frames2 = 0;
  return {
    T,
    scene,
    /**
     * Renders what is in the scene once, in picture pixels, onto a canvas of its own, `fine` times as large. With a `lamp` the light comes
     * low from one side (-1 the left), with less all round, so that carved walls show a lit and a shaded side.
     */
    bake(width, height, fine = 1, lamp = 0) {
      renderer.setSize(width * fine, height * fine, false);
      boxW = width * fine;
      boxH = height * fine;
      camera.left = 0;
      camera.right = width;
      camera.top = height;
      camera.bottom = 0;
      camera.updateProjectionMatrix();
      if (lamp) {
        sky.intensity = 1.35;
        light.intensity = 2.6;
        light.position.set(lamp * 0.62, 0.6, 0.62);
      }
      renderer.render(scene, camera);
      if (lamp) {
        sky.intensity = 2;
        light.intensity = 2.2;
        light.position.set(-0.4, 0.7, 1);
      }
      const out = document.createElement("canvas");
      out.width = width * fine;
      out.height = height * fine;
      out.getContext("2d")?.drawImage(canvas, 0, 0);
      return out;
    },
    /** A mesh whose points are rewritten every frame. */
    mesh(positions, normals, indices, material) {
      const geometry = new T.BufferGeometry(), position = new T.BufferAttribute(positions, 3), normal = new T.BufferAttribute(normals, 3);
      geometry.setAttribute("position", position);
      geometry.setAttribute("normal", normal);
      geometry.setIndex(new T.BufferAttribute(indices, 1));
      const mesh = new T.Mesh(geometry, material);
      mesh.frustumCulled = false;
      mesh.visible = false;
      scene.add(mesh);
      return { mesh, position, normal };
    },
    render(g, frame, edge) {
      const box = bounds(frame);
      if (!box) return;
      const before = performance.now(), scale = (g.getTransform().a || 1) * sharp;
      const w = Math.ceil(box.width / 96) * 96, h = Math.ceil(box.height / 96) * 96;
      if (boxW !== Math.round(w * scale) || boxH !== Math.round(h * scale)) {
        boxW = Math.round(w * scale);
        boxH = Math.round(h * scale);
        renderer.setSize(boxW, boxH, false);
      }
      const top = frame.height - box.y;
      camera.left = box.x;
      camera.right = box.x + w;
      camera.top = top;
      camera.bottom = top - h;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
      if (edge) {
        g.shadowColor = edge.color;
        g.shadowBlur = 1;
        const r = edge.width / 3;
        for (const [dx, dy] of [[r, 0], [-r, 0], [0, r], [0, -r]]) {
          g.shadowOffsetX = dx * scale;
          g.shadowOffsetY = dy * scale;
          g.drawImage(canvas, box.x, box.y, w, h);
        }
        g.shadowColor = "transparent";
        g.shadowBlur = g.shadowOffsetX = g.shadowOffsetY = 0;
      }
      g.drawImage(canvas, box.x, box.y, w, h);
      spent += performance.now() - before;
      if (++frames2 === 10) {
        if (spent / frames2 > 10 && sharp === 1) sharp = 0.6;
        spent = frames2 = 0;
      }
    },
    dispose() {
      renderer.dispose();
      renderer.forceContextLoss();
    }
  };
}

// plugins/hand-looks/skinned.ts
async function skinnedLook(env, make, paint, edge) {
  const [stage, Left, Right] = await Promise.all([openStage(env), loadHandMesh(env, "Left"), loadHandMesh(env, "Right")]);
  const models = { Left: { mesh: Left, pose: skinner(Left) }, Right: { mesh: Right, pose: skinner(Right) } };
  const slots = [];
  const release = (slot) => {
    if (!slot) return;
    stage.scene.remove(slot.mesh);
    slot.mesh.geometry.dispose();
    slot.mesh.material.dispose();
  };
  return {
    draw(g, frame) {
      for (let i = 0; i < 2; i++) {
        const hand = frame.hands[i];
        let slot = slots[i];
        if (slot) slot.mesh.visible = !!hand;
        if (!hand) continue;
        if (!slot || slot.side !== hand.side) {
          release(slot);
          const model = models[hand.side].mesh;
          slot = slots[i] = { ...stage.mesh(model.positions.slice(), model.normals.slice(), model.indices, make(stage.T, hand)), side: hand.side };
          slot.mesh.visible = true;
        }
        models[hand.side].pose(hand, frame.height, slot.position.array, slot.normal.array);
        slot.position.needsUpdate = slot.normal.needsUpdate = true;
        paint(slot.mesh.material, hand);
      }
      stage.render(g, frame, edge(g, frame));
    },
    dispose() {
      slots.forEach(release);
      stage.dispose();
    }
  };
}

// plugins/hand-looks/looks/glove.ts
var look = {
  port: PORT,
  load: (env) => skinnedLook(
    env,
    (T) => new T.MeshStandardMaterial({ color: 14541546, roughness: 0.55, metalness: 0.05 }),
    (material, hand) => material.color.set(hand.active ? "#dde2ea" : "#909090"),
    (_g, frame) => ({ width: 9, color: frame.hands.length === 1 && frame.hands[0]?.active ? frame.hands[0].color : "#06101a" })
  )
};
var glove_default = look;
export {
  glove_default as default
};
