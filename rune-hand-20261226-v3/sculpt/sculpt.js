// Sculpting: SculptGL's clay, with its commands in PosePointer's own Menu. This file only calls SculptGL.
// It draws no menu, no bar and no cursor, and knows nothing about hands: it gets ordinary touches.
'use strict';
(() => {
  const $ = id => document.getElementById(id);
  let actions = [], changed = () => false, words = {};
  // PosePointer reads this each time its Menu opens, and before it opens another app.
  window.posePointerPage = {
    get actions() { return actions; },
    leave: () => changed() ? words.leave : ''
  };
  const sorry = text => { $('sorry').textContent = text; $('sorry').hidden = false; $('now').hidden = true; };

  // These run before SculptGL's own listeners. Its shortcuts open files and hidden tools, and a dropped file would replace the clay.
  const stop = e => e.stopImmediatePropagation();
  for (const type of ['dragenter', 'dragover', 'drop']) addEventListener(type, e => { stop(e); e.preventDefault(); }, true);
  addEventListener('keyup', stop, true);
  addEventListener('keydown', e => {
    stop(e);
    const key = e.key.toLowerCase();
    if (!(e.ctrlKey || e.metaKey) || key !== 'z' && key !== 'y') return;
    e.preventDefault();
    actions.find(a => a.id === (key === 'y' || e.shiftKey ? 'redo' : 'undo'))?.run();
  }, true);

  const has3D = () => {
    const gl = document.createElement('canvas').getContext('webgl');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  };

  async function open() {
    const cfg = await (await fetch('settings.json')).json();
    words = cfg.words;
    const look = cfg.presets[cfg.preset];
    document.documentElement.style.setProperty('--back', look.back);
    document.documentElement.style.setProperty('--ink', look.ink);
    if (!has3D()) return sorry(words.no3D);

    const app = window.sculptApp = new window.SculptGL();
    app.setCanvasCursor = () => {}; // the mouse arrow stays in sight while it presses
    app.start();
    const sm = app.getSculptManager(), states = app.getStateManager(), mesh = app.getMesh();
    sm.getSelection().render = () => {}; // SculptGL's ring would be a second cursor
    sm._symmetry = cfg.mirror;
    app._showGrid = cfg.floorGrid;
    const back = [1, 3, 5].map(i => parseInt(look.back.slice(i, i + 2), 16));
    app._background._monoTex = app._background.createOnePixelTexture(...back, 255);
    mesh.setShaderType(5); // SculptGL's number for a picture of a lit ball, its lightest look to draw
    mesh.setMatcap(look.material);

    head(mesh);
    const first = mesh.getVertices().slice(0, mesh.getNbVertices() * 3);
    states.reset(); // otherwise the first Undo would take away the whole head
    changed = () => { const now = mesh.getVertices(); return first.some((v, i) => v !== now[i]); };

    let tool = cfg.tools[0], size = cfg.startSize, carve = false, touched = false;
    const use = next => {
      tool = next;
      sm.setToolIndex(tool.tool);
      const t = sm.getCurrentTool();
      t._radius = cfg.sizes[size].radius * tool.reach;
      t._intensity = Math.min(1, tool.strength * look.strength);
      if (tool.carves) t._negative = carve;
      $('now').textContent = `${tool.carves && carve ? words.carve : tool.label}, ${cfg.sizes[size].label}`;
    };
    const frame = () => { // the whole head, from the front, in the middle
      const box = app.computeBoundingBoxMeshes(app.getMeshes()), camera = app.getCamera();
      camera._quatRot.splice(0, 4, 0, 0, 0, 1);
      camera._center.fill(0); camera._offset.fill(0);
      camera._rotX = camera._rotY = 0;
      const far = .8 * app.computeRadiusFromBoundingBox(box) * camera.computeFrustumFit();
      camera.setAndFocusOnPivot([0, 1, 2].map(i => (box[i] + box[i + 3]) / 2), far * (innerHeight > innerWidth ? cfg.zoomTall : cfg.zoomWide));
      app.render();
    };
    const shape = (points, undo) => { // with undo it is one more step, so Undo brings the clay back
      if (undo) {
        states.pushStateGeometry(mesh);
        states.pushVertices(Uint32Array.from({ length: mesh.getNbVertices() }, (_, i) => i));
      }
      mesh.getVertices().set(points);
      mesh.updateGeometry();
      mesh.updateGeometryBuffers();
      app.render();
    };
    const startOver = () => {
      if (changed()) shape(first, true);
      frame();
    };
    const far = 100 * first.reduce((most, v) => Math.max(most, Math.abs(v)), 0); // no stroke gets there; a file with such points would only show nothing
    // For site/kit: the clay as it is, and the clay as it was. Every tool here moves points and none adds any, so the points are all of it.
    window.posePointerPage.work = {
      save: () => mesh.getVertices().slice(0, first.length).buffer,
      open: (data, start) => {
        const points = data.byteLength === first.byteLength && new Float32Array(data);
        if (!points || !points.every(v => Math.abs(v) < far)) throw new TypeError('not this clay');
        shape(points, !start);
      }
    };
    const carver = cfg.tools.find(t => t.carves);
    const list = () => [ // Clay adds, Carve is the same tool taking away, so exactly one of these four is marked
      ...cfg.tools.map(t => ({ label: t.label, run: () => { carve = false; use(t); }, on: () => tool === t && !carve })),
      { label: words.carve, run: () => { carve = !carve; use(carver); }, on: () => carve },
      { label: `${words.size}: ${cfg.sizes[size].label}`, run: () => { size = (size + 1) % cfg.sizes.length; use(tool); } },
      { id: 'undo', label: words.undo, run: () => { states.undo(); app.render(); } },
      { id: 'redo', label: words.redo, run: () => { states.redo(); app.render(); } },
      { label: words.startOver, run: startOver }
    ];
    Object.defineProperty(window.posePointerPage, 'actions', { get: () => actions = list() });
    actions = list();
    use(tool);

    const fit = () => { app.onCanvasResize(); if (!touched) frame(); app.render(); };
    addEventListener('pointerdown', () => { touched = true; }, true);
    addEventListener('resize', fit);
    fit();

    // Leaving gives the 3D memory back. SculptGL would answer a lost picture with a pop-up, so it never hears of it.
    let leaving = false;
    addEventListener('webglcontextlost', e => { stop(e); if (!leaving) sorry(words.lost3D); }, true);
    addEventListener('pagehide', () => { leaving = true; app._gl.getExtension('WEBGL_lose_context')?.loseContext(); });
    addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
  }

  // A plain head on a neck, not a bare ball, so the first stroke looks like something.
  function head(mesh) {
    const v = mesh.getVertices(), n = mesh.getNbVertices() * 3;
    let R = 0;
    for (let i = 0; i < n; i += 3) R = Math.max(R, Math.hypot(v[i], v[i + 1], v[i + 2]));
    const spot = (x, y, z, a, b, c, w) => Math.exp(-((x - a) ** 2 + (y - b) ** 2 + (z - c) ** 2) / (w * w));
    for (let i = 0; i < n; i += 3) {
      let x = v[i] / R, y = v[i + 1] / R, z = v[i + 2] / R;
      const eyes = spot(x, y, z, .34, .16, .92, .16) + spot(x, y, z, -.34, .16, .92, .16);
      const nose = spot(x, y, z, 0, -.1, .99, .14), jaw = Math.max(0, -y) ** 2;
      const neck = Math.min(1, Math.max(0, (-y - .72) / .2)), out = Math.hypot(x, z) || 1e-6;
      const k = 1 - .09 * eyes + .17 * nose;
      x *= k * (.9 - .16 * jaw); y *= k * 1.08; z *= k * (.92 - .06 * jaw);
      if (neck) {
        const wide = Math.hypot(x, z) || 1e-6, to = Math.max(wide, .42 * Math.min(1, out / .35));
        x *= 1 + neck * (to / wide - 1); z *= 1 + neck * (to / wide - 1); y -= .42 * neck;
      }
      v[i] = x * R; v[i + 1] = y * R; v[i + 2] = z * R;
    }
    mesh.updateGeometry();
    mesh.updateGeometryBuffers();
  }

  addEventListener('load', () => open().catch(e => { console.error(e); sorry(words.broken || 'Sculpting did not open. Open it again from the Menu.'); }));
})();
