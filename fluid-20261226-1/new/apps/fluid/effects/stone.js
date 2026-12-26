/* global logoEffects */
// Stone: a block of veined marble stands in the water. The paint has to flow around it, and its polished sides take on the paint's light.
logoEffects.add('stone', { behind: true, make(h) {
    const block = h.program(`uniform sampler2D uWas;
        void main () {
            vec2 was = texture2D(uWas, vUv).xy;
            Logo l = logo(vUv);
            vec2 way = l.way / max(length(l.way), 0.2);
            float near = smoothstep(-uStroke * 0.9 - 5.0, 0.0, l.far);
            was -= way * min(dot(was, way), 0.0) * near;            // nothing flows into it, along it is free
            gl_FragColor = vec4(was * (1.0 - inside(l)), 0.0, 1.0);
        }`);
    const show = h.program(`
        vec3 lightFrom (vec2 way, float reach) {
            vec3 sum = vec3(0.0);
            for (int i = 1; i <= 5; i++) sum += texture2D(uBehind, vUv + way * reach * float(i) / uScreen).rgb;
            return sum / 5.0;
        }
        void main () {
            Logo l = logo(vUv);
            vec4 p = picture(vUv);
            float in1 = inside(l);
            vec3 n = normalize(vec3(l.way * 1.1, 1.0)), sun = normalize(vec3(-0.45, 0.8, 0.75));
            float grain = cloud(vUv * uScreen * 0.35) * 0.5 + cloud(vUv * uScreen * 0.9) * 0.5, vein = 1.0 - smoothstep(0.035, 0.13, abs(cloud(vec2(dot(tall(), vec2(9.0, 13.0)), dot(tall(), vec2(-4.0, 3.0))) + cloud(tall() * 19.0) * 1.3) - 0.5)); // long slanting veins
            vec3 marble = mix(mix(vec3(0.93, 0.91, 0.86), vec3(0.16, 0.17, 0.19), uLight), mix(vec3(0.13, 0.2, 0.19), vec3(0.6, 0.68, 0.66), uLight), vein * 0.95);
            vec3 skin = mix(p.rgb / max(p.a, 0.01), marble, uPlain) * (0.94 + 0.1 * grain);
            float day = 0.32 + 0.86 * max(0.0, dot(n, sun)), shine = pow(max(0.0, reflect(-sun, n).z), 28.0) * 0.22;
            float side = 1.0 - n.z;
            vec3 around = lightFrom(l.way / max(length(l.way), 0.2), uStroke * 0.5 + 8.0);
            vec3 c = skin * day + shine + 0.24 * side * (1.0 - uLight) + around * (0.12 + 1.7 * side) * (1.0 - 0.85 * uLight);
            gl_FragColor = vec4(edged(min(c, vec3(1.0)), l) * in1, in1);
        }`);
    return {
        step() { h.change('flow', block); },
        show() { h.draw(show, {}, null, true); },
    };
} });
