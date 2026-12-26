export const Q1_KENNEY_CUES = {
    down: {
        file: "select_001.ogg",
        gain: .025
    },
    up: {
        file: "back_001.ogg",
        gain: .025
    },
    tick: {
        file: "tick_001.ogg",
        gain: .010
    },
    dwell: {
        file: "click_001.ogg",
        gain: .030
    },
    error: {
        file: "error_001.ogg",
        gain: .020
    },
    toggle: {
        file: "toggle_001.ogg",
        gain: .015
    },
    tool: {
        file: "select_001.ogg",
        gain: .025
    }
};
const files = new Set(Object.values(Q1_KENNEY_CUES).map((row)=>row.file));
async function readLocal(url) {
    const response = await fetch(url, {
        mode: "same-origin",
        credentials: "omit",
        redirect: "error"
    });
    if (!response.ok || response.redirected || response.url !== url.href) throw new Error("Kenney clip unavailable");
    return response.arrayBuffer();
}
export function createQ1Audio({ pack, enabled, visible, open, now, started, degraded, read = readLocal }) {
    let context;
    let playing;
    let loaded = false;
    let needsToggle = false;
    let unavailable = false;
    let last = -Infinity, lastError = -Infinity;
    const buffers = new Map();
    const allowed = ()=>enabled() && visible();
    function fail() {
        if (!unavailable) {
            unavailable = true;
            degraded();
        }
    }
    function dispose(row, stop) {
        row.source.onended = null;
        try {
            row.gain.gain.value = 0;
        } catch  {}
        try {
            if (stop) row.source.stop();
        } catch  {}
        try {
            row.source.disconnect();
        } catch  {}
        try {
            row.gain.disconnect();
        } catch  {}
    }
    function cutoff() {
        const prev = playing;
        playing = undefined;
        if (prev) dispose(prev, true);
    }
    function stop() {
        needsToggle = false;
        cutoff();
    }
    function play(cue) {
        if (!allowed() || !context || context.state !== "running") return false;
        const spec = Q1_KENNEY_CUES[cue];
        const buffer = buffers.get(spec.file);
        const time = now();
        const priority = cue === "toggle" || cue === "error" || cue === "dwell" && playing?.cue === "tick";
        if (!buffer || cue === "error" && time - lastError < 900 || !priority && (playing || time - last < 65)) return false;
        cutoff();
        try {
            const source = context.createBufferSource();
            const gain = context.createGain();
            const row = {
                cue,
                source,
                gain
            };
            playing = row;
            source.buffer = buffer;
            gain.gain.value = spec.gain;
            source.connect(gain);
            gain.connect(context.destination);
            source.onended = ()=>{
                if (playing === row) playing = undefined;
                dispose(row, false);
            };
            source.start();
        } catch  {
            cutoff();
            fail();
            return false;
        }
        last = time;
        if (cue === "error") lastError = time;
        started(cue);
        return true;
    }
    function maybeToggle() {
        if (needsToggle && buffers.has("toggle_001.ogg") && play("toggle")) needsToggle = false;
    }
    function prepare() {
        const audio = context;
        if (!allowed() || loaded || !audio) return;
        loaded = true;
        for (const file of files){
            void read(new URL(file, pack)).then((b)=>audio.decodeAudioData(b)).then((buffer)=>{
                buffers.set(file, buffer);
                maybeToggle();
            }).catch(fail);
        }
    }
    return {
        get degraded () {
            return unavailable;
        },
        play,
        stop,
        sync () {
            if (!allowed()) stop();
            else prepare();
        },
        unlock () {
            if (!visible()) return;
            try {
                context ??= open();
                if (!context) {
                    if (enabled()) fail();
                    return;
                }
                prepare();
                if (context.state === "running") maybeToggle();
                else if (context.state === "closed") fail();
                else void context.resume().then(maybeToggle).catch(fail);
            } catch  {
                fail();
            }
        },
        confirmUnmute () {
            if (!allowed()) return;
            needsToggle = true;
            prepare();
            maybeToggle();
        }
    };
}
export function q1ReceiptCues(receipts, play) {
    const heard = new Set();
    for (const row of receipts){
        if (row.into !== "tester") continue;
        for (const edge of row.events){
            const cue = edge === "pointerdown" ? "down" : edge === "pointerup" ? "up" : null;
            if (cue && !heard.has(cue)) {
                heard.add(cue);
                play(cue);
            }
        }
    }
}
