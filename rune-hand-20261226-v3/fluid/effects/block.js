/* global logoEffects */
// Block: thick letters that stand out from the screen, with a coral face and pale sides (deep blue sides on a light ground). A logo of
// many colors keeps them on its face.
logoEffects.add('block', { behind: true, make(h) {
    const show = h.program(`
        void main () {
            Logo l = logo(vUv);
            vec4 p = picture(vUv);
            float unit = uScreen.y / 1080.0, deep = clamp(uStroke * 0.9, 10.0 * unit, 40.0 * unit), t = 0.0, near = 1e4, down = 0.0;
            vec2 slant = normalize(vec2(0.7, -1.0)) / uScreen; // the sides go down and to the right
            // walk back toward the face, as far as the letters are thick: the side shows where the face is met on the way
            if (l.far > -deep * 1.6) for (int i = 0; i < 28; i++) {
                float gap = -logo(vUv - slant * t).far;
                if (gap < near) { near = gap; down = t / deep; }
                if (gap < 0.5 || t >= deep) break;
                t = min(deep, t + max(gap, 1.0));
            }
            float side = smoothstep(1.5, 0.5, near); // met on the way, or grazed by less than a dot
            vec3 face = mix(p.rgb / max(p.a, 0.01), mix(vec3(1.0, 0.2, 0.36), vec3(1.0, 0.44, 0.22), smoothstep(uInk.y, uInk.y + uInk.w, vUv.y)), uPlain);
            face = mix(face, vec3(1.0), 0.45 * smoothstep(4.0 * unit, 0.0, abs(l.far - 2.5 * unit)) * step(0.0, l.way.y - l.way.x * 0.7)); // light on the upper edges
            vec3 wall = mix(vec3(1.0, 0.96, 0.88), vec3(0.1, 0.27, 1.0), uLight) * (1.0 - 0.22 * down);
            // where a picture's own color is nearly the color of the sides, a line on the face's lower edge parts the two
            vec3 off = abs(face - wall);
            float alike = 1.0 - smoothstep(0.2, 0.45, max(off.r, max(off.g, off.b)));
            float lower = smoothstep(5.0 * unit, 2.5 * unit, l.far) * step(l.way.y - l.way.x * 0.7, 0.0);
            face = mix(face, dot(face, vec3(0.3, 0.55, 0.15)) > 0.4 ? face * 0.4 : mix(face, vec3(1.0), 0.6), alike * lower);
            face = edged(face, l);
            float under = side * (1.0 - p.a);
            gl_FragColor = vec4(face * p.a + wall * under, p.a + under);
        }`);
    return { show() { h.draw(show, {}, null, true); } };
} });
