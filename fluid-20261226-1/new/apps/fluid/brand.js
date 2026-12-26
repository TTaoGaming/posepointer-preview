/* global Blob, Image, URL, createImageBitmap, document, fetch, performance, window */
/* global CSSStyleSheet, DOMParser, XMLSerializer, idbKeyval */
// A customer's brand for Fluid colors: one file, checked in plain words, its pictures drawn here on this device.
// The format is docs/fluid-brand/brand.schema.json. The wall (index.html) and the setup page (setup.html)
// both load this, and so does the page for a logo in the paid copy of Fluid colors (store/fluid-paid).
window.fluidBrandFile = (() => {
    const HEX = /^#[0-9a-f]{6}$/i, BESIDE = /^[a-z0-9-]+\.(svg|png|webp|jpg)$/, INSIDE = /^data:image\/(png|webp);base64,[A-Za-z0-9+/]+=*$/;
    const KEYS = ['fluidBrand', 'name', 'madeUp', 'logo', 'logoSize', 'shapes', 'shapeSize', 'colors', 'hint', 'feel'];
    const COLORS = { ground: 'background', first: 'first', second: 'second', accent: 'accent' };
    const LARGEST_FILE = 20 * 1024 * 1024, SHARP = 2048, MOST_DOTS = 80000000; // a logo is kept at most SHARP dots wide or high; a larger picture than MOST_DOTS is not opened

    const within = (n, least, most) => typeof n === 'number' && n >= least && n <= most;
    const isPicture = p => typeof p === 'string' && p.length <= 4000000 && (BESIDE.test(p) || INSIDE.test(p));

    // Every reason why this is not a brand file, in words for the person who made it. None: it is good.
    function check(b) {
        const faults = [];
        if (!b || typeof b !== 'object' || Array.isArray(b)) return ['This is not a brand file.'];
        if (b.fluidBrand !== 1) faults.push('This brand file is of a kind this version does not know.');
        if (typeof b.name !== 'string' || !b.name.trim()) faults.push('The brand needs a name.');
        else if ([...b.name].length > 40) faults.push('The name can have at most 40 letters.');
        if (b.logo === undefined) faults.push('The brand has no logo.');
        else if (!isPicture(b.logo)) faults.push('The logo must be a picture kept with the brand, not a link.');
        if (b.logoSize !== undefined && !within(b.logoSize, 0.2, 0.7)) faults.push('The logo can fill between 20% and 70% of the screen.');
        if (b.shapes !== undefined && (!Array.isArray(b.shapes) || b.shapes.length > 6)) faults.push('A brand can have at most 6 shapes.');
        else if (b.shapes?.some(s => !isPicture(s))) faults.push('Every shape must be a picture kept with the brand, not a link.');
        if (b.shapeSize !== undefined && !within(b.shapeSize, 0.04, 0.2)) faults.push('A shape can be between 4% and 20% of the screen.');
        for (const [key, word] of Object.entries(COLORS)) if (!HEX.test(b.colors?.[key] ?? '')) faults.push(`The ${word} color is missing or is not written like #2BE4FF.`);
        if (b.hint !== undefined && (typeof b.hint !== 'string' || [...b.hint].length > 60)) faults.push('The line of words can have at most 60 letters.');
        if (b.feel !== undefined && !['calm', 'lively', 'wild'].includes(b.feel)) faults.push('The feel is calm, lively or wild.');
        if (b.madeUp !== undefined && typeof b.madeUp !== 'boolean') faults.push('"madeUp" is yes or no.');
        const strange = [...Object.keys(b).filter(k => !KEYS.includes(k)), ...Object.keys(b.colors ?? {}).filter(k => !Object.hasOwn(COLORS, k))];
        if (strange.length) faults.push(`The brand file has a part this version does not know: ${strange[0].slice(0, 30)}.`);
        return faults;
    }

    // The picture without its dots: how large it says it is. Its dots are only worked out when somebody asks for them.
    const loaded = url => new Promise((good, bad) => { const image = new Image(); image.onload = () => good(image); image.onerror = () => bad(new Error('not a picture')); image.src = url; });

    // Lines that cross each other many thousand times take very long to draw, however short the file is. So three narrow bands of the picture
    // are drawn first, and one beside it, which costs what every band costs: that tells how long the whole picture will hold the page up.
    const MOST_MS = 1200, BAND = 16;
    function drawingMs(image, wide, high) {
        const c = document.createElement('canvas');
        c.width = wide; c.height = BAND;
        const pen = c.getContext('2d', { willReadFrequently: true }), band = top => {
            const began = performance.now();
            pen.drawImage(image, 0, -top, wide, high);
            pen.getImageData(0, 0, 1, 1);
            return performance.now() - began;
        };
        const once = () => { const empty = band(-2 * BAND); let sum = 0; for (const at of [0.25, 0.5, 0.75]) sum += Math.max(0, band(at * high) - empty); return empty + sum / 3 * high / BAND; };
        band(high / 2); // the first one also gets the picture ready
        const ms = once();
        return ms > MOST_MS ? Math.min(ms, once()) : ms; // something else may have held the page up
    }

    // A picture of any size, drawn once on a canvas. An SVG is only ever shown as a picture, so nothing inside it runs or loads.
    async function draw(url, longest) {
        const image = await loaded(url);
        const wide = image.naturalWidth || 1, high = image.naturalHeight || 1, k = longest ? longest / Math.max(wide, high) : Math.min(1, SHARP / Math.max(wide, high));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(wide * k));
        canvas.height = Math.max(1, Math.round(high * k));
        if (longest && drawingMs(image, canvas.width, canvas.height) > MOST_MS) throw inWords(TOO_HARD);
        const c = canvas.getContext('2d', { willReadFrequently: true });
        c.imageSmoothingQuality = 'high';
        c.drawImage(image, 0, 0, canvas.width, canvas.height);
        return canvas;
    }

    // An SVG can be tiny and still ask for a billion dots of work, by copying copies or by laying effects over effects. Drawing it cannot be
    // stopped once begun, so its work is counted first, without drawing: one for each thing, and more for each effect over the whole picture.
    const MOST_WORK = 250000, SHEET = 2000, MOST_NUMBERS = 100000, MOST_LETTERS = 3000000;
    const TOO_HARD = 'This SVG is too complicated to draw here. Save the logo as PNG.';
    const KEPT = /^(fill|stroke|marker(-start|-mid|-end)?)$/; // what is inside takes these over, so they count for every thing inside
    const UNSEEN = /^(defs|symbol|mask|clipPath|pattern|marker|filter|linearGradient|radialGradient|style|metadata)$/; // drawn only where something points to them
    const SLOW = { feTurbulence: 10, feConvolveMatrix: 10, feMorphology: 15, feDiffuseLighting: 5, feSpecularLighting: 5 };

    function workOf(root) {
        const all = [...root.querySelectorAll('*'), root], ids = new Map(), said = new Map(all.map(e => [e, []])), known = new Map(), open = new Set();
        for (const e of all) if (e.id && !ids.has(e.id)) ids.set(e.id, e);
        const tooMuch = () => { throw inWords(TOO_HARD); };
        let numbers = 0;
        for (const e of all) for (const list of [e.getAttribute('d'), e.getAttribute('points')]) if (list && (numbers += list.match(/[\d.]+/g)?.length ?? 0) > MOST_NUMBERS) tooMuch();
        const lines = text => text.split(';').map(l => [l.slice(0, l.indexOf(':')).trim().toLowerCase(), l.slice(l.indexOf(':') + 1)]);

        // Its own style rules, read by the browser. A rule of a kind that a logo has no need of is not followed: the file is refused.
        const rules = list => { for (const r of list) {
            if (r.type === 4 || r.type === 12) rules(r.cssRules); // for a kind of screen, or a kind of browser
            else if (r.type === 1) {
                if (r.cssRules?.length || /:(has|is|where|not|nth)/i.test(r.selectorText) || (looks += all.length) > 4 * MOST_WORK) tooMuch();
                const own = lines(r.style.cssText);
                for (const e of [...root.querySelectorAll(r.selectorText), ...root.matches(r.selectorText) ? [root] : []]) said.get(e).push(...own);
            } else if (/url\(|(mask|filter|clip-path)\s*:/i.test(r.cssText.replace(/^@(font-face|import|namespace)[\s\S]*/i, ''))) tooMuch();
        } };
        let looks = 0;
        for (const style of root.querySelectorAll('style')) { const sheet = new CSSStyleSheet(); sheet.replaceSync(style.textContent); rules(sheet.cssRules); }

        function count(e) {
            if (known.has(e)) return known.get(e);
            if (open.has(e)) tooMuch(); // it holds itself
            open.add(e);
            let inside = 1, taken = 1, over = 0;
            const to = id => ids.has(id) ? count(ids.get(id)) : 0;
            for (const c of e.children) if (!UNSEEN.test(c.localName)) inside += count(c);
            const link = e.localName === 'a' ? '' : e.getAttribute('href') ?? e.getAttributeNS('http://www.w3.org/1999/xlink', 'href') ?? '';
            if (link.trim().startsWith('#')) inside += to(link.trim().slice(1));
            for (const [name, value] of [...[...e.attributes].map(a => [a.localName.toLowerCase(), a.value]), ...lines(e.getAttribute('style') ?? ''), ...said.get(e)]) {
                if (/^(--|all$)/.test(name) && /url\(|inherit/i.test(value) || /^(mask|filter|clip-path)/.test(name) && /inherit|var\(/i.test(value)) tooMuch();
                const parts = [...value.matchAll(/url\(\s*["']?#([^"')]+)["']?\s*\)/g)].reduce((n, [, id]) => n + to(id), 0);
                if (KEPT.test(name)) taken += parts * (name.startsWith('marker') ? 1 + (`${e.getAttribute('d') ?? ''} ${e.getAttribute('points') ?? ''}`.match(/[\d.]+/g)?.length ?? 0) : 1);
                else over += parts;
                if (/^(mask|filter|mix-blend-mode)/.test(name) && !/^\s*(none|normal)?\s*$/.test(value) || name === 'opacity' && e.children.length && +value < 1) over += SHEET;
                if (name === 'stroke-dasharray' && /[1-9]/.test(value)) taken += SHEET / 4;
            }
            if (/^fe[A-Z]/.test(e.localName)) over += SHEET * (SLOW[e.localName] ?? 1);
            const work = inside * taken + over;
            if (!(work <= MOST_WORK)) tooMuch();
            open.delete(e);
            known.set(e, work);
            return work;
        }
        return count(root);
    }

    // An SVG that names no size gets the one of its own view, for browsers that would draw it as nothing. Read as data, never put in a page.
    // One that would not show as it was meant to is refused in words.
    async function sized(svg) {
        if (svg.replace(/data:[^"')]+/g, '').length > MOST_LETTERS) throw inWords(TOO_HARD); // only reading it would hold the page up; pictures inside it do not count
        const doc = new DOMParser().parseFromString(svg, 'image/svg+xml'), root = doc.documentElement;
        if (root.nodeName !== 'svg' || doc.querySelector('parsererror')) throw new Error('not an SVG');
        if (doc.querySelector('foreignObject')) throw inWords('This SVG has a web page inside it, which a picture cannot show. Save the logo as PNG.');
        for (const e of doc.querySelectorAll('image, feImage, use')) {
            const link = e.getAttribute('href') ?? e.getAttributeNS('http://www.w3.org/1999/xlink', 'href') ?? '';
            if (/^data:(?!image\/(png|jpe?g|webp|gif)[;,])/i.test(link.trim())) throw inWords('This SVG has another drawing inside it. Save the logo as PNG.');
            if (link && !/^(#|data:)/.test(link.trim())) throw inWords('This SVG shows a picture that is not in the file. Save the logo with its pictures inside, or as PNG.');
        }
        for (const e of doc.querySelectorAll('animate, animateTransform, animateMotion, set, script')) e.remove(); // a logo is one still picture
        workOf(root);
        const view = (root.getAttribute('viewBox') ?? '').trim().split(/[\s,]+/).map(Number);
        if (view.length === 4 && view[2] > 0 && view[3] > 0) { root.setAttribute('width', view[2]); root.setAttribute('height', view[3]); }
        return new Blob([new XMLSerializer().serializeToString(root)], { type: 'image/svg+xml' });
    }

    const inWords = words => Object.assign(new Error(words), { inWords: true });

    const isSvg = (type, name) => type === 'image/svg+xml' || /\.svg$/i.test(name);

    async function fromBlob(blob, name = '') {
        const svg = isSvg(blob.type, name), damaged = () => { throw inWords('That picture is damaged, or a part of the file is missing. Save or send it again.'); };
        // An image element shows half of a file that was cut off on its way; createImageBitmap refuses it.
        // A small file can hold a picture of a billion dots, so how large it says it is comes first.
        const url = URL.createObjectURL(svg ? await sized(await blob.text()) : blob);
        try {
            if (!svg) {
                const { naturalWidth: wide, naturalHeight: high } = await loaded(url).catch(damaged);
                if (wide * high > MOST_DOTS) throw inWords(`That picture is too large: ${wide} by ${high} dots. Save it smaller, 4000 dots wide is plenty.`);
                await createImageBitmap(blob).then(b => b.close(), damaged);
            }
            return await draw(url, svg ? SHARP : 0); } finally { URL.revokeObjectURL(url); }
    }

    function inkOf(canvas) { // the box of everything that is not see-through, or nothing
        const { width: w, height: h } = canvas, d = canvas.getContext('2d').getImageData(0, 0, w, h).data;
        let l = w, t = h, r = -1, b = -1;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[4 * (y * w + x) + 3] > 16) { if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > b) b = y; }
        return r < 0 ? null : { x: l, y: t, w: r - l + 1, h: b - t + 1 };
    }

    function part(canvas, { x, y, w, h }) {
        const out = document.createElement('canvas');
        out.width = w; out.height = h;
        out.getContext('2d', { willReadFrequently: true }).drawImage(canvas, -x, -y);
        return out;
    }

    // A logo on a plain white or black sheet, as most JPG files are, loses the sheet. A sheet in a color is a part of the logo: it stays.
    // how: "all" takes the sheet's color out everywhere, "around" only from the outside in, "keep" leaves the picture as it is.
    // Nothing given: all, but around for a solid badge, whose white letters are its own.
    const gap = (d, i, s) => Math.max(Math.abs(d[4 * i] - s[0]), Math.abs(d[4 * i + 1] - s[1]), Math.abs(d[4 * i + 2] - s[2]));
    const LIKE = 28; // this near to the sheet's color is the sheet

    function sheetOf(d, w, h) {
        const corners = [0, w - 1, (h - 1) * w, h * w - 1], s = [...d.subarray(0, 3)];
        if (corners.some(i => d[4 * i + 3] < 250 || gap(d, i, s) > 12)) return null;
        return s;
    }

    // White or black paper is taken out by itself; a sheet in a color can be the logo's own tile, so it stays until the person says otherwise.
    const isPaper = s => Math.max(...s) - Math.min(...s) <= 16 && (Math.min(...s) > 225 || Math.max(...s) < 24);

    // Every dot that is joined to one of the first ones, side by side, marked in seen.
    function spread(w, h, dots, seen, joined) {
        for (const i of dots) seen[i] = 1;
        for (let n = 0; n < dots.length; n++) {
            const i = dots[n], x = i % w;
            for (const j of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (j >= 0 && j < w * h && !seen[j] && joined(i, j)) { seen[j] = 1; dots.push(j); }
        }
        return dots;
    }

    function outside(d, w, h, sheet) { // 1 for every dot of the sheet that is reached from the picture's edge
        const out = new Uint8Array(w * h), rim = [], like = i => gap(d, i, sheet) <= LIKE;
        for (let i = 0; i < w * h; i = i % w === 0 && i >= w && i < w * (h - 1) && w > 1 ? i + w - 1 : i + 1) if (like(i)) rim.push(i);
        spread(w, h, rim, out, (_, j) => like(j));
        return out;
    }

    function smaller(canvas, longest) { // a small copy to look at, and its dots
        const k = Math.min(1, longest / Math.max(canvas.width, canvas.height)), small = document.createElement('canvas');
        small.width = Math.max(1, Math.round(canvas.width * k)); small.height = Math.max(1, Math.round(canvas.height * k));
        const c = small.getContext('2d', { willReadFrequently: true });
        c.drawImage(canvas, 0, 0, small.width, small.height);
        return { small, k, w: small.width, h: small.height, d: c.getImageData(0, 0, small.width, small.height).data };
    }

    function isBadge(canvas, sheet) { // one mostly solid piece that fills most of the logo's own box
        const { w, h, d } = smaller(canvas, 256), seen = outside(d, w, h, sheet), logo = [];
        for (let i = 0; i < w * h; i++) if (!seen[i]) logo.push(i);
        if (!logo.length) return false;
        const xs = logo.map(i => i % w), low = a => a.reduce((p, q) => Math.min(p, q)), high = a => a.reduce((p, q) => Math.max(p, q));
        const box = (high(xs) - low(xs) + 1) * (Math.floor(logo.at(-1) / w) - Math.floor(logo[0] / w) + 1);
        let largest = [];
        for (const s of logo) if (!seen[s]) { const piece = spread(w, h, [s], seen, () => true); if (piece.length > largest.length) largest = piece; }
        return largest.length > 0.5 * box && largest.filter(i => gap(d, i, sheet) > LIKE).length > 0.5 * largest.length;
    }

    function liftOffSheet(canvas, how) {
        const { width: w, height: h } = canvas, c = canvas.getContext('2d'), picture = c.getImageData(0, 0, w, h), d = picture.data, sheet = sheetOf(d, w, h);
        if (!sheet) return null;
        how ??= !isPaper(sheet) ? 'keep' : isBadge(canvas, sheet) ? 'around' : 'all';
        if (how === 'keep') return how;
        canvas.night = Math.max(...sheet) < 24; // what is as dark as black paper goes with it
        const off = outside(d, w, h, sheet), from = d.slice();
        if (how === 'all') for (let i = 0; i < w * h; i++) if (gap(d, i, sheet) <= LIKE) off[i] = 1;
        for (let i = 0; i < w * h; i++) {
            const x = i % w, y = (i - x) / w;
            if (off[i]) { d[4 * i + 3] = 0; continue; }
            if (!(x && off[i - 1] || x < w - 1 && off[i + 1] || y && off[i - w] || y < h - 1 && off[i + w])) continue;
            // A dot on the logo's edge is part ink, part sheet: it takes the ink's color from beside it and is as see-through as it was sheet.
            let ink = i, far = gap(from, i, sheet);
            const own = far;
            for (let v = Math.max(0, y - 2); v <= Math.min(h - 1, y + 2); v++) for (let u = Math.max(0, x - 2); u <= Math.min(w - 1, x + 2); u++) {
                const g = gap(from, v * w + u, sheet);
                if (g > far) { far = g; ink = v * w + u; }
            }
            for (const k of [0, 1, 2]) d[4 * i + k] = from[4 * ink + k];
            d[4 * i + 3] = Math.round(255 * own / far);
        }
        c.putImageData(picture, 0, 0);
        return how;
    }

    // A file a person chose. Any trouble is one plain sentence.
    async function read(file, what = 'logo', how) {
        if (file.size > LARGEST_FILE) throw new Error(`That file is too big. A ${what} can be at most 20 MB.`);
        if (!/^image\/(svg\+xml|png|jpeg|webp|gif)$/.test(file.type) && !/\.(svg|png|jpe?g|webp|gif)$/i.test(file.name)) throw new Error('That is not a picture. Choose an SVG, PNG, JPG or WebP file.');
        let canvas, sheet;
        try { /*as a picture*/ canvas = await fromBlob(file, file.name); sheet = liftOffSheet(canvas, how); } catch (error) { throw error.inWords ? error : new Error('That picture could not be opened. Try saving it again as PNG or SVG.'); }
        const ink = inkOf(canvas);
        if (!ink) throw new Error(sheet ? `The ${what} has nearly the same color as its background, so it cannot be told from it. Save it as SVG or PNG without a background.` : 'That picture is empty.');
        return Object.assign(part(canvas, ink), { sheet, night: !!canvas.night, letters: isSvg(file.type, file.name) && /<(\w+:)?text[\s>]/.test(await file.text()) }); // what was done about the sheet, if there was one
    }

    // The separate pieces of a logo, largest first, for a brand that brings no shapes of its own. A logo of hairlines has none: it is its own shape.
    function piecesOf(logo, most = 6) {
        const { small, k, w, h, d } = smaller(logo, 256), owner = new Uint8Array(w * h), found = [];
        const ink = i => d[4 * i + 3] > 100, joined = (i, j) => ink(j) && Math.abs(d[4 * i] - d[4 * j]) + Math.abs(d[4 * i + 1] - d[4 * j + 1]) + Math.abs(d[4 * i + 2] - d[4 * j + 2]) < 60;
        for (let s = 0; s < w * h; s++) if (!owner[s] && ink(s)) found.push(spread(w, h, [s], owner, joined));
        const large = found.filter(p => p.length > w * h * 0.004);
        if (!large.length) return [small];
        return large.sort((a, b) => b.length - a.length).slice(0, most).map(dots => {
            // The piece is cut from the sharp logo with a soft-edged mask of its own dots.
            const mask = document.createElement('canvas');
            mask.width = w; mask.height = h;
            const m = mask.getContext('2d'), picture = m.createImageData(w, h), mine = new Set(dots);
            for (const i of dots) for (const j of [i, i - 1, i + 1, i - w, i + w]) if (mine.has(j) || !owner[j]) picture.data[4 * j + 3] = 255;
            m.putImageData(picture, 0, 0);
            const xs = dots.map(i => i % w), ys = dots.map(i => Math.floor(i / w)), low = a => a.reduce((p, q) => Math.min(p, q)), high = a => a.reduce((p, q) => Math.max(p, q));
            const box = { x: Math.max(0, low(xs) - 1) / k, y: Math.max(0, low(ys) - 1) / k }, size = { w: (high(xs) - low(xs) + 3) / k, h: (high(ys) - low(ys) + 3) / k };
            const fit = Math.min(1, 256 / Math.max(size.w, size.h)), out = document.createElement('canvas');
            out.width = Math.max(1, Math.round(size.w * fit)); out.height = Math.max(1, Math.round(size.h * fit));
            const o = out.getContext('2d');
            o.setTransform(fit, 0, 0, fit, -box.x * fit, -box.y * fit);
            o.drawImage(mask, 0, 0, logo.width, logo.height);
            o.globalCompositeOperation = 'source-in';
            o.drawImage(logo, 0, 0);
            return Object.assign(out, { cut: true });
        });
    }

    // A checked brand with its pictures drawn: {name, colors, ..., logo, shapes} with canvases in place of the files.
    async function open(brand, folder = '') {
        const faults = check(brand);
        if (faults.length) throw Object.assign(new Error(faults[0]), { faults });
        const load = async p => {
            const answer = await fetch(INSIDE.test(p) ? p : folder + p);
            if (!answer.ok) throw new Error('missing');
            return fromBlob(await answer.blob(), p);
        };
        try {
            const logo = await load(brand.logo), shapes = brand.shapes?.length ? await Promise.all(brand.shapes.map(load)) : piecesOf(logo);
            if (!inkOf(logo)) throw new Error('empty');
            return { logoSize: 0.5, shapeSize: 0.09, feel: 'lively', ...brand, logo, shapes };
        } catch { throw new Error('A picture of this brand could not be opened.'); }
    }

    // One brand is kept on this device, in the browser's own store. It goes nowhere else.
    const { get, set, del, createStore } = idbKeyval;
    let store;
    const own = () => store ??= createStore('fluid-brand', 'brand');
    return {
        check, open, read, piecesOf,
        keep: async brand => set('own', brand, own()),
        kept: async () => get('own', own()),
        forget: async () => del('own', own()),
    };
})();
