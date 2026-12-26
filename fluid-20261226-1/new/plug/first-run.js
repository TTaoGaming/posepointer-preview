// Made from plugins/first-run by scripts/plugins.mjs. Do not edit here.
/* global clearTimeout, innerHeight, setTimeout */
// page:xstate
var assign;
var createActor;
var setup;
var useXState = (page) => {
  ({ assign, createActor, setup } = page);
};

// plugins/first-run/apps.json
var apps_default = {
  version: 1,
  timing: { seeMs: 600, praiseMs: 900, nudgeMs: 6e3 },
  travel: { moveWidth: 0.35, drawLength: 0.1, jump: 0.25 },
  done: "That's it",
  skip: "Skip",
  steps: {
    show: { words: "Show your hand", nudge: "Hold it where the camera can see it", clip: "show" },
    move: { words: "Move your hand", nudge: "Side to side, big and slow", clip: "move" },
    press: { words: "Point to draw", nudge: "Point, move, then open your hand", clip: "press" },
    hold: { words: "Hold on the dot", nudge: "Stay still until the ring fills", clip: "hold" }
  },
  apps: {
    fluid: { steps: ["show", "move"] },
    whiteboard: { steps: ["show", "move", "press"], words: { show: "Show your open hand" } },
    anatomy: { steps: ["show", "move", "hold"], words: { show: "Show your open hand" } },
    range: { steps: ["show", "move"] }
  }
};

// plugins/first-run/machine.ts
var spot = (event) => {
  if (!("x" in event)) throw new Error(`${event.type} has no place`);
  return event;
};
var distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function travel(spans, at, jump) {
  const was = spans[at.id];
  const span = !was || Math.abs(at.x - was.x) > jump ? { left: at.x, right: at.x, x: at.x } : { left: Math.min(was.left, at.x), right: Math.max(was.right, at.x), x: at.x };
  return { ...spans, [at.id]: span };
}
function createFirstRun(flow, app) {
  const own = flow.apps[app];
  if (!own || own.steps.length === 0) throw new Error(`No first-run steps for ${app}`);
  const next = (name) => ({ guard: ({ context }) => context.steps[context.index] === name, target: name });
  const lesson = setup({
    types: { context: {}, events: {}, input: {}, tags: {} },
    delays: { see: flow.timing.seeMs, praise: flow.timing.praiseMs, nudge: flow.timing.nudgeMs },
    guards: {
      hand: ({ context }) => context.hand,
      noHand: ({ context }) => !context.hand,
      moved: ({ context }) => Object.values(context.spans).some((s) => s.right - s.left >= flow.travel.moveWidth),
      drew: ({ context, event }) => event.type === "PRESS_UP" && context.press?.id === event.id && Math.max(context.press.far, distance(context.press, event)) >= flow.travel.drawLength
    },
    actions: {
      fresh: assign({ spans: {}, press: null }),
      newStep: assign({ nudged: false }),
      nudge: assign({ nudged: true }),
      advance: assign({ index: ({ context }) => context.index + 1 }),
      track: assign({ spans: ({ context, event }) => travel(context.spans, spot(event), flow.travel.jump) }),
      pressDown: assign({ press: ({ event }) => ({ ...spot(event), far: 0 }) }),
      pressMove: assign({
        press: ({ context, event }) => {
          const at = spot(event), press2 = context.press;
          return press2 && press2.id === at.id ? { ...press2, far: Math.max(press2.far, distance(press2, at)) } : press2;
        }
      }),
      pressUp: assign({ press: ({ context, event }) => context.press?.id === spot(event).id ? null : context.press })
    }
  });
  const hint = { nudge: { actions: "nudge" } };
  const waiting = lesson.createStateConfig({ always: { guard: "hand", target: "trying" }, after: hint });
  const praise = lesson.createStateConfig({ after: { praise: { target: "#firstRun.lesson.between", actions: "advance" } } });
  const gone = { guard: "noHand", target: "waiting" };
  const step = { entry: "newStep", initial: "waiting" };
  const show = lesson.createStateConfig({
    ...step,
    states: { waiting, praise, trying: { entry: "fresh", always: gone, after: { see: { target: "praise" }, ...hint } } }
  });
  const move = lesson.createStateConfig({
    ...step,
    states: {
      waiting,
      praise,
      trying: { entry: "fresh", always: [gone, { guard: "moved", target: "praise" }], after: hint, on: { POINT: { actions: "track" } } }
    }
  });
  const press = lesson.createStateConfig({
    ...step,
    states: {
      waiting,
      praise,
      trying: {
        entry: "fresh",
        always: gone,
        after: hint,
        on: {
          PRESS_DOWN: { actions: "pressDown" },
          POINT: { actions: "pressMove" },
          PRESS_UP: [{ guard: "drew", target: "praise" }, { actions: "pressUp" }]
        }
      }
    }
  });
  const hold = lesson.createStateConfig({
    ...step,
    states: { waiting, praise, trying: { entry: "fresh", always: gone, after: hint, on: { HELD: { target: "praise" } } } }
  });
  return lesson.createMachine({
    id: "firstRun",
    context: ({ input }) => ({
      steps: own.steps,
      index: 0,
      hand: false,
      seen: input.seen,
      spans: {},
      press: null,
      nudged: false,
      ended: null
    }),
    initial: "start",
    on: {
      HAND_READY: { actions: assign({ hand: true }) },
      HAND_LOST: { actions: assign({ hand: false }) }
    },
    states: {
      start: { always: [{ guard: ({ context }) => context.seen, target: "closed", actions: assign({ ended: "before" }) }, { target: "lesson" }] },
      lesson: {
        tags: ["open"],
        initial: "between",
        on: { SKIP: { target: "closed", actions: assign({ ended: "skipped" }) } },
        states: {
          between: {
            always: [
              next("show"),
              next("move"),
              next("press"),
              next("hold"),
              { target: "#firstRun.closed", actions: assign({ ended: "finished" }) }
            ]
          },
          show,
          move,
          press,
          hold
        }
      },
      closed: { on: { REPLAY: { target: "lesson", actions: assign({ index: 0, ended: null }) } } }
    }
  });
}
function view(flow, app, snapshot) {
  const { context } = snapshot;
  const value = snapshot.value;
  const inLesson = typeof value === "object" && "lesson" in value ? value.lesson : void 0;
  if (typeof inLesson !== "object") return { open: false, ended: context.ended };
  const [step, phase] = Object.entries(inLesson)[0];
  const row = flow.steps[step];
  return {
    open: true,
    step,
    phase,
    words: phase === "praise" ? flow.done : flow.apps[app]?.words?.[step] ?? row.words,
    nudge: context.nudged && phase !== "praise" ? row.nudge : null,
    clip: row.clip,
    skip: flow.skip
  };
}

