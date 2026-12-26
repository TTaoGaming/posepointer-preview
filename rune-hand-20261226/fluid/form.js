/* global document, window */
/* global bitmapSdf */
// One standard form for every logo, drawing, letter or word. Whatever a person gives becomes the same few things, and every effect in
// effects/ reads only these, so any logo works with any effect:
//   picture  the logo in its own colors on a see-through sheet, with a free margin round it
//   field    for every dot of that sheet: how far it is from the edge (more than 0 inside), which way out is, and how full it is
//   facts    its kind, how thick its strokes are, whether it is one color, and what to tell the person about it
// It knows nothing about paint, hands or the page, so the same form can carry a letter to trace or a shape to fill in another app.
window.logoForm = (() => {
    const DOTS = 420000, MARGIN = 0.3, HAIR = 0.009; // about how many dots the field has; the margin and the thinnest half stroke as shares of the logo's shorter side

    const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
    const pen = c => { const p = c.getContext('2d', { willReadFrequently: true }); p.imageSmoothingQuality = 'high'; return p; };

    const fonts = new Map();
    // letters: {file, weight, tight} of settings.json. A letter that the file does not have comes from the device's own font.
    function font(name, { file, weight }) {
        if (!fonts.has(name)) fonts.set(name, new window.FontFace('logo ' + name, `url(letters/${file})`, { weight: String(weight) }).load().then(f => { document.fonts.add(f); }, () => {}));
        return fonts.get(name);
    }

    async function write(text, name, its, ink = '#ffffff') {
        await font(name, its);
        const size = 240, lines = text.split('\n'), high = size * (lines.length > 1 ? its.line ?? 0.98 : 1), c = sheet(1, 1);
        const set = p => Object.assign(p, { font: `${its.weight} ${size}px "logo ${name}", system-ui, "Segoe UI", Roboto, sans-serif`, letterSpacing: `${(its.tight ?? 0) * size}px`, textAlign: 'left', textBaseline: 'alphabetic', fillStyle: ink });
        const wide = lines.map(l => set(pen(c)).measureText(l).width);
        c.width = Math.ceil(Math.max(...wide)) + size; c.height = Math.ceil(high * lines.length + size);
        const p = set(pen(c));
        lines.forEach((l, i) => p.fillText(l, (c.width - wide[i]) / 2, size * 1.1 + i * high));
        return cut(c);
    }

    function cut(c) { // to the box of its own ink
        const { width: w, height: h } = c, d = pen(c).getImageData(0, 0, w, h).data;
        let l = w, t = h, r = -1, b = -1;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[4 * (y * w + x) + 3] > 12) { if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > b) b = y; }
        if (r < 0) return null;
        const out = sheet(r - l + 1, b - t + 1);
        pen(out).drawImage(c, -l, -t);
        return out;
    }

    const linear = v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    const light = (r, g, b) => 0.2126 * linear(r / 255) + 0.7152 * linear(g / 255) + 0.0722 * linear(b / 255);

    // What its colors are like: the mean one, whether that is all there is, and how light each part is.
    function colorsOf(d, count) {
        let n = 0, full = 0;
        const sum = [0, 0, 0], lights = [];
        for (let i = 0; i < count; i++) if (d[4 * i + 3] > 200) { n++; for (let k = 0; k < 3; k++) sum[k] += d[4 * i + k]; }
        const mean = sum.map(v => v / Math.max(1, n)), seen = new Set();
        let far = 0;
        for (let i = 0; i < count; i++) {
            if (d[4 * i + 3] > 40) full++;
            if (d[4 * i + 3] <= 200) continue;
            const c = [d[4 * i], d[4 * i + 1], d[4 * i + 2]];
            if (Math.max(...c.map((v, k) => Math.abs(v - mean[k]))) > 40) far++;
            seen.add((c[0] >> 4) << 8 | (c[1] >> 4) << 4 | c[2] >> 4);
            if (i % 7 === 0) lights.push(light(...c));
        }
        return { mean, one: far < 0.04 * n, many: seen.size, solid: full / count, lights };
    }

    // How many of its parts can hardly be told from a ground of this color: 0 none, 1 all.
    const lost = (facts, ground) => {
        const g = light(...ground);
        return facts.lights.filter(l => (Math.max(l, g) + 0.05) / (Math.min(l, g) + 0.05) < 2).length / Math.max(1, facts.lights.length);
    };

    function blur(a, w, h, r) { // twice a box, which is close to a soft round one
        const out = new Float32Array(a.length), n = 2 * r + 1;
        for (let pass = 0; pass < 2; pass++) {
            for (let y = 0; y < h; y++) { let s = 0; for (let x = -r; x <= r; x++) s += a[y * w + Math.min(w - 1, Math.max(0, x))]; for (let x = 0; x < w; x++) { out[y * w + x] = s / n; s += a[y * w + Math.min(w - 1, x + r + 1)] - a[y * w + Math.max(0, x - r)]; } }
            for (let x = 0; x < w; x++) { let s = 0; for (let y = -r; y <= r; y++) s += out[Math.min(h - 1, Math.max(0, y)) * w + x]; for (let y = 0; y < h; y++) { a[y * w + x] = s / n; s += out[Math.min(h - 1, y + r + 1) * w + x] - out[Math.max(0, y - r) * w + x]; } }
        }
        return a;
    }

    const bevel = (far, wide) => far.map(v => { const t = Math.min(1, Math.max(0, v / wide)); return Math.sqrt(1 - (1 - t) ** 2) * wide; });

    // The logo as if it were blown up like a balloon: the height that solves a skin pulled up evenly and held at the edge (Poisson's equation,
    // by over-relaxation, first on a coarse grid). Across a straight stroke it is half a circle, and it has no seams where strokes meet.
    function pillow(far, w, h, stroke) {
        const relax = (u, on, w, h, rounds, pull) => {
            const over = 2 / (1 + Math.PI / Math.max(4, 2.2 * stroke / pull)), force = pull * pull;
            for (let n = 0; n < rounds; n++) for (let y = 1; y < h - 1; y++) for (let i = y * w + 1; i < y * w + w - 1; i++) if (on[i]) u[i] += over * ((u[i - 1] + u[i + 1] + u[i - w] + u[i + w] + force) / 4 - u[i]);
            return u;
        };
        const step = Math.max(1, Math.min(4, Math.floor(stroke / 5))), cw = Math.ceil(w / step), ch = Math.ceil(h / step), inC = new Uint8Array(cw * ch), inF = new Uint8Array(w * h);
        for (let i = 0; i < w * h; i++) inF[i] = far[i] > 0 ? 1 : 0;
        for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) inC[y * cw + x] = inF[Math.min(h - 1, y * step + (step >> 1)) * w + Math.min(w - 1, x * step + (step >> 1))];
        const coarse = relax(new Float32Array(cw * ch), inC, cw, ch, 90, step), fine = new Float32Array(w * h);
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (inF[y * w + x]) {
            const fx = Math.max(0, Math.min(cw - 1.001, (x + 0.5) / step - 0.5)), fy = Math.max(0, Math.min(ch - 1.001, (y + 0.5) / step - 0.5)), a = fx | 0, b = fy | 0, s = fx - a, t = fy - b, i = b * cw + a;
            fine[y * w + x] = (coarse[i] * (1 - s) + (coarse[i + 1] ?? 0) * s) * (1 - t) + ((coarse[i + cw] ?? 0) * (1 - s) + (coarse[i + cw + 1] ?? 0) * s) * t;
        }
        if (step > 1) relax(fine, inF, w, h, 24, 1);
        return fine.map(v => Math.sqrt(Math.max(0, 2 * v)));
    }

    // A soft edge, from a small picture made large or from a shadow, as a clean one: each dot is as full as its own slope says.
    function clean(full, w, h) {
        return full.map((v, i) => {
            const x = i % w, y = (i - x) / w, slope = Math.hypot((x < w - 1 ? full[i + 1] : v) - (x ? full[i - 1] : v), (y < h - 1 ? full[i + w] : v) - (y ? full[i - w] : v)) / 2;
            return Math.min(1, Math.max(0, (v - 0.5) / Math.max(slope, 0.004) + 0.5));
        });
    }
    const SMALL = 700; // a drawing with fewer dots than this is redrawn larger, with a clean edge in place of a blurred one
    function larger(canvas) {
        const k = 1000 / Math.max(canvas.width, canvas.height), edge = 2, out = sheet(canvas.width * k + 2 * edge, canvas.height * k + 2 * edge), p = pen(out), { width: w, height: h } = out;
        p.drawImage(canvas, edge, edge, w - 2 * edge, h - 2 * edge);
        const all = p.getImageData(0, 0, w, h), full = clean(Float32Array.from({ length: w * h }, (_, i) => all.data[4 * i + 3] / 255), w, h);
        for (let i = 0; i < w * h; i++) all.data[4 * i + 3] = 255 * full[i];
        p.putImageData(all, 0, 0);
        return Object.assign(cut(out) ?? canvas, { rim: (canvas.rim ?? 0) * k });
    }

    // canvas: the logo cut to its own ink. kind: 'words' or 'drawing' as the person gave it; a photo is found out here.
    function shape(canvas, kind, thicker = false, was = Math.max(canvas.width, canvas.height)) {
        const small = Math.min(canvas.width, canvas.height), long = Math.max(canvas.width, canvas.height), margin = Math.max(MARGIN * small, 0.04 * long);
        const wide = canvas.width + 2 * margin, high = canvas.height + 2 * margin, k = Math.min(Math.sqrt(DOTS / wide / high), 2400 / Math.max(wide, high));
        const w = Math.max(8, Math.round(wide * k)), h = Math.max(8, Math.round(high * k)), c = sheet(w, h), p = pen(c);
        p.drawImage(canvas, margin * k, margin * k, canvas.width * k, canvas.height * k);
        const d = p.getImageData(0, 0, w, h).data, full = new Float32Array(w * h), inner = sheet(canvas.width * k, canvas.height * k);
        pen(inner).drawImage(canvas, 0, 0, inner.width, inner.height);
        const facts = colorsOf(pen(inner).getImageData(0, 0, inner.width, inner.height).data, inner.width * inner.height);
        for (let i = 0; i < w * h; i++) full[i] = d[4 * i + 3] / 255;
        if (kind === 'drawing' && facts.solid > 0.97 && facts.many > 90) kind = 'photo';
        if (kind === 'drawing' && was < SMALL && Math.max(canvas.width, canvas.height) === was) return shape(larger(canvas), kind, thicker, was);
        // The distance comes back as 0..1 for a reach on both sides of the edge; here it is dots of the field again.
        const reach = Math.ceil(Math.max(margin * k, small * k)) * 2, raw = bitmapSdf(clean(full, w, h), { width: w, height: h, stride: 1, cutoff: 0.5, radius: reach });
        const far = raw.map(v => (v - 0.5) * reach);
        let area = 0, edge = 0;
        for (const v of far) { if (v > 0) area++; if (Math.abs(v) < 0.5) edge++; }
        const half = area / Math.max(1, edge), least = HAIR * small * k * 2, thin = kind === 'photo' || thicker ? 0 : Math.max(0, least - half);
        if (thin > 0.2) return shape(thickened(canvas, thin / k), kind, true, was); // hairlines are made as thick as can be seen from afar
        const field = new Float32Array(4 * w * h), slab = 0.16 * small * k, stroke = Math.min(slab, Math.max(1, half)), dome = half > slab ? bevel(far, slab) : pillow(far, w, h, stroke); // a large plain face gets a sloped rim, everything else is round
        blur(dome, w, h, Math.max(1, Math.round(stroke * 0.09)));
        const near = blur(far.slice(), w, h, 2), smooth = blur(far.slice(), w, h, 1), at = (a, x, y) => a[Math.min(h - 1, Math.max(0, y)) * w + Math.min(w - 1, Math.max(0, x))];
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
            const i = y * w + x, o = 4 * ((h - 1 - y) * w + x), hill = far[i] > 0 ? dome : near; // upside down, as pictures lie on the graphics chip
            field[o] = smooth[i] / h;
            field[o + 1] = (at(hill, x - 1, y) - at(hill, x + 1, y)) / 2; // which way out is
            field[o + 2] = (at(hill, x, y + 1) - at(hill, x, y - 1)) / 2;
            field[o + 3] = full[i];
        }
        return { picture: canvas, kind, ratio: wide / high, margin: margin / high, wide: canvas.width / wide, high: canvas.height / high, field: { data: field, width: w, height: h }, stroke: stroke / h, facts, tells: tells(kind, thicker, was) };
    }

    function tells(kind, thicker, dots) { // what a person should know about what they gave, in plain words
        const said = [];
        if (kind === 'photo') said.push('This is a photo without a clean outline, so it is shown as a picture. A logo on a plain or see-through background looks better.');
        if (thicker) said.push('The thin lines are drawn a little thicker, so that they can be seen from afar.');
        if (kind !== 'words' && dots < 300) said.push('This picture is small. On a large screen an SVG or a larger picture is sharper.');
        return said;
    }

    // The same logo in one plain color: for one that would be lost on its ground, or for a person who wants it so.
    function inked(canvas, color) {
        const out = sheet(canvas.width, canvas.height), p = pen(out);
        p.drawImage(canvas, 0, 0);
        Object.assign(p, { globalCompositeOperation: 'source-in', fillStyle: color });
        p.fillRect(0, 0, out.width, out.height);
        return out;
    }

    function around(canvas, r, under) { // the logo, r dots larger on every side
        const edge = Math.ceil(r), out = sheet(canvas.width + 2 * edge, canvas.height + 2 * edge), p = pen(out);
        for (let i = 0; i < 32; i++) p.drawImage(under, edge + r * Math.cos(i * Math.PI / 16), edge + r * Math.sin(i * Math.PI / 16));
        p.drawImage(canvas, edge, edge);
        return out;
    }
    const thickened = (canvas, r) => Object.assign(around(canvas, r, canvas), { rim: r });
    // The logo with a thin rim round all of it, for one whose colors would partly be lost on its ground.
    const rimOf = canvas => Math.max(2, Math.round(Math.min(canvas.width, canvas.height) * 0.02));
    const rimmed = (canvas, color) => Object.assign(around(canvas, rimOf(canvas), inked(canvas, color)), { rim: rimOf(canvas) + (canvas.rim ?? 0) });

    // The standard form that shows on this ground ({ground: '#RRGGBB', light}). Words come in the ground's ink; a drawing keeps its own colors,
    // but one that would be lost is inked anew if it has one color, and gets a rim if it has more.
    const inkOn = its => its.light ? '#14181f' : '#ffffff';
    function on(canvas, kind, its) {
        if (!canvas) return null;
        const ink = inkOn(its), ground = [1, 3, 5].map(i => parseInt(its.ground.slice(i, i + 2), 16));
        let form = shape(canvas, kind);
        if (form.kind === 'drawing' && lost(form.facts, ground) > 0.1) form = shape(form.facts.one ? inked(canvas, ink) : rimmed(canvas, ink), kind);
        const { one, mean } = form.facts;
        // Plain: the ground's own ink, for which an effect picks its own material. A logo in one color of its own keeps that color.
        return Object.assign(form, { plain: one && Math.max(...mean) - Math.min(...mean) < 24, rim: form.picture.rim ?? 0 });
    }

    return { write, shape, cut, inkOn, on };
})();
