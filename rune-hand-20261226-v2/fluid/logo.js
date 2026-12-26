/* global Image, document, matchMedia, parent, performance, window */
/* global canvas, ext, gl, config, dye, velocity, Program, baseVertexShader, blit, compileShader, createDoubleFBO, createFBO, copyProgram, getResolution, fluidSettings, idbKeyval, logoForm, logoEffects, step:writable, render:writable */
// Holds a logo over the stock app's paint and runs one effect on it. form.js turns whatever a person gave into one standard form; an effect
// (effects/) reads only that form. This part puts the form on the screen, and hands the effect the stock app's own Program, blit, flow and
// paint. script.js stays as it is. With no logo it costs nothing.
window.fluidLogo = (() => {
    const HEAD = `precision highp float; precision highp sampler2D; varying vec2 vUv;
        uniform sampler2D uForm, uPicture, uBehind; // uBehind: the finished picture of the paint, for an effect that says behind
        uniform vec4 uSheet, uInk;                   // where the form's sheet, and the logo's own picture in it, lie on the screen
        uniform vec2 uScreen;
        uniform vec3 uGround, uColors[3];
        uniform float uTime, uStroke, uLight, uPlain; // half a stroke in dots of the screen; 1 on a light ground; 1 for a logo of one color
        struct Logo { float far; vec2 way; float full; }; // dots to the edge, more than 0 inside; the slope outward; how full
        Logo logo (vec2 uv) {
            vec2 p = (uv - uSheet.xy) / uSheet.zw, q = clamp(p, 0.002, 0.998);
            vec4 f = texture2D(uForm, q);
            float beyond = length((p - q) * uSheet.zw * uScreen);
            return Logo(f.x * uSheet.w * uScreen.y - beyond, f.yz, beyond > 0.0 ? 0.0 : f.w);
        }
        vec4 picture (vec2 uv) { // its colors are already multiplied by how full it is
            vec2 p = (uv - uInk.xy) / uInk.zw;
            return p.x < 0.0 || p.y < 0.0 || p.x > 1.0 || p.y > 1.0 ? vec4(0.0) : texture2D(uPicture, p);
        }
        float inside (Logo l) { return smoothstep(-0.75, 0.75, l.far); }
        vec3 colorAt (float t) {
            t = fract(t) * 3.0;
            return t < 1.0 ? mix(uColors[0], uColors[1], smoothstep(0.0, 1.0, t)) : t < 2.0 ? mix(uColors[1], uColors[2], smoothstep(1.0, 2.0, t)) : mix(uColors[2], uColors[0], smoothstep(2.0, 3.0, t));
        }
        float hash (vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float cloud (vec2 p) {
            vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
            return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
        }
        // Nothing is ever darkened around a logo. Where its edge has nearly the color of the paint beside it, a thin line inside the edge parts
        // the two, in the paint's own color, deeper or lighter.
        vec3 edged (vec3 c, Logo l) {
            float unit = uScreen.y / 1080.0, wide = clamp(uStroke * 0.18, 2.0 * unit, 6.0 * unit);
            vec2 way = l.way / max(length(l.way), 0.2) / uScreen, along = vec2(-way.y, way.x) * 14.0 * unit, at = vUv + way * (max(l.far, 0.0) + 7.0 * unit);
            vec3 beside = (texture2D(uBehind, at).rgb * 2.0 + texture2D(uBehind, at + along).rgb + texture2D(uBehind, at - along).rgb + texture2D(uBehind, at + way * 12.0 * unit).rgb) / 5.0, off = abs(c - beside);
            float alike = 1.0 - smoothstep(0.1, 0.55, max(off.r, max(off.g, off.b))), line = 1.0 - smoothstep(wide * 0.3, wide, l.far);
            vec3 parts = dot(beside, vec3(0.3, 0.55, 0.15)) > 0.45 ? beside * beside * 0.42 : mix(beside, vec3(1.0), 0.55);
            return mix(c, parts, alike * line);
        }
        vec2 tall () { return vUv * vec2(uScreen.x / uScreen.y, 1.0); }
        `;
    const words = () => fluidSettings.logo, still = matchMedia('(prefers-reduced-motion: reduce)');
    let source = null, theme = null, size = 'medium', name = '', running = null, laid = null, known = null, behind = null, sheet = null, turn = 0, then = 0;

    const holder = (texture, more) => ({ texture, attach(id) { gl.activeTexture(gl.TEXTURE0 + id); gl.bindTexture(gl.TEXTURE_2D, texture); return id; }, drop: () => gl.deleteTexture(texture), ...more });
    function texture(fill, how = gl.LINEAR) {
        const t = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, t);
        for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, how], [gl.TEXTURE_MAG_FILTER, how], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
        fill();
        return t;
    }
    const pictureOf = c => holder(texture(() => {
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    }));
    const bits = new Float32Array(1), whole = new Uint32Array(bits.buffer);
    const half = v => { // numbers as the stock app's own pictures hold them, sixteen bits each
        bits[0] = v;
        const n = whole[0], sign = n >>> 16 & 0x8000, power = (n >>> 23 & 255) - 112;
        return power <= 0 ? sign : power > 30 ? sign | 0x7bff : sign | power << 10 | n >>> 13 & 1023;
    };
    const fieldOf = f => holder(texture(() => gl.texImage2D(gl.TEXTURE_2D, 0, ext.formatRGBA.internalFormat, f.width, f.height, 0, ext.formatRGBA.format, ext.halfFloatTexType, f.halves ??= Uint16Array.from(f.data, half)), ext.supportLinearFiltering ? gl.LINEAR : gl.NEAREST));

    function set(uniforms, values) {
        let unit = 0;
        for (const [key, value] of Object.entries(values)) {
            const at = uniforms[key] ?? uniforms[key + '[0]'];
            if (!at) continue; // this effect has no use for it
            if (value.attach) gl.uniform1i(at, value.attach(unit++));
            else if (Array.isArray(value)) (value.length === 9 ? gl.uniform3fv : gl[`uniform${value.length}fv`]).call(gl, at, value);
            else gl.uniform1f(at, value);
        }
    }

    const ROOM = 0.09; // of the screen's height
    function partOf({ width, height }) {
        const [x, y, w, t] = laid.sheet, side = ROOM * laid.H / laid.W, left = Math.max(0, Math.floor((x - side) * width)), under = Math.max(0, Math.floor((y - ROOM) * height));
        return [left, under, Math.min(width, Math.ceil((x + w + side) * width)) - left, Math.min(height, Math.ceil((y + t + ROOM) * height)) - under];
    }

    // What an effect may use, and all it may use.
    const programs = new Map();
    const h = {
        program(code) {
            if (!programs.has(code)) programs.set(code, new Program(baseVertexShader, compileShader(gl.FRAGMENT_SHADER, HEAD + code)));
            return programs.get(code);
        },
        // near: only the logo and a little room round it, which is all that most effects change
        draw(program, values, target = null, near = false) {
            if (!target && sheet) { target = sheet; if (!near) sheet.whole = true; }
            program.bind();
            set(program.uniforms, { uForm: laid.field, ...behind && { uBehind: behind }, uPicture: laid.picture, uSheet: laid.sheet, uInk: laid.ink, uScreen: [laid.W, laid.H], uGround: theme.ground, uColors: theme.colors, uTime: still.matches ? 0 : performance.now() / 1000 % 10000, uStroke: laid.stroke, uLight: +theme.light, uPlain: +laid.plain, ...values });
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
            if (target && target !== sheet) gl.disable(gl.BLEND);
            const part = near && partOf(target ?? canvas);
            if (part) { gl.enable(gl.SCISSOR_TEST); gl.scissor(...part); }
            blit(target);
            gl.disable(gl.SCISSOR_TEST);
            gl.disable(gl.BLEND);
            return part;
        },
        double(least) {
            const s = getResolution(Math.min(least, laid.W, laid.H)), d = createDoubleFBO(s.width, s.height, ext.formatRGBA.internalFormat, ext.formatRGBA.format, ext.halfFloatTexType, ext.supportLinearFiltering ? gl.LINEAR : gl.NEAREST);
            for (const f of [d.read, d.write]) { gl.bindFramebuffer(gl.FRAMEBUFFER, f.fbo); gl.clearBufferfv?.(gl.COLOR, 0, [0, 0, 0, 0]); } // clear as glass: the stock app starts its own sheets black
            return Object.assign(d, { drop() { for (const f of [d.read, d.write]) { gl.deleteFramebuffer(f.fbo); gl.deleteTexture(f.texture); } } });
        },
        change(what, program, values = {}) { // the flow or the paint of the stock app, by one step
            const both = what === 'flow' ? velocity : dye;
            const part = h.draw(program, { uWas: both.read, ...values }, both.write, 'drawBuffers' in gl);
            if (!part) { both.swap(); return; }
            both.read.attach(0); // blit left the changed one bound: its part goes back into the stock app's own
            gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, part[0], part[1], ...part);
        },
        get flow() { return velocity.read; },
        get flowDot() { return [velocity.texelSizeX, velocity.texelSizeY]; },
        get paint() { return dye.read; },
        get fades() { return config.DENSITY_DISSIPATION; },
        still,
    };

    function drop() {
        running?.drop?.();
        laid?.picture.drop();
        laid?.field.drop();
        behind?.drop();
        sheet?.drop();
        laid = running = behind = sheet = null;
        document.documentElement.style.removeProperty('--logo-foot');
    }

    // The small camera picture in the upper right corner, in the page's own dots. PosePointer says how large it is.
    const cameraRoom = () => ['--camera-w', '--camera-h'].map(name => parseFloat(document.documentElement.style.getPropertyValue(name)) || 0);
    // In the middle, as large as fits in its share of the screen, clear of PosePointer's bar along the lower edge and of the camera picture.
    function place() {
        drop();
        if (!source) return;
        const { width: W, height: H } = canvas, s = words(), much = s.sizes[size].size, ratio = source.picture.width / source.picture.height, bar = parent === window ? 0 : s.barRoom * H / canvas.clientHeight;
        const most = Math.min(Math.min(s.mostWide, much * (1 + 0.35 * Math.max(0, Math.log2(ratio)))) * W, Math.min(0.72, much * 1.2) * H * ratio);
        // Beside the camera picture or under it, whichever leaves it larger.
        const camera = cameraRoom(), [aside, above] = camera.map(px => px * H / canvas.clientHeight), fits = above ? Math.max((W - 2 * aside) * 0.97 / most, (H - bar - 2 * above) * ratio / most) : 1;
        const wide = Math.round(most * Math.max(0.3, Math.min(1, fits))), high = Math.max(1, Math.round(wide / ratio));
        const left = Math.round((W - wide) / 2), under = Math.round((H + bar - high) / 2), sharp = document.createElement('canvas');
        sharp.width = wide; sharp.height = high;
        const pen = sharp.getContext('2d');
        pen.imageSmoothingQuality = 'high';
        pen.drawImage(source.picture, 0, 0, wide, high);
        const w = wide / source.wide, t = high / source.high;
        laid = { W, H, camera: camera.join(), picture: pictureOf(sharp), field: fieldOf(source.field), ink: [left / W, under / H, wide / W, high / H], sheet: [(left - (w - wide) / 2) / W, (under - (t - high) / 2) / H, w / W, t / H], stroke: source.stroke * t, plain: source.plain };
        document.documentElement.style.setProperty('--logo-foot', `${100 * under / H}vh`);
        const effect = logoEffects.get(name);
        if (effect.behind) behind = holder(texture(() => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, W, H, 0, gl.RGB, gl.UNSIGNED_BYTE, null)));
        running = effect.make(h);
    }

    function sheetOf() {
        const made = createFBO(canvas.width, canvas.height, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, gl.NEAREST);
        return Object.assign(made, { age: 0, whole: false, drop() { gl.deleteFramebuffer(made.fbo); gl.deleteTexture(made.texture); } });
    }
    function lay() {
        copyProgram.bind();
        gl.uniform1i(copyProgram.uniforms.uTexture, sheet.attach(0));
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        if (!sheet.whole) { gl.enable(gl.SCISSOR_TEST); gl.scissor(...partOf(canvas)); }
        blit(null);
        gl.disable(gl.SCISSOR_TEST);
        gl.disable(gl.BLEND);
    }

    const stockStep = step, stockRender = render;
    step = dt => {
        stockStep(dt);
        if (!running) return;
        const now = performance.now(), real = Math.min(0.1, Math.max(dt, (now - then) / 1000)); // after a stop nothing jumps
        then = now;
        running.step?.({ dt, real });
    };
    render = target => {
        stockRender(target);
        if (target !== null || !source) return;
        if (laid?.W !== canvas.width || laid.H !== canvas.height || laid.camera !== cameraRoom().join()) place(); // the screen was turned or resized, or the camera picture came or went
        // On a slow computer the logo is worked out anew only in every few pictures, on a clear sheet of its own; that sheet is laid over the paint in
        // each picture. It stands still, so only the paint in its surface comes a little later.
        const every = config.LOGO_EVERY ?? 1;
        if (every > 1 && !sheet) sheet = sheetOf();
        if (every === 1 && sheet) { sheet.drop(); sheet = null; }
        if (sheet && sheet.age++ % every) return lay();
        if (behind) {
            gl.bindFramebuffer(gl.FRAMEBUFFER, null);
            behind.attach(0);
            gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 0, 0, canvas.width, canvas.height);
        }
        if (sheet) {
            gl.bindFramebuffer(gl.FRAMEBUFFER, sheet.fbo);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            sheet.whole = false;
        }
        running.show();
        if (sheet) lay();
    };

    async function own() { // {picture: a PNG in the file} or {words, letters}, kept by logo.html on this device
        const { createStore, get } = idbKeyval;
        return get('own', createStore('fluid-logo', 'logo'));
    }
    async function opened(url) {
        const image = new Image();
        image.src = url;
        await image.decode();
        const c = document.createElement('canvas');
        c.width = image.naturalWidth; c.height = image.naturalHeight;
        c.getContext('2d').drawImage(image, 0, 0);
        return c;
    }

    const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    async function formOf({ words: text, letters, picture }, its) {
        if (!text) return logoForm.on(logoForm.cut(await opened(picture)), 'drawing', its);
        const kinds = words().letters, kind = Object.hasOwn(kinds, letters) ? letters : words().startLetters;
        return logoForm.on(await logoForm.write(text, kind, kinds[kind], logoForm.inkOn(its)), 'words', its);
    }

    async function wear(next, its, look = {}) {
        const mine = ++turn; // a later choice wins
        let given = null, form = null;
        if (next === 'sample') given = { words: words().sample, letters: look.letters };
        if (next === 'own') given = await own().catch(() => null); // some browsers keep nothing
        if (given?.picture && !words().pictures) given = null; // a picture comes with the paid copy, also one from a data file
        if (next === 'link') given = { words: look.words, letters: look.letters }; // words from the address, for this visit
        // Working out a form holds the page up for a moment, and a hand that is holding a button would lose it: only for another logo or ground.
        const about = given && JSON.stringify([given, look.letters, its.ground, !!its.light]);
        if (given) form = about === known ? source : await formOf({ ...given, letters: look.letters ?? given.letters }, its).catch(() => null);
        if (mine !== turn) return;
        const before = [known, name, size].join();
        known = form && about;
        const colors = its.colors ?? its.swatch;
        theme = { light: !!its.light, ground: rgb(its.ground).map(v => v / 255), colors: [0, 1, 2].flatMap(i => rgb(colors[i % colors.length]).map(v => v / 255)) };
        name = logoEffects.has(look.effect) ? look.effect : words().startEffect;
        size = Object.hasOwn(words().sizes, look.size) ? look.size : words().startSize;
        source = form;
        if (!laid || before !== [known, name, size].join()) place(); // render() places it again when the screen has another size
        Object.assign(document.documentElement.dataset, { logo: source ? next : 'none', effect: name });
    }
    return { wear, get form() { return source; }, get at() { return laid?.ink; }, get rim() { return source.rim / source.picture.width; } }; // at: left, lower edge, width and height, as shares of the screen; rim: what was drawn round it, as a share of that width
})();