// plugins/first-run/index.ts
var port = "first-run@1";
var LOOK_MS = 50;
var STYLE = `
.first-run{position:fixed;z-index:12;left:50%;transform:translateX(-50%);box-sizing:border-box;width:max-content;max-width:calc(100vw - 32px);display:flex;align-items:center;gap:14px;padding:12px 14px 12px 20px;
border-radius:24px;background:#0b1220d9;color:#fff;font:600 clamp(20px,2.6vmin,34px)/1.25 system-ui,sans-serif;pointer-events:none}
.first-run[hidden]{display:none}.first-run p{margin:0}.first-run small{display:block;font-size:.68em;font-weight:500;opacity:.85;margin-top:2px}
.first-run video{width:clamp(72px,12vmin,160px);height:auto;border-radius:14px;display:block}.first-run video[hidden]{display:none}.first-run wa-button{pointer-events:auto;flex:none}
#lab .first-run wa-button::part(base){min-height:48px;min-width:64px;padding-inline:16px;border:1px solid #ffffff55;border-radius:16px;background:#ffffff1f;color:#fff}`;
var open = ({ xstate, app, seen, clips, look, waits, mount, keepClear, ended, failed }) => {
  useXState(xstate);
  const rows = apps_default, doc = mount.ownerDocument;
  const actor = createActor(createFirstRun(rows, app), { input: { seen } });
  const box = doc.createElement("section"), style = doc.createElement("style"), words = doc.createElement("p"), film = doc.createElement("video"), skip = doc.createElement("wa-button");
  style.textContent = STYLE;
  box.className = "first-run";
  box.id = "first-run";
  box.setAttribute("role", "status");
  Object.assign(film, { muted: true, loop: true, autoplay: true, playsInline: true, hidden: true });
  film.setAttribute("aria-hidden", "true");
  skip.setAttribute("type", "button");
  skip.setAttribute("appearance", "outlined");
  skip.dataset.dwell = "";
  skip.textContent = rows.skip;
  skip.addEventListener("click", () => {
    actor.send({ type: "SKIP" });
  });
  box.append(film, words, skip);
  mount.append(style, box);
  let ready = false, next, closed = false, was = null, said = "";
  function place() {
    const bar = keepClear()?.getBoundingClientRect(), foot = innerHeight;
    const above = bar && bar.width > bar.height && bar.top > foot / 2 ? foot - bar.top + 16 : foot * 0.08;
    box.style.bottom = `${above}px`;
  }
  function draw() {
    const now = view(rows, app, actor.getSnapshot());
    box.hidden = !now.open || waits();
    if (now.open) {
      const text = [now.step, now.words, now.nudge].join("\n");
      if (text !== said) {
        said = text;
        words.textContent = now.words;
        if (now.nudge) {
          const more = doc.createElement("small");
          more.textContent = now.nudge;
          words.append(more);
        }
        const clip = clips[now.clip];
        film.hidden = !clip;
        if (clip && film.getAttribute("src") !== clip) film.src = clip;
      }
      place();
    } else if (was) {
      said = "";
      film.pause();
      film.removeAttribute("src");
      ended(now.ended);
    }
    was = now.open;
  }
  function close() {
    if (closed) return;
    closed = true;
    clearTimeout(next);
    actor.stop();
    box.remove();
    style.remove();
  }
  function tick() {
    next = void 0;
    try {
      const { hands } = look();
      if (hands.length > 0 !== ready) {
        ready = !ready;
        actor.send({ type: ready ? "HAND_READY" : "HAND_LOST" });
      }
      for (const { id, x, y } of hands) actor.send({ type: "POINT", id, x, y });
      draw();
      if (was) next = setTimeout(tick, LOOK_MS);
    } catch (error) {
      close();
      failed(error);
    }
  }
  actor.start();
  tick();
  return {
    close,
    get open() {
      return !closed && was === true;
    },
    replay() {
      if (closed) return;
      actor.send({ type: "REPLAY" });
      if (next === void 0) tick();
    }
  };
};
export {
  open,
  port
};
