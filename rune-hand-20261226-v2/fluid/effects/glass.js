/* global logoEffects */
// Glass: a clear, thick logo lies on the paint. What flows under it is bent, split into colors at the rims and lit from above.
logoEffects.add('glass', { behind: true, make(h) {
    const show = h.program(`
        vec3 under (vec2 bend, float split) {
            vec2 a = vUv - bend * (1.0 - split), b = vUv - bend, c = vUv - bend * (1.0 + split);
            return vec3(texture2D(uBehind, a).r, texture2D(uBehind, b).g, texture2D(uBehind, c).b);
        }
        float lamp (vec3 r, vec2 at, vec2 size) { vec2 d = abs(r.xy - at) - size; return smoothstep(0.12, -0.04, max(d.x, d.y)); }
        void main () {
            Logo l = logo(vUv);
            vec4 p = picture(vUv);
            float in1 = inside(l), deep = uStroke * 1.5 + 6.0;
            vec3 n = normalize(vec3(l.way, 0.9)), r = reflect(vec3(0.0, 0.0, -1.0), n);
            vec3 c = under(n.xy * deep / uScreen, 0.16) * 0.55;
            c += under(n.xy * deep * 2.2 / uScreen, 0.1) * 0.45;
            c *= 1.0 - 0.34 * smoothstep(0.55, 1.0, dot(c, vec3(0.3, 0.55, 0.15))) * (1.0 - uLight); // smoked over very bright paint, so that it can still be read
            float rim = pow(1.0 - n.z, 1.6);
            c = c * (1.12 - 0.25 * rim) + mix(vec3(0.085, 0.1, 0.125), vec3(-0.04, -0.035, -0.02), uLight);
            c = mix(c, p.rgb / max(p.a, 0.01), (1.0 - uPlain) * 0.5);     // colored glass keeps the logo's own colors
            // frosted ice blue in every theme, so that it is not taken for stone or metal; deep blue glass on a light ground
            c = mix(c, mix(vec3(0.3, 0.74, 1.0), vec3(0.82, 0.96, 1.0), smoothstep(-0.6, 0.9, n.y)), 0.68 * (1.0 - uLight) * uPlain);
            c = mix(c, vec3(0.02, 0.16, 0.34), 0.72 * uLight * uPlain);
            float top = lamp(r, vec2(-0.25, 0.78), vec2(0.5, 0.14)), low = lamp(r, vec2(0.45, -0.72), vec2(0.3, 0.1));
            c += top * mix(0.8, 0.95, uLight) + low * 0.3 * smoothstep(0.12, 0.4, rim) * mix(colorAt(vUv.x + 0.2), vec3(1.0), 0.4);
            float edge = smoothstep(2.6, 0.0, abs(l.far - 1.2) * 1080.0 / uScreen.y);
            c = mix(c, mix(vec3(1.0), vec3(0.32, 0.36, 0.42), uLight), edge * (0.7 + 0.3 * max(0.0, n.y)));
            gl_FragColor = vec4(edged(clamp(c, 0.0, 1.0), l) * in1, in1);
        }`);
    return { show() { h.draw(show, {}, null, true); } };
} });
