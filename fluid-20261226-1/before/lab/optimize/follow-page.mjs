/* global URL, performance, console */
// The page's side of following a fingertip between two slow hand readings: it hands small camera pictures and the readings to
// follow-worker.mjs and passes on where the hands are now. Loaded only while store.json core.follow is "on". It moves the drawn
// cursor, and the place told to an app that a hand only moves over (24-page.js). Nothing else: presses, arming and holds never hear of it. A worker that dies or goes silent ends it, and the cursor
// is as it is without.
export const FOLLOWING = { longPx: 320, mostWaiting: 3, silentMs: 3000, slowestMs: 75, quickMs: 25, inRow: 12, firstInRow: 6 };
export function createFollowing({ video, heard, ended = () => {}, Worker: Kind = globalThis.Worker, url = new URL('./follow-worker.mjs', import.meta.url),
  small = shrink, stamp = stampOf, now = () => performance.now(), limits = FOLLOWING }) {
  let worker = new Kind(url, { type: 'module' }), lastStamp, last, newest = -Infinity, lastRead = -Infinity, against = limits.inRow - limits.firstInRow, needed = false;
  const waiting = [], gaps = [];
  // Following pays only while the camera has shown a newer picture by the time a reading comes. A device that reads every picture
  // before the next one is there, or one every quickMs, gets a later cursor from it, not a nearer one. It changes over after so many
  // readings in a row that say so, so that a device at the border doesn't go to and fro. The first readings of all need fewer.
  function pays(id) {
    const late = newest - id >= 1 && id - lastRead >= limits.quickMs;
    lastRead = id;
    against = late === needed ? 0 : against + 1;
    if (against < limits.inRow) return needed;
    against = 0;
    return late;
  }
  // Under about 15 pictures a second a finger goes too far between two of them. Then no hand is followed until they come faster.
  const tooSlow = () => [...gaps].sort((a, b) => a - b)[gaps.length >> 1] > limits.slowestMs;
  function end(why) {
    if (!worker) return;
    worker.terminate();
    worker = null;
    if (why) console.warn('[DEGRADED] Fingertips are not followed between readings: ' + why + '.');
    ended(why);
  }
  worker.onerror = (event) => { event.preventDefault?.(); end(event.message || 'the worker stopped'); };
  worker.onmessageerror = () => end('the worker sent something unreadable');
  worker.onmessage = ({ data }) => { waiting.shift(); if (worker) heard(data); };
  function ask(message, transfer) {
    if (waiting.length && now() - waiting[0] > limits.silentMs) return end('the worker did not answer');
    waiting.push(now());
    worker.postMessage(message, transfer);
  }
  return {
    /**
     * Sends the picture the camera shows now, once. The newest one that was announced was taken at `takenAt` and stands at `mediaTime`
     * (seconds) in the video. Answers when the picture on show was taken, which is also the number a reading of it is given back with.
     */
    picture(takenAt, mediaTime) {
      if (!worker || !(video.videoWidth > 0)) return undefined;
      const shown = stamp(video) ?? mediaTime;
      if (shown === lastStamp && last !== undefined) return last;
      // The video is often one picture further than the last one announced.
      const id = Math.max(takenAt + (shown - mediaTime) * 1000 || takenAt, (last ?? -Infinity) + 1);
      newest = Math.max(newest, id);
      if (waiting.length >= limits.mostWaiting) { if (now() - waiting[0] > limits.silentMs) end('the worker did not answer'); return id; }
      if (last !== undefined && gaps.push(id - last) > 9) gaps.shift();
      lastStamp = shown; last = id;
      if (!needed) return id;
      try { const picture = small(video, limits.longPx); ask({ picture, id }, [picture]); } catch (error) { end(error?.message ?? String(error)); }
      return id;
    },
    /** What the hand model saw in picture `id`: rows of {key, joints: 21 [x, y] as shares of the camera's picture, tip}. */
    reading(id, hands) {
      if (!worker) return;
      const before = needed;
      needed = pays(id);
      if (needed || before) ask({ reading: id, hands: !needed || tooSlow() ? [] : hands });
    },
    /** Whether pictures are being followed now. */
    get needed() { return needed; },
    close() { end(''); },
  };
}
/** Where the picture on show stands in the video, in seconds. A live video's currentTime runs on between two pictures, so it can't tell. */
function stampOf(video) {
  if (!globalThis.VideoFrame) return undefined;
  const frame = new globalThis.VideoFrame(video), { timestamp } = frame;
  frame.close();
  return timestamp / 1e6;
}
let pad;
function shrink(video, longPx) {
  const k = Math.min(1, longPx / Math.max(video.videoWidth, video.videoHeight)), width = Math.round(video.videoWidth * k), height = Math.round(video.videoHeight * k);
  if (pad?.canvas.width !== width || pad.canvas.height !== height) pad = new globalThis.OffscreenCanvas(width, height).getContext('2d', { alpha: false });
  pad.drawImage(video, 0, 0, width, height);
  return pad.canvas.transferToImageBitmap();
}
