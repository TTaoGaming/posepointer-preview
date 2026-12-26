/* global logoEffects */
// Neon: the outline is a lit tube on dark glass. Its light falls on the paint, and paint that passes makes it burn brighter.
logoEffects.add('neon', { behind: true, make(h) {
    const shine = h.program(`uniform sampler2D uWas; uniform float uReal;
        void main () {
            Logo l = logo(vUv);
            float near = exp(-abs(l.far) / (uStroke * 0.5 + 3.0));
            gl_FragColor = vec4(texture2D(uWas, vUv).rgb + pow(colorAt(vUv.x * 0.8 + uTime * 0.02), vec3(2.0)) * near * 0.7 * uReal, 1.0);
        }`);
    const show = h.program(`uniform sampler2D uPaint;
        void main () {
            Logo l = logo(vUv);
            vec4 p = picture(vUv);
            float unit = uScreen.y / 1080.0, tube = clamp(uStroke * 0.24, 1.6 * unit, 7.0 * unit), d = abs(l.far - tube * 1.1);
            float touched = clamp(dot(texture2D(uPaint, vUv).rgb, vec3(0.6)), 0.0, 1.0), power = 0.85 + 0.6 * touched;
            vec3 c = mix(colorAt(vUv.x * 0.8 + uTime * 0.02), p.rgb / max(p.a, 0.01), (1.0 - uPlain) * p.a);
            c = mix(c, c / max(0.25, max(c.r, max(c.g, c.b))), 0.8);
            float core = smoothstep(tube, tube * 0.45, d), hot = smoothstep(tube * 0.75, 0.0, d);
            float halo = pow(tube / (d + tube), 1.15) * 0.95 * smoothstep(-14.0 * tube - 40.0 * unit, 0.0, l.far) * power;
            float glass = inside(l) * 0.42 * (1.0 - uLight);
            vec3 dark = uGround * glass + c * halo + edged(mix(c, vec3(1.0), hot * 0.85), l) * core;
            vec3 day = mix(c, mix(c * 0.72, c, hot), core);
            float ink = max(core, halo * 0.5);
            // over very bright paint the lit tube gets a deep line of its own color just inside the edge, never outside it
            vec2 out_ = l.way / max(length(l.way), 0.2) / uScreen;
            float bright = smoothstep(0.5, 0.8, dot(texture2D(uBehind, vUv + out_ * (max(l.far, 0.0) + 8.0 * unit)).rgb, vec3(0.3, 0.55, 0.15)));
            float deep = bright * inside(l) * (1.0 - smoothstep(tube * 0.6, tube, l.far));
            gl_FragColor = uLight > 0.5 ? vec4(day * ink, ink) : vec4(mix(min(dark + p.rgb * (1.0 - uPlain) * 0.3 * (1.0 - core), vec3(1.0)), c * 0.3, deep), max(max(glass, core), deep));
        }`);
    return {
        step({ real }) { h.change('paint', shine, { uReal: real }); },
        show() { h.draw(show, { uPaint: h.paint }, null, true); },
    };
} });
