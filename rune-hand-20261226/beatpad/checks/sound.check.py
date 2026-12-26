"""Writes site/apps/beatpad/sound-code.js (the sound code BeepBox would build with new Function, as a plain file) and checks it.
usage: python sound.check.py [preset ...]  fails when a sound is silent, a note press is silent, the wrong sound is selected,
                                           or the page rule is changed or blocks something (needs Playwright and Chromium)
       python sound.check.py capture       writes ../sound-code.js again; needed after a new sound or a new BeepBox
The page is served from the source folder; nothing goes to the network."""
import json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright, TimeoutError as Timeout
APP = Path(__file__).resolve().parent.parent; HOME = 'https://check.local/beatpad/'
# The page rule, as the whole line of index.html. A change to the rule has to be made here too, on purpose.
RULE = """<meta http-equiv="Content-Security-Policy" content="default-src 'self' data: blob:; script-src 'self' 'unsafe-inline' blob:; style-src 'self' 'unsafe-inline'; worker-src 'self' blob:; form-action 'none'">"""
SPY = """window.__made=[];const F=window.Function;const W=function(...a){__made.push(a.map(String));return F.apply(this,a)};W.prototype=F.prototype;window.Function=W;"""
# The analyser keeps its last block while the audio context is paused, so after a reset it is read only once the context
# clock has moved 0.06 s on (more than one block). Anything older would be the sound from before.
HEAR = """window.__a={peak:0,csp:0,from:new Map(),all:new Set()};window.__reset=()=>{__a.peak=0;for(const c of __a.all)__a.from.set(c,c.currentTime)};addEventListener('securitypolicyviolation',()=>__a.csp++,true);document.addEventListener('securitypolicyviolation',()=>__a.csp++);
const connect=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d,...r){if(d===this.context.destination){const c=this.context;__a.all.add(c);if(!c.__an){c.__an=c.createAnalyser();c.__an.fftSize=2048;const b=new Float32Array(2048);setInterval(()=>{if(c.currentTime<(__a.from.get(c)||0)+0.06)return;c.__an.getFloatTimeDomainData(b);for(const v of b)__a.peak=Math.max(__a.peak,Math.abs(v))},20);}connect.call(this,c.__an)}return connect.call(this,d,...r)};"""
MIME = {'.js': 'text/javascript', '.json': 'application/json', '.html': 'text/html', '.css': 'text/css', '.svg': 'image/svg+xml'}
SETTINGS = json.loads((APP / 'beatpad.json').read_text(encoding='utf-8'))
PRESETS = SETTINGS['presets']
HEARD = 0.01

def rule_kept():
    page = (APP / 'index.html').read_text(encoding='utf-8')
    lines = [line.strip() for line in page.splitlines() if 'content-security-policy' in line.lower()]
    return lines == [RULE] and page.find(RULE) < page.find('<script')

