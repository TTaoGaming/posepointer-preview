"""Music maker in a real browser, in the real shell, with a made-up hand in place of the camera's: the lines a person would notice.
usage: python3 -B site/apps/beatpad/checks/hand.check.py <built site> [--size 1280x720] [--plant <name>] [--pictures <folder>]
Without --size it runs a laptop, a phone and a phone on its side. Each plant puts one fault into the served files and must end in FAIL.
Needs playwright. The hand is drawn from numbers (flagship/hands-check/tracks.py): real hands, real cameras, Safari and how it
sounds to an ear are not covered.
The last column is pressed with a left hand. With a right hand there the little finger is at the edge of the camera picture, and on a
390x844 phone with a trembling hand about one press in seven never reaches the app (12-24: 4 of 27; left hand 0 of 18). That is the
shell's part, not the app's, so it is reported there and not checked here."""
import argparse, json, mimetypes, random, struct, sys, tempfile
from pathlib import Path
from urllib.parse import unquote, urlsplit
root = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(root / 'flagship/hands-check'))
import harness, tracks
from playwright.sync_api import sync_playwright

# name: (line that must notice, file, what stands there, what is put in its place)
PLANTS = {
    'half': ('NOTE', 'grid.js', 'end = start + part,', 'end = start + part / 2,'),
    'shift': ('NOTE', 'grid.js', 'Math.floor(v))', 'Math.floor(v + .6))'),
    'palm': ('REST', '', '', ''),  # an open hand never reaches the app as a press, so here the resting hand itself points
    'nohint': ('HINT', 'beatpad.js', "$('hint').textContent = text", "void text"),
    'deadplay': ('PLAY', 'beatpad.js', "$('play').addEventListener('click', toggle)", ''),
    'noundo': ('UNDO', 'beatpad.js', "{ label: 'Undo', run: () => doc.undo() }", "{ label: 'Undo', run: () => {} }"),
    'covered': ('CLEAR', 'beatpad.css', 'var(--camera-', 'var(--none-'),
    'fetch': ('INSIDE', 'beepbox_editor.min.js', 'e.src="data:,"', 'e.src="https://cdn.jsdelivr.net/npm/lamejs@1.2.0/lame.min.js"'),
    'keepnote': ('TAKE', 'grid.js', 'if (h.from && !h.moved) { take(h.from)', 'if (h.from && !h.moved) {'),
    'copy': ('MOVE', 'grid.js', 'if (h.from && noteAt(h.from)) take(h.from)', ''),
    'nofull': ('FULL', 'grid.js', 'if (chord.length >= most) return false', 'if (chord.length >= most) return true'),
    'one': ('TWO', 'grid.js', "held.set(e.pointerId,", "held.clear(); held.set(e.pointerId,"),
    'mute': ('FILE', 'beatpad.js', 'synth.synthesize(left, right, length)', ''),
    'anytune': ('OPEN', 'beatpad.js', "throw new TypeError('not a tune of this app')", ';'),
    'forget': ('KEEP', 'beatpad.js', "record()\n      help()\n    },", "help()\n    },"),
}
ask = argparse.ArgumentParser()
ask.add_argument('site', type=Path)
ask.add_argument('--size', action='append')
ask.add_argument('--plant', choices=PLANTS)
ask.add_argument('--pictures', type=Path)
ask = ask.parse_args()
only, *change = PLANTS[ask.plant] if ask.plant else (None, '', '', '')
sizes = [tuple(map(int, s.split('x'))) for s in ask.size or (['1280x720'] if ask.plant else ['1280x720', '390x844', '844x390'])]
HOME, HZ = 'https://posepointer.com/', 60
reach = json.loads((ask.site / 'whiteboard/shell-look.json').read_text())['handReach']
bad = 0


def say(line, good, got=''):
    global bad
    bad += not good
    print('PASS' if good else 'FAIL', line, '' if good else got, flush=True)


