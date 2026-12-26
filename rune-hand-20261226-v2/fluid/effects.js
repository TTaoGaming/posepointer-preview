/* global window */
// The effects a logo can have. Each is an adapter in a file of its own in effects/: it reads the standard form (form.js) and draws, and knows
// neither where the logo came from nor how the paint is made. A new effect is a new file and its name in settings.json; nothing else changes.
//   logoEffects.add(name, {behind, make(h) => ({step(now), show(now), drop()})})
//   behind  it needs the picture of the paint as this screen shows it
//   step    once for every step of the paint: it may push the water or add color to it
//   show    once for every picture, over the finished paint
// What h gives: program(code), draw(program, values, target), double(size), water() with the flow and the paint, and form with its textures.
window.logoEffects = (() => {
    const all = new Map();
    return { add(name, effect) { all.set(name, effect); }, get: name => all.get(name), has: name => all.has(name) };
})();
