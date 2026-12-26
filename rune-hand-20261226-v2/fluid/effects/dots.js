/* global logoEffects */
// Dots: the logo is a sign of little round lights. Each takes its size from the paint that passes under it, and a logo of many colors keeps them.
logoEffects.add('dots', { behind: true, make(h) {
    const show = h.program(`
        void main () {
            float unit = uScreen.y / 1080.0, cell = clamp(uStroke * 0.34, 6.0 * unit, 16.0 * unit);
            vec2 at = vUv * uScreen, mid = (floor(at / cell) + 0.5) * cell, uv = mid / uScreen;
            float on = smoothstep(-cell * 0.2, cell * 0.2, logo(uv).far), far = length(at - mid);
            float passing = dot(texture2D(uBehind, uv).rgb, vec3(0.3, 0.55, 0.15));
            float round = cell * (0.46 + 0.04 * passing);
            vec4 p = picture(uv);
            // the lights are cut to the letters' own shape, so that every edge is clean
            float lamp = smoothstep(round + 0.8, round - 0.8, far) * on * inside(logo(vUv));
            vec3 hue = colorAt(uv.x * 0.8 + uTime * 0.02);
            vec3 c = mix(p.rgb / max(p.a, 0.01), mix(mix(hue, vec3(1.0), 0.45), hue * 0.45, uLight), uPlain);
            c = mix(c, vec3(1.0), smoothstep(round * 0.75, 0.0, far) * 0.65 * (1.0 - uLight));
            // a fine line holds the letters together, so that thin strokes and small parts still read
            Logo l = logo(vUv);
            float wide = max(2.0 * unit, cell * 0.16), line = inside(l) * (1.0 - smoothstep(wide * 0.7, wide * 1.3, l.far));
            vec3 around = edged(mix(mix(hue, vec3(1.0), 0.75), hue * 0.45, uLight), l);
            // between the lights the letter is a deep shade of the same color, not a hole
            vec3 bed = mix(hue * 0.5, mix(hue, vec3(1.0), 0.75), uLight) * inside(l) * uPlain;
            vec3 lit = c * lamp + bed * (1.0 - lamp);
            float full = max(lamp, inside(l) * uPlain);
            gl_FragColor = vec4(mix(lit, around, line), max(full, line));
        }`);
    return { show() { h.draw(show, {}, null, true); } };
} });