def run(pw, W, H, tmp):
    print(f'-- {W}x{H}')
    wanted = lambda *lines: not only or only in lines
    browser = pw.chromium.launch(args=['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', f'--use-file-for-fake-video-capture={tmp}/cam.y4m', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'])
    outside, errors, used = [], [], []

    def serve(route):
        url = urlsplit(route.request.url)
        if url.hostname != 'posepointer.com':
            outside.append(route.request.url)
            return route.abort()
        name = unquote(url.path)[1:]
        name += 'index.html' if not name or name.endswith('/') else ''
        file = ask.site / name
        if not file.is_file():
            return route.fulfill(status=404, body='')
        body = harness.FAKE_VISION.encode() if name == 'whiteboard/' + harness.VISION else file.read_bytes()
        if change[0] and name == 'beatpad/' + change[0]:
            if change[1].encode() not in body:
                sys.exit('CANNOT CHECK: the plant no longer fits: ' + change[1])
            used.append(name)
            body = body.replace(change[1].encode(), change[2].encode())
        kinds = {'.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json'}
        route.fulfill(body=body, content_type=kinds.get(file.suffix) or mimetypes.guess_type(name)[0] or 'application/octet-stream')

    context = browser.new_context(viewport=dict(width=W, height=H), has_touch=True, service_workers='block', permissions=['camera'], accept_downloads=True)
    context.add_init_script("window.blocked=[];addEventListener('securitypolicyviolation',e=>blocked.push(e.blockedURI))")
    page = context.new_page()
    page.on('pageerror', lambda e: errors.append(str(e)[:200]))
    page.route('**/*', serve)

    def enter():
        page.goto(HOME + 'whiteboard/?tester=beatpad')
        page.locator('html[data-p1-ready=true]').wait_for(state='attached')
        page.locator('#start').click()
        page.locator('#app').wait_for()
        for _ in range(100):
            frame = next((f for f in page.frames if urlsplit(f.url).path.startswith('/beatpad/')), None)
            if frame and frame.evaluate('() => !!window.__beatpad && !!window.posePointerPage'):
                break
            page.wait_for_timeout(100)
        page.wait_for_timeout(2500)
        return frame
    app = enter()
    corner = page.evaluate("() => { const b = document.querySelector('#app').getBoundingClientRect(); return [b.x, b.y] }")
    steps = app.evaluate('() => __beatpad.grid.pitches.map(p => p - __beatpad.bottom).reverse()')
    notes = lambda: app.evaluate('() => __beatpad.pattern().notes.flatMap(n => n.pitches.map(p => [p - __beatpad.bottom, n.start / 24, n.end / 24])).sort((a, b) => a[1] - b[1] || a[0] - b[0])')
    act = lambda name: app.evaluate('name => { posePointerPage.actions.find(a => a.label === name).run() }', name)
    hint = lambda: app.evaluate("() => document.querySelector('#hint').textContent")
    level = lambda: app.evaluate("() => document.querySelector('#play').getAttribute('aria-pressed') === 'true' && editor.doc.synth.playing")

    def spot(step, beat):
        x, y = app.evaluate('([r, b]) => __beatpad.grid.middle(r, b)', [steps.index(step), beat])
        return corner[0] + x, corner[1] + y

    def middle(where, selector):
        b = where.locator(selector).first.bounding_box()
        return b['x'] + b['width'] / 2, b['y'] + b['height'] / 2
    far = (W * .5, H * .45)

    def hand(parts, shake=0, seed=1, picture=None, side='Right'):
        """parts: (ms, 'open', 'point' or None for no hand, from, to), played as if the camera had seen it."""
        dice, wire = random.Random(seed), []
        for ms, role, a, b in parts:
            n = round(ms * HZ / 1000)
            for k in range(n):
                frame = dict(t=len(wire) * 1000 / HZ, landmarks=[], worldLandmarks=[], handedness=[], gestures=[])
                if role:
                    u = k / n
                    u = u * u * (3 - 2 * u)
                    x, y = (a[i] + (b[i] - a[i]) * u + dice.gauss(0, shake) for i in (0, 1))
                    seen, world = tracks.place(side, role, .1 + x / W * .8, reach['top'] + y / H * (1 - reach['top'] - reach['bottom']))
                    frame.update(landmarks=[[dict(x=1 - q['x'], y=q['y'], z=q['z']) for q in seen]], worldLandmarks=[world],
                                 handedness=[[dict(categoryName=side, score=.98)]], gestures=[[dict(categoryName=tracks.GESTURE[role], score=.95)]])
                wire.append(frame)
        page.evaluate('wire => { globalThis.__track = {wire, hz: 60, t0: null, drops: []} }', wire)
        page.wait_for_timeout(len(wire) * 1000 / HZ - 500)
        if picture and ask.pictures:
            page.screenshot(path=ask.pictures / f'{picture}-{W}.png')
        page.wait_for_timeout(1100)

    def hold(at, ms=1700):
        hand([(200, None, 0, 0), (500, 'open', far, far), (500, 'open', far, at), (ms, 'open', at, at)])

    # with the hand
    if wanted('HINT'):
        say('HINT a line says what to do first', hint() == 'Point at a square to add a note.', hint())
    if wanted('CLEAR'):
        # the shell draws its camera window in the top right corner and says how large it is
        wide, tall = app.evaluate("() => ['--camera-w', '--camera-h'].map(n => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n)) || 0)")
        b = page.locator('#pill').bounding_box()
        boxes = {'camera': wide > 40 and tall > 40 and [W - wide, 0, W, tall], 'bar': [b['x'], b['y'], b['x'] + b['width'], b['y'] + b['height']]}
        for name in ('#grid', '#play'):
            b = app.locator(name).bounding_box()
            boxes[name] = [b['x'], b['y'], b['x'] + b['width'], b['y'] + b['height']]
        hits = lambda a, b: a[0] < b[2] - 1 and b[0] < a[2] - 1 and a[1] < b[3] - 1 and b[1] < a[3] - 1
        clear = all(boxes.values()) and not any(hits(boxes[a], boxes[b]) for a in ('camera', 'bar') for b in ('#grid', '#play')) and not hits(boxes['#grid'], boxes['#play']) \
            and all(b[0] >= -1 and b[1] >= -1 and b[2] <= W + 1 and b[3] <= H + 1 for b in boxes.values())
        say('CLEAR grid and Play are whole, and free of the camera window and the bar', clear, boxes)
    act('Clear')
    if wanted('REST'):
        at = spot(4, 3)
        rest = 'point' if ask.plant == 'palm' else 'open'
        hand([(300, None, 0, 0), (500, 'open', far, far), (600, 'open', far, at), (2500, rest, at, at), (500, 'open', at, spot(7, 5))], 3, picture='rest')
        say('REST an open hand over the grid adds nothing', notes() == [], notes())
    if wanted('NOTE'):
        shake = 5 if W >= 1000 or H >= 800 else 3
        for i, (step, beat, early) in enumerate(((9, 2, False), (0, 0, True), (12, 7, False), (4, 5, True))):
            act('Clear')
            at = spot(step, beat)
            near = tuple(far[k] + (at[k] - far[k]) * .75 for k in (0, 1))
            go = [(500, 'open', far, near), (250, 'point', near, at)] if early else [(700, 'open', far, at), (300, 'open', at, at)]
            hand([(300, None, 0, 0), (600, 'open', far, far), *go, (500, 'point', at, at), (500, 'open', at, at)], shake, i + 1, f'note{i}', 'Left' if beat == 7 else 'Right')
            say(f'NOTE row {steps.index(step) + 1} beat {beat + 1}: one note, one beat, in the square pointed at{" (finger out on the way)" if early else ""}', notes() == [[step, beat, beat + 1]], notes())
        if wanted('HINT'):
            say('HINT then it says to press Play', hint() == 'Now press Play.', hint())
    if wanted('PLAY'):
        hold(middle(app, '#play'))
        say('PLAY a hand held over Play starts it', level(), 'not playing')
        if wanted('HINT'):
            say('HINT is gone after the first Play', hint() == '', hint())
        hold(middle(app, '#play'))
        say('PLAY held again, it stops', not app.evaluate('() => editor.doc.synth.playing'), 'still playing')
    if wanted('UNDO'):
        app.evaluate('() => editor.doc.synth.playing && document.querySelector("#play").click()')
        act('Clear')
        page.wait_for_timeout(300)
        x, y = spot(7, 4)
        page.mouse.click(x, y)
        before = notes()
        menu = page.locator('#pill [data-action]', has_text='Menu').first.bounding_box()
        hold((menu['x'] + menu['width'] / 2, menu['y'] + menu['height'] / 2))
        undo = page.locator('#panel wa-button:visible', has_text='Undo').first
        if undo.count():
            undo.scroll_into_view_if_needed()
            b = undo.bounding_box()
            hold((b['x'] + b['width'] / 2, b['y'] + b['height'] / 2), 2200)
        if ask.pictures:
            page.screenshot(path=ask.pictures / f'menu-{W}.png')
        say('UNDO in Menu, both by hand, takes the last note back', before == [[7, 4, 5]] and notes() == [], [before, notes()])
        page.keyboard.press('Escape')

    # the same presses as touch, without a camera's hand: every rule of the grid
    page.evaluate('() => { globalThis.__track = null }')
    app.evaluate("""() => { window.press = (type, id, [x, y]) => { const c = document.querySelector('#grid'); c.dispatchEvent(new PointerEvent(type, {pointerId: id, pointerType: 'touch', clientX: x, clientY: y, buttons: type === 'pointerup' ? 0 : 1, bubbles: true, cancelable: true})) }
      window.square = (step, beat) => __beatpad.grid.middle(__beatpad.grid.pitches.map(p => p - __beatpad.bottom).reverse().indexOf(step), beat)
      window.tap = (step, beat) => { press('pointerdown', 7, square(step, beat)); press('pointerup', 7, square(step, beat)) } }""")
    grid = lambda code: (act('Clear'), app.evaluate('() => {' + code + '}'), notes())[2]
    if wanted('TAKE'):
        got = grid('tap(4,2);tap(9,2);tap(4,2)')
        say('TAKE a press on a note takes that note out and no other', got == [[9, 2, 3]], got)
    if wanted('MOVE'):
        got = grid("tap(4,2);press('pointerdown',7,square(4,2));press('pointermove',7,square(7,3));press('pointermove',7,square(9,5));press('pointerup',7,square(9,5))")
        say('MOVE a note goes along with the press and keeps its length', got == [[9, 5, 6]], got)
    if wanted('FULL'):
        got = grid('for (const s of [0,2,4,7,9]) tap(s,1)')
        say('FULL a fifth note in a column is refused in words', len(got) == 4 and 'full' in hint(), [got, hint()])
    if wanted('TWO'):
        got = grid("press('pointerdown',7,square(0,1));press('pointerdown',8,square(12,6));press('pointerup',7,square(0,1));press('pointerup',8,square(12,6))")
        say('TWO presses at the same time are two notes', got == [[0, 1, 2], [12, 6, 7]], got)
        got = grid("press('pointerdown',7,square(0,1));press('pointercancel',7,square(0,1))")
        say('TWO a press that is lost leaves nothing', got == [], got)
    if wanted('FILE', 'INSIDE'):
        grid('tap(4,2)')
        with page.expect_download() as wait:
            app.evaluate('() => { const [a, b] = "posePointerPage.saveSound".split("."); window[a][b]() }')
        body = Path(wait.value.path()).read_bytes()
        rate, size = struct.unpack_from('<I', body, 24)[0], struct.unpack_from('<I', body, 40)[0]
        wave = struct.unpack(f'<{size // 2}h', body[44:]) if len(body) == 44 + size else ()
        seconds, peak = len(wave) / 2 / rate, max(map(abs, wave), default=0) / 32768
        bar = 8 * 60 / app.evaluate('() => editor.doc.song.tempo')
        if wanted('FILE'):
            say('FILE is a whole, audible WAV, four rounds long', body[:4] == b'RIFF' and body[8:12] == b'WAVE' and seconds >= 4 * bar - .1 and .02 < peak < 1 and wait.value.suggested_filename.endswith('.wav'), [seconds, 4 * bar, peak])
    if wanted('OPEN'):
        kept = grid('tap(0,0);tap(7,3)') and app.evaluate('() => posePointerPage.work.save()')
        act('Clear')
        app.evaluate('text => posePointerPage.work.open(text)', kept)
        say('OPEN brings a kept tune back', notes() == [[0, 0, 1], [7, 3, 4]], notes())
        wrong = app.evaluate("""() => { const song = new beepbox.Song(); return ['', 7, song.toBase64String()].map(v => { try { posePointerPage.work.open(v); return 'taken' } catch (e) { return e.name } }) }""")
        say('OPEN refuses anything else and keeps the tune', wrong == ['TypeError'] * 3 and notes() == [[0, 0, 1], [7, 3, 4]], [wrong, notes()])
    if wanted('KEEP'):
        act('Clear')
        page.wait_for_timeout(500)  # BeepBox writes a little after the change: the note has to be written by its own change
        app.evaluate('() => tap(2, 6)')
        page.wait_for_timeout(500)
        app = enter()
        say('KEEP the tune is there after a reload', notes() == [[2, 6, 7]], notes())
    if wanted('INSIDE'):
        # BeepBox's own MP3 export is what used to reach for another site
        app.evaluate("""() => new Promise(done => { const all = document.createElement; let hit = false; document.createElement = function (kind, ...more) { const e = all.call(this, kind, ...more); if (kind === 'script') { hit = true; setTimeout(done, 400) } return e }
          try { const f = [...document.querySelectorAll('select')].find(s => [...s.options].some(o => o.value === 'export')); f.value = 'export'; f.dispatchEvent(new Event('change')); const p = document.querySelector('.promptContainer .prompt'); const s = [...p.querySelectorAll('select')].find(s => [...s.options].some(o => o.value === 'wav')); s.append(new Option('mp3', 'mp3')); s.value = 'mp3'; [...p.querySelectorAll('button')].find(b => /Export/.test(b.textContent)).click() } catch (e) { window.noExport = String(e) } setTimeout(done, 1500) })""")
        blocked = app.evaluate("() => blocked.filter(u => /^http/.test(u))")
        say('INSIDE nothing is asked of another site, by the page or by the MP3 export', not outside and not blocked and not app.evaluate('() => window.noExport'), [outside, blocked, app.evaluate('() => window.noExport')])
    if not only:
        say('no errors on the page', not errors, errors)
    if change[0] and not used:
        sys.exit('CANNOT CHECK: the planted file was not served')
    browser.close()


with sync_playwright() as pw, tempfile.TemporaryDirectory() as tmp:
    harness.write_y4m(tmp + '/cam.y4m', 30)
    for size in sizes:
        run(pw, *size, tmp)
print('FAIL' if bad else 'PASS', 'hand check' + (f', plant {ask.plant}' if ask.plant else ''))
sys.exit(bad > 0)
