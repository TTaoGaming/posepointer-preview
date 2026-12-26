// The one place anything is saved: finished letters, the hand, the sound and the chosen presets. Kept in this browser only.
export const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem('tracer.' + k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem('tracer.' + k, JSON.stringify(v)); } catch {} },
};
