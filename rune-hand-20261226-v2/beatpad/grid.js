/* global addEventListener, devicePixelRatio, requestAnimationFrame, window */
// The note grid: every spot on it belongs to one square, and a press puts one note, one beat long, in that square.
// While the press lasts the note goes along to the square under it; letting go leaves it there. A press on a note that is let go
// in the same square takes the note away. It gets ordinary presses and knows nothing about hands. The notes themselves are
// BeepBox's own: this file only reads and writes the pattern it is given.
//   rows    pitches from the top row down        beats   how many columns        part    BeepBox's parts in one beat
//   look    colors and sizes from beatpad.json   most    how many notes BeepBox can sound together
//   notes() the pattern's note list              playhead() 0 to 1 while playing, otherwise null
//   changed(), heard(pitch), full()              after a change; to sound a note; when a column has no room
window.noteGrid = (canvas, { rows, beats, part, look, most, Note, size, notes, playhead, changed, heard, full }) => {
  const g = canvas.getContext('2d')
  const held = new Map() // pointerId -> {from, at}: the note it took along (or null) and the square it is over

  const box = () => canvas.getBoundingClientRect()
  /** The square under a point. A press stays with its square until it is clearly over the next one, so a trembling hand does not flicker. */
  const squareAt = (x, y, old) => {
    const b = box()
    const along = (v, n, was) => {
      if (was !== undefined && v > was - look.stay && v < was + 1 + look.stay) return was
      return Math.max(0, Math.min(n - 1, Math.floor(v)))
    }
    return { row: along((y - b.top) / b.height * rows.length, rows.length, old?.row), beat: along((x - b.left) / b.width * beats, beats, old?.beat) }
  }
  const same = (a, b) => !!a && !!b && a.row === b.row && a.beat === b.beat
  const over = (n, beat) => n.start < (beat + 1) * part && n.end > beat * part
  const noteAt = ({ row, beat }) => notes().find((n) => over(n, beat) && n.pitches.includes(rows[row]))

  const take = (square) => {
    const n = noteAt(square)
    if (!n) return
    n.pitches.splice(n.pitches.indexOf(rows[square.row]), 1)
    if (!n.pitches.length) notes().splice(notes().indexOf(n), 1)
  }
  /** BeepBox plays one chord at a time, so notes in the same beat are one BeepBox note. A longer note there is cut at this beat. */
  const put = ({ row, beat }) => {
    const list = notes(), start = beat * part, end = start + part, here = list.filter((n) => over(n, beat))
    const chord = [...new Set(here.flatMap((n) => n.pitches))]
    if (chord.includes(rows[row])) return true
    if (chord.length >= most) return false
    const piece = (pitches, a, b) => { const n = new Note(pitches[0], a, b, size); n.pitches = [...pitches]; return n }
    const rest = here.flatMap((n) => [n.start < start && piece(n.pitches, n.start, start), n.end > end && piece(n.pitches, end, n.end)]).filter(Boolean)
    const all = [...list.filter((n) => !here.includes(n)), ...rest, piece([...chord, rows[row]], start, end)].sort((a, b) => a.start - b.start)
    list.splice(0, list.length, ...all)
    return true
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button) return
    e.preventDefault()
    const at = squareAt(e.clientX, e.clientY)
    held.set(e.pointerId, { from: noteAt(at) ? at : null, at })
    if (!noteAt(at)) heard(rows[at.row])
  })
  addEventListener('pointermove', (e) => {
    const h = held.get(e.pointerId)
    if (!h) return
    const at = squareAt(e.clientX, e.clientY, h.at)
    if (same(at, h.at)) return
    if (at.row !== h.at.row) heard(rows[at.row])
    h.at = at
    h.moved = true
  })
  addEventListener('pointerup', (e) => {
    const h = held.get(e.pointerId)
    if (!h) return
    held.delete(e.pointerId)
    if (h.from && !h.moved) { take(h.from); changed('gone'); return }
    if (same(h.from, h.at)) return
    if (h.from && noteAt(h.from)) take(h.from)
    if (put(h.at)) { changed('put'); return }
    if (h.from) put(h.from)
    full()
  })
  addEventListener('pointercancel', (e) => held.delete(e.pointerId))

  const draw = () => {
    const b = box(), ratio = devicePixelRatio, w = Math.round(b.width * ratio), h = Math.round(b.height * ratio)
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    if (w && h) {
      const cw = b.width / beats, ch = b.height / rows.length, gap = look.gap, now = playhead()
      g.setTransform(ratio, 0, 0, ratio, 0, 0)
      g.fillStyle = look.back
      g.fillRect(0, 0, b.width, b.height)
      const tile = (beat, row, long, fill, line) => {
        g.beginPath()
        g.roundRect(beat * cw + gap / 2, row * ch + gap / 2, long * cw - gap, ch - gap, look.corner)
        if (fill) { g.fillStyle = fill; g.fill() }
        if (line) { g.strokeStyle = line; g.lineWidth = look.line; g.stroke() }
      }
      const at = now === null ? -1 : Math.floor(now * beats)
      for (let row = 0; row < rows.length; row++) for (let beat = 0; beat < beats; beat++) {
        tile(beat, row, 1, beat === at ? look.playing : rows[row] % 12 ? look.square : look.home)
      }
      const gone = [...held.values()].filter((p) => p.from && p.moved).map((p) => p.from)
      for (const n of notes()) for (const pitch of n.pitches) {
        const row = rows.indexOf(pitch)
        if (row < 0 || gone.some((s) => s.row === row && over(n, s.beat))) continue
        const sounding = now !== null && now * beats * part >= n.start && now * beats * part < n.end
        tile(n.start / part, row, (n.end - n.start) / part, sounding ? look.sounding : look.note)
      }
      for (const p of held.values()) tile(p.at.beat, p.at.row, 1, p.from && !p.moved ? null : look.note, look.held)
    }
    requestAnimationFrame(draw)
  }
  draw()
  return {
    /** The middle of a square on the page, counted from the bottom row and the first beat. For the checks. */
    middle: (row, beat) => { const b = box(); return [b.left + (beat + .5) * b.width / beats, b.top + (rows.length - row - .5) * b.height / rows.length] },
    pitches: rows,
    held,
  }
}
