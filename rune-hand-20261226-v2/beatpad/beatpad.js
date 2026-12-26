/* global Blob, Event, URL, addEventListener, clearTimeout, document, fetch, history, setTimeout, window */
// Music maker: BeepBox plays and keeps the tune; grid.js shows it as one large note grid. This page script only joins the two and
// never looks at hands. It keeps BeepBox's saved settings under our own key, keeps the web address as it is, puts a tune
// in the grid, gives the shared Menu its actions and stops the sound when the page is left.
(async () => {
  const settings = await (await fetch('beatpad.json')).json()
  const preset = settings.presets[settings.use]
  const prefix = settings.storagePrefix

  // The site shares one store, and BeepBox writes plain names such as "volume" or "layout" into it. Each store BeepBox
  // sees is a window onto ours that only holds keys starting with our prefix. A store that cannot be used (private
  // window, blocked site data) becomes a store in memory, so the page still works and only forgets on reload.
  const scoped = (name) => {
    let real
    try { real = window[name]; real.setItem(prefix + '?', '1'); real.removeItem(prefix + '?') } catch { real = null }
    const memory = new Map()
    const keys = () => {
      if (!real) return [...memory.keys()]
      const out = []
      for (let i = 0; i < real.length; i++) { const k = real.key(i); if (k && k.startsWith(prefix)) out.push(k.slice(prefix.length)) }
      return out
    }
    const store = {
      get length() { return keys().length },
      key: (i) => keys()[i] ?? null,
      getItem: (k) => real ? real.getItem(prefix + k) : memory.has(k) ? memory.get(k) : null,
      setItem: (k, v) => { try { if (real) real.setItem(prefix + k, String(v)); else memory.set(k, String(v)) } catch { memory.set(k, String(v)) } },
      removeItem: (k) => { try { if (real) real.removeItem(prefix + k); else memory.delete(k) } catch { memory.delete(k) } },
      clear: () => { for (const k of keys()) store.removeItem(k) },
    }
    Object.defineProperty(window, name, { value: store, configurable: true })
    return store
  }
  const local = scoped('localStorage')
  const session = scoped('sessionStorage')

  // BeepBox calls history.replaceState(null, '', location.pathname) after every edit, which would drop any query from
  // the address. It may keep its history state, but the address stays what it was when the page opened.
  const replace = history.replaceState.bind(history)
  history.replaceState = (state) => replace(state, '')
  history.pushState = (state) => replace(state, '')

  // BeepBox's own settings: song data never in the address, one octave, and the grid with nothing else beside it.
  const prefs = { displayBrowserUrl: 'false', visibleOctaves: String(settings.grid.octaves), layout: settings.grid.layout,
    showScrollBar: 'false', alwaysShowSettings: 'false', enableChannelMuting: 'false', autoPlay: 'false', autoFollow: 'true',
    enableNotePreview: 'true', notesOutsideScale: 'false', showLetters: 'false', showFifth: 'false', showChannels: 'false',
    enableMidi: 'false', showRecordButton: 'false', defaultScale: settings.grid.scale }
  for (const [k, v] of Object.entries(prefs)) local.setItem(k, v)

  await new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'beepbox_editor.min.js'
    s.onload = resolve
    s.onerror = reject
    document.head.append(s)
  })
  const { Song, Note, Synth, Config, EditorConfig, SongEditor } = window.beepbox

  const octave = 4
  const bottom = 12 * Math.max(0, Math.min(Config.pitchOctaves - settings.grid.octaves, Math.ceil(octave - 0.5 * settings.grid.octaves)))
  const soundValue = (name) => EditorConfig.nameToPresetValue(name)

  // The tune is written as BeepBox's own song text, the start of its undo list, so Undo never removes the tune itself.
  const tune = (p) => {
    const song = new Song()
    song.pitchChannelCount = 1
    song.noiseChannelCount = 0
    song.channels.length = 1
    song.barCount = 1
    song.loopStart = 0
    song.loopLength = 1
    song.beatsPerBar = settings.grid.beats
    song.tempo = p.tempo
    song.scale = Config.scales.findIndex((s) => s.name === settings.grid.scale)
    const channel = song.channels[0]
    channel.octave = octave
    channel.bars = [1]
    const value = soundValue(p.sounds[0])
    const instrument = channel.instruments[0]
    instrument.fromJsonObject(EditorConfig.valueToPreset(value).settings, false, 1)
    instrument.preset = value
    instrument.volume = 0
    channel.patterns[0].notes = p.tune.map(([row, beat, beats]) =>
      new Note(bottom + row, beat * Config.partsPerBeat, (beat + beats) * Config.partsPerBeat, Config.noteSizeMax))
    return song.toBase64String()
  }
  const start = tune(preset)
  if (session.getItem('currentUndoIndex') == null) {
    session.setItem('currentUndoIndex', '0')
    session.setItem('oldestUndoIndex', '0')
    session.setItem('newestUndoIndex', '0')
    session.setItem('0', JSON.stringify({ state: null, hash: start }))
  }

  const editor = window.editor = new SongEditor(document.getElementById('beepboxEditorContainer'))
  const doc = editor.doc
  document.documentElement.dataset.ready = 'true'

  const $ = (id) => document.getElementById(id)
  const words = settings.words
  const playButton = () => document.querySelector('.playButton')
  const soundSelect = () => [...document.querySelectorAll('.instrument-settings-area select')]
    .find((e) => [...e.options].some((o) => o.value === String(soundValue(preset.sounds[0]))))
  const pattern = () => doc.song.channels[0].patterns[0]
  // BeepBox's undo keeps the song as it was after each recorded change, so recording is what makes Undo bring notes back.
  const record = () => { doc.record({ isNoop: () => false, commit() {} }); doc.notifier.changed() }

  // The help goes from the first note to the first Play, and then it is gone. An opened tune with changes in it needs no first step.
  let step = doc.song.toBase64String() === start ? 'first' : 'done', brief
  const help = (text = step === 'done' ? '' : words[step]) => { $('hint').textContent = text }
  const show = () => {
    const on = doc.synth.playing
    $('play').setAttribute('aria-pressed', on)
    $('play').querySelector('span').textContent = on ? words.stop : words.start
  }
  const toggle = () => {
    playButton().click()
    if (doc.synth.playing && step === 'play') step = 'done'
    show()
    help()
  }
  const stop = () => { if (doc.synth.playing) playButton().click(); show() }
  $('play').addEventListener('click', toggle)
  doc.notifier.watch(show)
  help()

  const scale = Config.scales.find((s) => s.name === settings.grid.scale).flags
  const rows = Array.from({ length: 12 * settings.grid.octaves + 1 }, (_, i) => bottom + 12 * settings.grid.octaves - i).filter((p) => scale[p % 12])
  const grid = window.noteGrid($('grid'), {
    rows, beats: settings.grid.beats, part: Config.partsPerBeat, look: settings.look, most: Config.maxChordSize, Note, size: Config.noteSizeMax,
    notes: () => pattern().notes,
    playhead: () => doc.synth.playing ? doc.synth.playhead % 1 : null,
    heard: (pitch) => {
      doc.synth.maintainLiveInput()
      if (!doc.synth.playing) doc.performance.setTemporaryPitches([pitch], Config.partsPerBeat)
    },
    changed: (what) => {
      clearTimeout(brief)
      if (what === 'put' && step === 'first') step = doc.synth.playing ? 'done' : 'play'
      record()
      help()
    },
    full: () => { clearTimeout(brief); help(words.full); brief = setTimeout(help, 4000) },
  })

  addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) doc.redo(); else doc.undo() }
    else if (e.key === ' ' && e.target !== $('play')) { e.preventDefault(); toggle() }
  })

  // The tune as a sound file, played by BeepBox itself faster than it sounds. It is made in one go, so the click that asked still counts.
  const saveSound = () => {
    const { name, rounds, samplesPerSecond } = settings.file
    const synth = new Synth(doc.song)
    synth.samplesPerSecond = samplesPerSecond
    synth.loopRepeatCount = rounds - 1
    const length = Math.ceil(synth.getSamplesPerBar() * synth.getTotalBars(true, true))
    const left = new Float32Array(length), right = new Float32Array(length)
    synth.synthesize(left, right, length)
    const bytes = new DataView(new ArrayBuffer(44 + 4 * length))
    const text = (at, s) => { for (let i = 0; i < s.length; i++) bytes.setUint8(at + i, s.charCodeAt(i)) }
    text(0, 'RIFF'); bytes.setUint32(4, 36 + 4 * length, true); text(8, 'WAVEfmt '); bytes.setUint32(16, 16, true)
    bytes.setUint16(20, 1, true); bytes.setUint16(22, 2, true); bytes.setUint32(24, samplesPerSecond, true); bytes.setUint32(28, 4 * samplesPerSecond, true)
    bytes.setUint16(32, 4, true); bytes.setUint16(34, 16, true); text(36, 'data'); bytes.setUint32(40, 4 * length, true)
    const level = (v) => Math.round(Math.max(-1, Math.min(1, v)) * 32767)
    for (let i = 0; i < length; i++) { bytes.setInt16(44 + 4 * i, level(left[i]), true); bytes.setInt16(46 + 4 * i, level(right[i]), true) }
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([bytes], { type: 'audio/wav' }))
    link.download = name
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 60000)
  }

  // Work kept or opened from outside is BeepBox's own song text. Only a tune this page can show and play is let in.
  const known = Object.values(settings.presets).flatMap((p) => p.sounds).map(soundValue)
  const open = (text) => {
    if (typeof text !== 'string' || !text) throw new TypeError('not a tune')
    const song = new Song(text), notes = song.channels[0]?.patterns[0]?.notes ?? []
    if (song.getChannelCount() !== 1 || song.barCount !== 1 || song.beatsPerBar !== settings.grid.beats || !known.includes(song.channels[0].instruments[0].preset) ||
      !notes.every((n) => n.pitches.every((p) => rows.includes(p)))) throw new TypeError('not a tune of this app')
    stop()
    doc.song.fromBase64String(text)
    record()
    step = 'done'
    help()
  }

  window.posePointerPage = {
    actions: [
      { label: 'Play or stop', run: toggle, on: () => doc.synth.playing },
      { label: 'Undo', run: () => doc.undo() },
      { label: 'Clear', run: () => { pattern().notes.length = 0; record() } },
      { label: 'Next sound', run: () => {
        const select = soundSelect()
        const now = preset.sounds.map(soundValue).indexOf(doc.song.channels[0].instruments[0].preset)
        select.value = String(soundValue(preset.sounds[(now + 1) % preset.sounds.length]))
        select.dispatchEvent(new Event('change'))
      } },
    ],
    // Every change is kept in this browser tab under our own key, so leaving loses nothing.
    leave: () => '',
    cameraWindow: { maxHeight: 112 },
    // For the shared Save button: the tune as text and back, and the sound file.
    work: { save: () => doc.song.toBase64String(), open },
    saveSound,
  }

  // Leaving stops the sound and lets the audio go. BeepBox keeps its own copy of the song, so nothing is lost.
  const quiet = () => {
    stop()
    doc.synth.pause?.()
    doc.synth.deactivateAudio?.()
  }
  addEventListener('pagehide', quiet)
  document.addEventListener('visibilitychange', () => { if (document.hidden) quiet() })
  window.__beatpad = { pattern, start, bottom, quiet, grid }
})()
