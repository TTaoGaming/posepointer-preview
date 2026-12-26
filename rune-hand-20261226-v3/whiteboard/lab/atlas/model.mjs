// @ts-check
// The hand model: the one place that knows what structures exist and what is shown. No DOM, no drawing, no files.
// Sources (scans, illustrations) plug in with add(); views read appearance() and listen with watch().

/** @typedef {{key:string,label:string,colour:number,on?:boolean}} Layer */
/** @typedef {{key:string,plain:string,standard:string,layer:string,fingers:number[],line:string,source:string,note?:string}} Structure */
/** @typedef {{key:string,fingers:number[],positions:Float32Array,indices:Uint16Array|Uint32Array,normals?:Float32Array,colour?:number,segment?:number}} Piece */
/** @typedef {{layers:Layer[],structures:Structure[],pieces:(side:'left'|'right')=>Piece[]}} Source */

export const FINGERS = ['Thumb', 'Index', 'Middle', 'Ring', 'Little'];

export function createHandModel() {
  /** @type {Map<string,Layer>} */ const layers = new Map();
  /** @type {Map<string,Structure>} */ const structures = new Map();
  /** @type {Source[]} */ const sources = [];
  /** @type {(()=>void)[]} */ const watchers = [];
  const state = {side: /** @type {'left'|'right'} */ ('right'), on: /** @type {Record<string,boolean>} */ ({}),
    finger: /** @type {number|null} */ (null), part: /** @type {string|null} */ (null), quiz: false,
    show: /** @type {Set<string>|null} */ (null)}; // show: while a quiz asks, only these are drawn solid
  const changed = () => { for (const w of watchers) w(); };
  /** @param {string} key */
  const need = key => { const s = structures.get(key); if (!s) throw new Error(`no structure ${key}`); return s; };
  return {
    state, layers, structures, sources,
    /** @param {Source} source */
    add(source) {
      for (const l of source.layers) { if (!layers.has(l.key)) { layers.set(l.key, l); state.on[l.key] = !!l.on; } }
      for (const s of source.structures) {
        if (!layers.has(s.layer)) throw new Error(`${s.key}: unknown layer ${s.layer}`);
        if (!s.source) throw new Error(`${s.key}: no source named`);
        if (structures.has(s.key)) throw new Error(`${s.key}: added twice`);
        structures.set(s.key, s);
      }
      sources.push(source);
    },
    /** @param {()=>void} fn */
    watch(fn) { watchers.push(fn); },
    /** @param {string} layer */
    toggle(layer) {
      if (!layers.has(layer)) throw new Error(`no layer ${layer}`);
      state.on[layer] = !state.on[layer];
      if (state.part && !state.on[need(state.part).layer]) state.part = null;
      changed();
    },
    /** Show exactly these layers. @param {string[]} keys */
    show(keys) {
      for (const k of keys) if (!layers.has(k)) throw new Error(`no layer ${k}`);
      for (const k of layers.keys()) state.on[k] = keys.includes(k);
      if (state.part && !state.on[need(state.part).layer]) state.part = null;
      changed();
    },
    /** Are exactly these layers showing? @param {string[]} keys */
    showing(keys) { return [...layers.keys()].every(k => state.on[k] === keys.includes(k)); },
    /** @param {number|null} finger */
    focus(finger) { state.finger = finger; state.part = null; changed(); },
    /** Shows exactly these layers. @param {string[]} keys */
    preset(keys) {
      for (const k of layers.keys()) state.on[k] = keys.includes(k);
      state.part = null;
      changed();
    },
    /** Picking a part also turns its layer on. @param {string|null} key */
    select(key) { if (key) state.on[need(key).layer] = true; state.part = key; changed(); },
    /** @param {'left'|'right'} side */
    side(side) { state.side = side; changed(); },
    reset() {
      state.finger = null; state.part = null;
      for (const l of layers.values()) state.on[l.key] = !!l.on;
      changed();
    },
    repaint: changed,
    /** How one drawn piece should look now. @param {Piece} piece */
    appearance(piece) {
      const s = need(piece.key), picked = state.part === piece.key;
      return {visible: !!state.on[s.layer], picked,
        lit: state.quiz ? !state.show || state.show.has(piece.key) : state.part ? picked : state.finger === null || piece.fingers.includes(state.finger)};
    },
    /** @param {string} text @returns {Structure[]} */
    find(text) {
      const words = text.toLowerCase().split(/\s+/).filter(Boolean);
      return [...structures.values()].filter(s => words.every(w => `${s.plain} ${s.standard} ${layers.get(s.layer)?.label}`.toLowerCase().includes(w)));
    },
  };
}
