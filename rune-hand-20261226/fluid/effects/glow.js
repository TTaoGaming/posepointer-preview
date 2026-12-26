/* global logoEffects */
// Glow: the logo is a spring. Paint in the theme's colors wells up along its edges and flows away into the picture.
logoEffects.add('glow', { behind: true, make(h) {
    const pour = h.program(`uniform sampler2D uWas; uniform float uReal;
        void main () {
            vec3 was = texture2D(uWas, vUv).rgb;
            Logo l = logo(vUv);
            float reach = uStroke * 0.55 + 2.0, rim = exp(-pow((l.far + reach * 0.5) / reach, 2.0));
            float well = smoothstep(0.35, 0.8, cloud(tall() * 7.0 + vec2(uTime * 0.21, -uTime * 0.27)));
            vec3 c = pow(colorAt(vUv.x * 0.9 + cloud(tall() * 2.0 - uTime * 0.1) * 0.5 + uTime * 0.03), vec3(1.8));
            gl_FragColor = vec4(was + c * rim * (0.25 + 1.5 * well) * uReal * 5.0 * smoothstep(0.95, 0.35, max(was.r, max(was.g, was.b))), 1.0);
        }`);
    const push = h.program(`uniform sampler2D uWas; uniform float uReal;
        void main () {
            vec2 was = texture2D(uWas, vUv).xy;
            Logo l = logo(vUv);
            float reach = uStroke * 0.8 + 3.0, near = exp(-pow((l.far + reach * 0.5) / reach, 2.0));
            float gust = cloud(tall() * 5.0 + vec2(-uTime * 0.17, uTime * 0.23)) - 0.35;
            vec2 way = l.way / max(length(l.way), 0.2);
            gl_FragColor = vec4(was + (way * gust * 900.0 + vec2(-way.y, way.x) * 180.0) * near * uReal, 0.0, 1.0);
        }`);
    const show = h.program(`
        void main () {
            Logo l = logo(vUv);
            vec4 p = picture(vUv);
            gl_FragColor = vec4(edged(p.rgb / max(p.a, 0.01) * (1.0 - 0.1 * smoothstep(uStroke, 0.0, l.far)), l) * p.a, p.a);
        }`);
    return {
        step({ real }) { h.change('flow', push, { uReal: real }); h.change('paint', pour, { uReal: real }); },
        show() { h.draw(show, {}, null, true); },
    };
} });
