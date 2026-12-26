/* global self, URL, XMLHttpRequest, OffscreenCanvas, performance */
// The hand tracker, off the page's thread. Pictures come in, points and the time taken go out.
// One file for every use: the page's own tracker, the second one for one hand, and the graphics chip.
// It can also time itself: on a hand it draws, so the processor and the graphics chip are given the same pictures, no person
// has to hold still, and the chip's programs are built before the camera's picture goes live.
// The tracker's own code sends usage figures to Google once a minute. Every page refuses that by its Content-Security-Policy, but a worker
// file has no such rule, so here only this site's own files can be asked for. Check: site/nothing-sent.check.mjs.
const fromHere = to => new URL(to?.url ?? to, self.location.href).origin === self.location.origin
const ours = self.fetch.bind(self)
self.fetch = (input, init) => fromHere(input) ? ours(input, init) : Promise.reject(new TypeError('Only this site can be asked from here'))
const opens = XMLHttpRequest.prototype.open
XMLHttpRequest.prototype.open = function (how, to, ...rest) {
  if (!fromHere(to)) throw new TypeError('Only this site can be asked from here')
  return opens.call(this, how, to, ...rest)
}
let task, last = 0
const run = picture => {
  last = Math.max(performance.now(), last + 1)
  return task.recognizeForVideo ? task.recognizeForVideo(picture, last) : task.detectForVideo(picture, last)
}
const empty = () => {
  const blank = new OffscreenCanvas(64, 64)
  blank.getContext('2d').fillRect(0, 0, 64, 64)
  run(blank)
}
async function load({bundle, wasm, kind, settings}) {
  // Without this, a browser with no graphics here could quietly track on the processor and look like a result. One that only
  // draws graphics on the processor is refused too, at once instead of after seconds of trying.
  if (settings.baseOptions.delegate === 'GPU' && !new OffscreenCanvas(1, 1).getContext('webgl2', {failIfMajorPerformanceCaveat: true})) throw new Error('no graphics chip in a worker here')
  const vision = await import(bundle)
  const files = await vision.FilesetResolver.forVisionTasks(wasm, true)
  files.wasmBinaryPath = files.wasmBinaryPath.replace('.wasm', '-20261027UTC.wasm')
  const Type = kind === 'gesture' ? vision.GestureRecognizer : vision.HandLandmarker
  task = await Type.createFromOptions(files, {...settings, canvas: new OffscreenCanvas(1, 1)})
  // One reading of an empty picture: a browser that cannot do it here says so now, not under the person's hand.
  empty()
  return {loaded: true}
}
function read({picture}) {
  try {
    const start = performance.now()
    const {landmarks, worldLandmarks, handedness, handednesses, gestures} = run(picture)
    return {ms: performance.now() - start, result: {landmarks, worldLandmarks, handedness, handednesses, gestures}}
  } finally { picture.close() }
}
// An open palm in flat colours, a little elsewhere on every step. Drawn small and stretched, because on hard edges the processor
// and the graphics chip do not agree about the joints, on soft ones they do to about a pixel (measured, 12-24).
const W = 640, H = 480, SMALL = 3
function drawHand(step) {
  const small = new OffscreenCanvas(W / SMALL, H / SMALL), g = small.getContext('2d'), {width: w, height: h} = small
  const s = h * (.0048 + .0002 * (step % 3)), at = (x, y) => [w * (.44 + .02 * step) + x * s, h * (.5 - .012 * step) + (y + 5) * s]
  const line = (points, width) => { g.lineWidth = width * s; g.beginPath(); for (const p of points) g.lineTo(...at(...p)); g.stroke() }
  const parts = [[18, [1, 62], [1, 24]], [10, [-9, 14], [-20, 4]], [7.5, [-20, 4], [-28, -6]], [6.4, [-28, -6], [-33, -14]], [7.4, [-9, -10], [-12, -30]],
    [6.2, [-12, -30], [-13.6, -44]], [7.6, [0, -12], [0, -34]], [6.3, [0, -34], [0, -50]], [7.1, [8.5, -10], [11, -30]], [6, [11, -30], [12.6, -44]],
    [6.2, [15, -5], [20.5, -20]], [5.3, [20.5, -20], [24, -30]], [9, [-8, -7], [12, -5], [10, 20], [-7, 20], [-8, -7], [6, 8], [-2, -1]]]
  const creases = [[[-10, -1], [2, 2], [14, -3]], [[-11, 3], [1, 5], [12, 9]], [[-9, 2], [-1, 9], [-2, 20]], [[-14, -20], [-8, -20]], [[-4, -24], [4, -24]],
    [[7, -21], [13.6, -21]], [[-16, -33], [-9.5, -33]], [[-3.5, -37], [3.5, -37]], [[8.6, -33], [14.6, -33]]]
  g.fillStyle = '#5d6b70'
  g.fillRect(0, 0, w, h)
  g.lineCap = g.lineJoin = 'round'
  for (const [width, ...points] of parts) for (const [colour, more] of [['#a96f56', 1.2], ['#d9a184', -.6]]) {
    g.strokeStyle = g.fillStyle = colour
    line(points, width + more)
    if (points.length > 2) g.fill()
  }
  g.strokeStyle = '#b98068'
  for (const crease of creases) line(crease, .9)
  const full = new OffscreenCanvas(W, H), out = full.getContext('2d', {alpha: false})
  out.imageSmoothingQuality = 'high'
  out.drawImage(small, 0, 0, W, H)
  return full.transferToImageBitmap()
}
// The first readings build the graphics chip's programs and are not counted. Far too slow twice: no need to go on.
function check({warm, count, slowMs}) {
  const ms = [], hands = []
  let slow = 0
  for (let i = 0; i < warm + count && slow < 2; i++) {
    const {ms: took, result} = read({picture: drawHand(i % 8)})
    if (i < warm) continue
    ms.push(took)
    hands.push(result.landmarks.map(hand => hand.map(({x, y}) => [x * W, y * H])))
    if (took > slowMs) slow++
  }
  empty() // so the drawn hand is not looked for in the next real picture
  return {ms, hands}
}
self.onmessage = async ({data}) => {
  try { self.postMessage(data.picture ? read(data) : data.check ? check(data.check) : await load(data)) }
  catch (error) { self.postMessage({error: String(error?.message ?? error)}) }
}
