/* global logoEffects */
// Window: the screen is a pale wall and the logo is cut out of it. The paint shows only through the logo, and is always a little alive in
// there. On a light ground the wall is the ground itself.
logoEffects.add('window', { make(h) {
    const fill = h.program(`uniform sampler2D uWas; uniform float uReal;
        void main () {
            vec3 was = texture2D(uWas, vUv).rgb;
            Logo l = logo(vUv);
            float n = cloud(tall() * 3.2 + vec2(uTime * 0.11, uTime * 0.07)), m = cloud(tall() * 6.5 - uTime * 0.13);
            vec3 c = colorAt(vUv.x * 0.8 + n * 0.9 + uTime * 0.02) * (0.6 + 0.6 * m) * (1.0 + 0.8 * uLight);
            gl_FragColor = vec4(mix(was, max(was, c * 0.9), inside(l) * min(1.0, uReal * 2.2)), 1.0);
        }`);
    const stir = h.program(`uniform sampler2D uWas; uniform float uReal;
        void main () {
            vec2 was = texture2D(uWas, vUv).xy, p = tall() * 4.0 + uTime * 0.08;
            float e = 0.05, a = cloud(p + vec2(0, e)) - cloud(p - vec2(0, e)), b = cloud(p + vec2(e, 0)) - cloud(p - vec2(e, 0));
            gl_FragColor = vec4(was + vec2(a, -b) / e * 14.0 * inside(logo(vUv)) * uReal, 0.0, 1.0);
        }`);
    const show = h.program(`
        void main () {
            Logo l = logo(vUv);
            vec4 p = picture(vUv);
            float hole = inside(l), line = smoothstep(2.2, 0.0, abs(l.far - 1.0) * 1080.0 / uScreen.y), wall = exp(-max(0.0, l.far) / (uStroke * 0.35 + 2.0)) * hole;
            vec2 way = l.way / max(length(l.way), 0.2);
            float lit = 0.5 + 0.5 * dot(way, normalize(vec2(0.5, -1.0)));             // the lower edge catches the light, as the edge of a hole does
            vec3 cover = mix(mix(vec3(0.93, 0.92, 0.89), colorAt(vUv.x * 0.5 + 0.1), 0.07), uGround, uLight);
            float a = mix(1.0, wall * 0.55, hole);
            vec3 c = mix(cover * a, vec3(0.0), hole * wall * 0.55); // the wall's edge shades the hole
            float own = (1.0 - uPlain) * hole * 0.62;                                    // a logo of many colors keeps its drawing
            c = mix(c, p.rgb, own); a = mix(a, p.a, own);
            vec3 edge = vec3(0.04, 0.045, 0.06);
            float e = line * (0.55 + 0.4 * (1.0 - lit)) * (1.0 - 0.35 * uLight);
            gl_FragColor = vec4(mix(c, edge, e), max(a, e));
        }`);
    return {
        step({ real }) { h.change('flow', stir, { uReal: real }); h.change('paint', fill, { uReal: real }); },
        show() { h.draw(show); },
    };
} });