def run(browser, preset, capture):
    ctx = browser.new_context(viewport=dict(width=1280, height=720), bypass_csp=capture); pg = ctx.new_page(); errors = []
    def serve(route):
        url = route.request.url
        name = url[len(HOME):].split('?')[0] or 'index.html'
        f = APP / name
        if not url.startswith(HOME) or not f.is_file():
            return route.abort()
        body = f.read_bytes()
        if name == 'beatpad.json':
            d = json.loads(body); d['use'] = preset; body = json.dumps(d).encode()
        if capture and name == 'sound-code.js':
            body = b''  # the written file would answer BeepBox itself and the spy would record nothing
        route.fulfill(body=body, content_type=MIME.get(f.suffix, 'application/octet-stream'))
    pg.route('**/*', serve); pg.on('pageerror', lambda e: errors.append(str(e)[:150]))
    pg.add_init_script(HEAR + (SPY if capture else ''))
    pg.goto(HOME + '?own'); pg.wait_for_selector('html[data-ready=true]', timeout=30000)
    act = lambda label: pg.evaluate("l=>posePointerPage.actions.find(a=>a.label===l).run()", label)
    reset = lambda: pg.evaluate('()=>__reset()')
    peak = lambda: pg.evaluate('()=>__a.peak')
    heard = []; problems = []

    def silence(before):
        # A note still dying away must not count for the next sound.
        for _ in range(40):
            reset(); pg.wait_for_timeout(200)
            if peak() < 0.002:
                return
        problems.append('never went quiet before ' + before)

    def selected(sound, when):
        want, got = pg.evaluate("n=>[beepbox.EditorConfig.nameToPresetValue(n)??null, editor.doc.song.channels[0].instruments[0].preset]", sound)
        if want is None:
            problems.append('BeepBox has no sound named ' + sound)
        elif want != got:
            problems.append('%s %s: selected preset is %s, not %s' % (sound, when, got, want))

    sounds = PRESETS[preset]['sounds']
    pg.mouse.click(5, 5)
    # First the tune with each sound, while the grid still has it.
    for i, sound in enumerate(sounds):
        if i:
            act('Next sound'); pg.wait_for_timeout(300)
        selected(sound, 'at play')
        silence(sound); reset(); act('Play or stop'); pg.wait_for_timeout(2200); act('Play or stop')
        value = peak(); heard.append((sound, round(value, 3)))
        if not value > HEARD:
            problems.append(sound + ' is silent')
    # Then, on an empty grid, a press on every note of the scale with each sound. Each press must add that note and sound.
    act('Clear'); pg.wait_for_timeout(300)
    flags = pg.evaluate("n=>[...beepbox.Config.scales.find(s=>s.name===n).flags]", SETTINGS['grid']['scale'])
    top = 12 * SETTINGS['grid']['octaves']
    rows = [r for r in range(top + 1) if flags[r % 12]]
    bottom = pg.evaluate('()=>__beatpad.bottom')
    for sound in sounds:
        act('Next sound'); pg.wait_for_timeout(300)
        selected(sound, 'at note press')
        lowest = None
        for row in rows:
            what = '%s note press row %d' % (sound, row)
            silence(what); reset()
            pg.mouse.click(*pg.evaluate('([r,b])=>__beatpad.grid.middle(r,b)', [rows.index(row), 2]))
            try:
                pg.wait_for_function('h=>__a.peak>h', arg=HEARD, timeout=1000)
            except Timeout:
                pass
            value = peak(); lowest = value if lowest is None else min(lowest, value)
            added = pg.evaluate('()=>__beatpad.pattern().notes.map(n=>n.pitches[0])')
            if added != [bottom + row]:
                problems.append('%s: added pitches %s, not [%d]' % (what, added, bottom + row))
            if not value > HEARD:
                problems.append(what + ' is silent')
            act('Clear'); pg.wait_for_timeout(100)
        if lowest is None:
            problems.append(sound + ': no note was pressed')
        else:
            heard.append(('%s quietest of %d note presses' % (sound, len(rows)), round(lowest, 3)))
    made = pg.evaluate('()=>window.__made??[]'); csp = pg.evaluate('()=>__a.csp')
    ctx.close()
    return heard, problems, made, csp, errors

with sync_playwright() as p:
    b = p.chromium.launch(channel='chromium', args=['--autoplay-policy=no-user-gesture-required'])
    if sys.argv[1:] == ['capture']:
        all_made = {}; empty = []
        for preset in PRESETS:
            heard, problems, made, csp, errors = run(b, preset, True)
            for a in made:
                assert a[:-1] == ['Config', 'Synth'], a[:-1]
                all_made[a[-1]] = 1
            if not made:
                empty.append(preset)
            print(preset, 'built', len(made), 'errors', len(errors), errors[:1], 'problems', len(problems), problems[:3], 'heard', heard)
        if empty or not all_made:
            sys.exit('nothing recorded for %s: sound-code.js left as it was' % ', '.join(empty or ['any preset']))
        out = ['// Made by the maker of this app from BeepBox 3 (MIT, John Nesky): the sound code BeepBox builds as text while it runs, written out',
               '// ahead of time so the page rule (no eval) can stay as it is. Covers the sounds named in beatpad.json; a new sound needs this file made again.',
               ';(() => {', '  const made = new Map()', '  const add = (body, fn) => made.set(body, fn)']
        for body in sorted(all_made):
            out.append('  add(%s, function (Config, Synth) {\n%s\n  })' % (json.dumps(body), body))
        out += ['  const Real = window.Function', '  const Lookup = function (...args) { return made.get(args[args.length - 1]) ?? Real.apply(this, args) }',
                '  Lookup.prototype = Real.prototype', '  window.Function = Lookup', '})()', '']
        (APP / 'sound-code.js').write_text('\n'.join(out), encoding='utf-8', newline='\n')
        print('different pieces', len(all_made), 'file bytes', (APP / 'sound-code.js').stat().st_size)
    else:
        ok = rule_kept()
        print('PASS' if ok else 'FAIL', 'page rule line in index.html')
        for preset in sys.argv[1:] or PRESETS:
            heard, problems, _, csp, errors = run(b, preset, False)
            good = csp == 0 and not errors and not problems and bool(heard)
            ok &= good
            print('PASS' if good else 'FAIL', preset, 'rule violations', csp, 'errors', len(errors), errors[:1], heard)
            for line in problems[:12]:
                print('    ' + line)
            if len(problems) > 12:
                print('    and %d more' % (len(problems) - 12))
        sys.exit(0 if ok else 1)
