/* global logoEffects */
// Metal: a poured, mirror-bright logo in gold. The paint around it swims over its surface, and it ripples where a hand stirs the water.
logoEffects.add('metal', { behind: true, make(h) {
    const show = h.program(`uniform sampler2D uFlow;
        void main () {
            Logo l = logo(vUv);
            vec4 p = picture(vUv);
            float in1 = inside(l);
            vec2 flow = texture2D(uFlow, vUv).xy / 900.0;
            float wave = cloud(tall() * 5.0 + vec2(uTime * 0.12, -uTime * 0.09)) - 0.5;
            vec3 n = normalize(vec3(l.way * 1.25 + flow * 0.8 + wave * 0.16, 0.8)), r = reflect(vec3(0.0, 0.0, -1.0), n);
            float sky = r.y + wave * 0.25;
            float bands = smoothstep(-0.15, 0.02, sky) * (1.0 - 0.72 * smoothstep(0.03, 0.4, sky)) + smoothstep(0.55, 0.8, sky) * 0.75 + smoothstep(-0.55, -0.95, sky) * 0.35;
            vec3 room = mix(mix(vec3(0.55, 0.36, 0.08), vec3(0.24, 0.15, 0.02), uLight), mix(vec3(1.0, 0.95, 0.66), vec3(0.86, 0.66, 0.2), uLight), clamp(bands, 0.0, 1.0));
            vec3 paint = texture2D(uBehind, clamp(vUv + r.xy * vec2(0.16, 0.22), 0.0, 1.0)).rgb;
            vec3 c = room * mix(vec3(1.0), 0.75 + 0.6 * paint, 0.35) + paint * 0.1 * (1.0 - uLight);
            vec3 own = p.rgb / max(p.a, 0.01) * (0.5 + 0.75 * clamp(bands, 0.0, 1.0)) + 0.22 * pow(clamp(bands, 0.0, 1.0), 3.0) + paint * 0.12; // enamel: its own drawing stays readable
            c = mix(c, own, 1.0 - uPlain);
            float edge = smoothstep(2.4, 0.0, abs(l.far - 1.0) * 1080.0 / uScreen.y);
            c = mix(c, mix(vec3(1.0), vec3(0.24, 0.26, 0.3), uLight), edge * (0.3 + 0.4 * max(0.0, n.y)));
            gl_FragColor = vec4(edged(clamp(c, 0.0, 1.0), l) * in1, in1);
        }`);
    return { show() { h.draw(show, { uFlow: h.flow }, null, true); } };
} });
