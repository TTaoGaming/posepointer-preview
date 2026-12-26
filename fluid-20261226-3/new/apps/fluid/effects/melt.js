/* global logoEffects, fluidSettings */
// Melt: a hand smears the logo as it smears the paint, and where the water is calm the logo gathers again. At rest it is shown dot for dot,
// The picture itself stays whole on top while color washes out of it, so the word can always be read; its foot takes on the theme's colors.
logoEffects.add('melt', { behind: true, make(h) {
    const s = fluidSettings.logo.melt, layer = h.double(s.layer);
    const rest = `
        uniform sampler2D uLayer; // as the flow has left it`;
    const carry = h.program(`${rest}
        uniform sampler2D uFlow;
        uniform vec2 uDot;
        uniform float uDt, uReal, uGather, uFade, uStill;
        void main () {
            vec2 flow = texture2D(uFlow, vUv).xy;
            float speed = length(flow);
            flow *= smoothstep(uStill * 0.3, uStill, speed); // the last slow drift does not blur the logo
            vec4 was = texture2D(uLayer, vUv - uDt * flow * uDot * 0.6), whole = picture(vUv);
            float rate = mix(uFade, uGather, whole.a) / (1.0 + speed / (uStill * 4.0)); // it gathers as the water calms
            gl_FragColor = mix(was, whole, rate * uReal / (1.0 + rate * uReal));
        }`);
    const show = h.program(`${rest}
        void main () {
            vec4 paint = clamp(texture2D(uLayer, vUv), 0.0, 1.0), whole = picture(vUv);
            Logo l = logo(vUv);
            vec4 off = abs(paint - whole);
            float calm = 1.0 - smoothstep(0.1, 0.3, max(max(off.r, off.g), max(off.b, off.a)));
            float holds = smoothstep(0.3, 0.6, paint.a); // thinning paint lets go at its edge and does not turn to a haze
            paint = mix(vec4(paint.rgb * holds / max(paint.a, 0.001), holds), whole, calm);
            paint = vec4(min(paint.rgb, vec3(paint.a)), paint.a) * 0.55;         // what has washed off is thin and colored, unlike the word
            paint.rgb *= mix(vec3(1.0), colorAt(vUv.x * 0.8 + 0.1), uPlain * 0.85);
            float low = 1.0 - smoothstep(0.12, 0.7, (vUv.y - uInk.y) / uInk.w);   // its foot takes on the theme's colors, as if it were running
            vec3 run = mix(colorAt(vUv.x * 0.8 + 0.1), uColors[1] * 0.85, uLight); // on paper one color, so the word looks even
            whole.rgb = mix(whole.rgb, run * whole.a, low * 0.75 * uPlain);
            paint = mix(paint, whole + paint * (1.0 - whole.a), inside(l));       // the word itself stays
            paint.rgb = mix(paint.rgb, edged(paint.rgb / max(paint.a, 0.001), l) * paint.a, inside(l));
            gl_FragColor = paint;
        }`);
    return {
        step({ dt, real }) { h.draw(carry, { uFlow: h.flow, uLayer: layer.read, uDot: h.flowDot, uDt: dt, uReal: real, uGather: s.gather, uFade: s.fade, uStill: s.still }, layer.write); layer.swap(); },
        show() { h.draw(show, { uLayer: layer.read }); },
        drop: layer.drop,
    };
} });
