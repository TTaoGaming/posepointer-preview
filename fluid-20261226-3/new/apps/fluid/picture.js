/* global Image, document, window */
/* global logoForm */
// A logo or a drawing stands in the paint, not only words. form.js makes the shape of it, and what a drawing needs beside that is here. On the paint's page it also opens
// the picture that logo.html kept.
(() => {
    const { sheet, pen, clean, around } = logoForm.tools;
    const linear = v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    const light = (r, g, b) => 0.2126 * linear(r / 255) + 0.7152 * linear(g / 255) + 0.0722 * linear(b / 255);

    // How many of its parts can hardly be told from a ground of this color: 0 none, 1 all.
    const lost = (lights, ground) => {
        const g = light(...ground);
        return lights.filter(l => (Math.max(l, g) + 0.05) / (Math.min(l, g) + 0.05) < 2).length / Math.max(1, lights.length);
    };

    const SMALL = 700; // a drawing with fewer dots than this is redrawn larger, with a clean edge in place of a blurred one
    function larger(canvas) {
        const k = 1000 / Math.max(canvas.width, canvas.height), edge = 2, out = sheet(canvas.width * k + 2 * edge, canvas.height * k + 2 * edge), p = pen(out), { width: w, height: h } = out;
        p.drawImage(canvas, edge, edge, w - 2 * edge, h - 2 * edge);
        const all = p.getImageData(0, 0, w, h), full = clean(Float32Array.from({ length: w * h }, (_, i) => all.data[4 * i + 3] / 255), w, h);
        for (let i = 0; i < w * h; i++) all.data[4 * i + 3] = 255 * full[i];
        p.putImageData(all, 0, 0);
        return Object.assign(logoForm.cut(out) ?? canvas, { rim: (canvas.rim ?? 0) * k });
    }

    // d: the dots of the drawing itself. A photo, which has no outline, is found out here.
    function look(canvas, d, was) {
        const count = d.length / 4, seen = new Set(), lights = [];
        let full = 0;
        for (let i = 0; i < count; i++) {
            if (d[4 * i + 3] > 40) full++;
            if (d[4 * i + 3] <= 200) continue;
            seen.add((d[4 * i] >> 4) << 8 | (d[4 * i + 1] >> 4) << 4 | d[4 * i + 2] >> 4);
            if (i % 7 === 0) lights.push(light(d[4 * i], d[4 * i + 1], d[4 * i + 2]));
        }
        if (full / count > 0.97 && seen.size > 90) return { kind: 'photo', asItIs: true, lights };
        return was < SMALL && Math.max(canvas.width, canvas.height) === was ? { canvas: larger(canvas) } : { lights };
    }

    // The same logo in one plain color: for one that would be lost on its ground.
    function inked(canvas, color) {
        const out = sheet(canvas.width, canvas.height), p = pen(out);
        p.drawImage(canvas, 0, 0);
        Object.assign(p, { globalCompositeOperation: 'source-in', fillStyle: color });
        p.fillRect(0, 0, out.width, out.height);
        return out;
    }
    // The logo with a thin rim round all of it, for one whose colors would partly be lost on its ground.
    const rimOf = canvas => Math.max(2, Math.round(Math.min(canvas.width, canvas.height) * 0.02));
    const rimmed = (canvas, color) => Object.assign(around(canvas, rimOf(canvas), inked(canvas, color)), { rim: rimOf(canvas) + (canvas.rim ?? 0) });

    // A drawing keeps its own colors, but one that would be lost is inked anew if it has one color, and gets a rim if it has more.
    function on(form, canvas, ink, ground) {
        if (form.kind !== 'photo' && lost(form.lights, ground) > 0.1) form = logoForm.shape(form.facts.one ? inked(canvas, ink) : rimmed(canvas, ink), 'drawing');
        return Object.assign(form, { tells: tells(form) });
    }

    function tells({ kind, thicker, dots }) { // what a person should know about what they gave, in plain words
        const said = [];
        if (kind === 'photo') said.push('This is a photo without a clean outline, so it is shown as a picture. A logo on a plain or see-through background looks better.');
        if (thicker) said.push('The thin lines are drawn a little thicker, so that they can be seen from afar.');
        if (dots < 300) said.push('This picture is small. On a large screen an SVG or a larger picture is sharper.');
        return said;
    }
    logoForm.kinds.set('drawing', { look, on });

    async function opened(url) {
        const image = new Image();
        image.src = url;
        await image.decode();
        const c = document.createElement('canvas');
        c.width = image.naturalWidth; c.height = image.naturalHeight;
        c.getContext('2d').drawImage(image, 0, 0);
        return c;
    }
    window.fluidLogo?.makers.set('picture', async ({ picture }, its) => logoForm.on(logoForm.cut(await opened(picture)), 'drawing', its));
})();
