/* global clearInterval, document, localStorage, performance, requestAnimationFrame, setInterval, setTimeout, window */
/* global fluidSettings, render, canvas */
// Packs: ready-made looks (colors and background, motion, logo effect, letters) that one press puts on; the favorites among them; and the
// change by itself for a screen nobody is standing at. A pack is data in settings.json and names things that are there already. This part asks
// lighter.js to wear one through `looks`; it never touches the paint itself. A booth mode calls next(), start(seconds) and stop().
window.fluidPacks = (() => {
    const KEPT = 'posepointer.fluid.packs';
    let looks, kept = { favorites: [], every: null }, since = 0, timer = 0, changing = false; // every: nothing until somebody picks a time

    const names = () => Object.keys(fluidSettings.packs);
    const isFavorite = name => kept.favorites.includes(name);
    const round = () => { const chosen = names().filter(isFavorite); return chosen.length ? chosen : names(); };
    const time = s => !s ? fluidSettings.words.off : s < 60 ? `${s} s` : `${s / 60} min`;
    const keep = () => { try { localStorage.setItem(KEPT, JSON.stringify(kept)); } catch { /* lasts until the page closes */ } };
    function recall() {
        try {
            const had = JSON.parse(localStorage.getItem(KEPT)) ?? {};
            if (Array.isArray(had.favorites)) kept.favorites = had.favorites.filter(n => names().includes(n));
            if (had.every === 0 || fluidSettings.rotation.choices.includes(had.every)) kept.every = had.every;
        } catch { /* starts as before */ }
    }

    // The picture as it is stays on top and fades away over the new one, so a change is never a jump.
    function still() {
        render(null);
        const old = document.createElement('canvas'); // no img: the shell keeps its camera picture clear of an app's pictures
        [old.width, old.height] = [canvas.width, canvas.height];
        old.getContext('2d').drawImage(canvas, 0, 0);
        old.id = 'was';
        old.style.cssText = `position:fixed;inset:0;width:100%;height:100%;pointer-events:none;transition:opacity ${fluidSettings.rotation.fadeMs}ms`;
        canvas.after(old);
        return old;
    }
    async function show(name) {
        if (changing || !Object.hasOwn(fluidSettings.packs, name)) return;
        changing = true;
        document.getElementById('was')?.remove();
        const old = still();
        try {
            await looks.wear(name);
        } finally {
            changing = false;
            requestAnimationFrame(() => requestAnimationFrame(() => { old.style.opacity = '0'; }));
            setTimeout(() => old.remove(), fluidSettings.rotation.fadeMs + 200);
        }
    }

    function next() {
        const list = round(), name = list[(list.indexOf(looks.pack) + 1) % list.length];
        return name === looks.pack ? Promise.resolve() : show(name);
    }
    // It never changes under a person: while a hand, a finger or the Menu is there the time starts again.
    // On a public screen (?venue=1) it goes round by itself unless somebody has set it to Off.
    const pace = () => kept.every ?? (looks.venue ? fluidSettings.rotation.venueSeconds : 0);
    function watch() {
        clearInterval(timer);
        since = performance.now();
        if (!pace()) return;
        timer = setInterval(() => {
            const now = performance.now();
            if (document.hidden || changing || looks.busy()) { since = now; return; }
            if (now - since < pace() * 1000) return;
            since = now;
            next();
        }, 250);
    }
    function start(seconds) { kept.every = seconds; keep(); watch(); }
    function stop() { start(0); }
    const pause = () => clearInterval(timer); // leaving the page: what was chosen stays

    function join(given) {
        looks = given;
        recall();
        watch();
        const w = fluidSettings.words, { packs, themes, rotation } = fluidSettings;
        return [
            {
                label: w.packs,
                get detail() { return packs[looks.pack]?.label ?? w.ownMix; },
                choices: [
                    ...names().map(name => ({
                        get label() { return (isFavorite(name) ? '★ ' : '') + packs[name].label; },
                        swatch: (themes[packs[name].theme].swatch ?? themes[packs[name].theme].colors).slice(0, 3),
                        on: () => looks.pack === name,
                        run() { show(name); },
                    })),
                    { // the star for the pack that is showing
                        label: w.favorite,
                        get detail() { return packs[looks.pack]?.label ?? w.pickFirst; },
                        on: () => isFavorite(looks.pack),
                        run() {
                            if (!looks.pack) return;
                            kept.favorites = isFavorite(looks.pack) ? kept.favorites.filter(n => n !== looks.pack) : [...kept.favorites, looks.pack];
                            keep();
                        },
                    },
                ],
            },
            {
                label: w.rotate,
                get detail() { return time(pace()); },
                choices: [0, ...rotation.choices].map(seconds => ({ label: time(seconds), on: () => pace() === seconds, run() { start(seconds); } })),
            },
        ];
    }
    return { join, show, next, start, stop, pause, get every() { return pace(); }, get favorites() { return [...kept.favorites]; }, get round() { return round(); } };
})();
