/* global URL, document, fetch, localStorage, location */
/* global fluidBrandFile, idbKeyval, logoForm */
// The page where a person gives their own logo, drawing or words. Kept in this browser's own store and sent nowhere. brand.js opens the file
// and says in plain words what is wrong with one it cannot use.
(() => {
    const $ = id => document.getElementById(id), store = idbKeyval.createStore('fluid-logo', 'logo');
    const DARK = { ground: '#000000', light: false }, LOOK = 'posepointer.fluid.v3'; // the kept choices of lighter.js: the letters belong to them
    let next = null, kinds = {}, kind, size, asked = 0;
    // In a copy of this one app (store/pack.py) the paint is that copy's first page, two folders up.
    if (/\/apps\/fluid\/[^/]*$/.test(location.pathname)) $('back').href = '../../index.html';

    function say(text, bad = false) { $('status').textContent = text; $('status').classList.toggle('bad', bad); }
    function show(what, picture) {
        next = what;
        $('use').disabled = $('booth').disabled = !what;
        $('shown').hidden = !picture;
        $('shown').replaceChildren(...picture ? [picture] : []);
        $('letters').hidden = !what?.words;
    }
    const kept = () => { try { return JSON.parse(localStorage.getItem(LOOK)) ?? {}; } catch { return {}; } };
    async function showWords() {
        const words = $('words').value.split('\n').map(l => l.trim()).filter(Boolean).slice(0, 2).join('\n'), mine = ++asked;
        const picture = words && kinds[kind] ? await logoForm.write(words, kind, kinds[kind]) : null;
        if (mine === asked) show(words ? { words } : null, picture);
    }
    function small(canvas) { // at most 1200 dots, which is as large as it is ever shown
        const k = Math.min(1, 1200 / Math.max(canvas.width, canvas.height)), c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(canvas.width * k)); c.height = Math.max(1, Math.round(canvas.height * k));
        const pen = c.getContext('2d');
        pen.imageSmoothingQuality = 'high';
        pen.drawImage(canvas, 0, 0, c.width, c.height);
        return c;
    }
    $('words').addEventListener('input', () => {
        say('');
        showWords();
    });
    $('file').addEventListener('change', async e => {
        const [file] = e.target.files;
        e.target.value = '';
        if (!file) return;
        say('Opening…');
        try {
            const canvas = small(await fluidBrandFile.read(file));
            const form = logoForm.on(canvas, 'drawing', DARK); // as the paint will show it, and what there is to know about it
            $('words').value = '';
            asked++;
            show({ picture: canvas.toDataURL('image/png') }, form.picture);
            say(form.tells.join(' '));
        } catch (error) { show(null); say(error.message, true); }
    });
    const use = where => async () => {
        try { await idbKeyval.set('own', next, store); localStorage.setItem(LOOK, JSON.stringify({ ...kept(), logo: 'own', look: { ...kept().look, letters: kind, size } })); location.assign(where()); } catch { say('This browser does not keep things, so your words cannot be used here.', true); }
    };
    $('use').addEventListener('click', use(() => $('back').href));
    $('booth').addEventListener('click', use(() => { const to = new URL($('back').href); to.searchParams.set('venue', 1); return to.href; }));
    (async () => {
        const { logo } = await (await fetch('settings.json')).json(), had = await idbKeyval.get('own', store).catch(() => null);
        // The free copy takes words; a logo or picture of one's own comes with the paid one: settings.json, logo.pictures.
        if (logo.pictures) { $('picture').hidden = false; $('title').textContent = document.title = 'Your logo or words in the paint'; } else $('file').remove();
        kinds = logo.letters;
        const look = kept().look ?? {}, buttons = (what, group, start, picked) => {
            const now = Object.hasOwn(group, look[what]) ? look[what] : start;
            for (const [name, { label }] of Object.entries(group)) {
                const button = Object.assign(document.createElement('input'), { type: 'radio', name: what, id: `${what}-${name}`, checked: name === now });
                button.addEventListener('change', () => picked(name));
                $(what).append(button, Object.assign(document.createElement('label'), { htmlFor: button.id, textContent: label }));
            }
            return now;
        };
        kind = buttons('letters', kinds, logo.startLetters, name => { kind = name; showWords(); });
        size = buttons('size', logo.sizes, logo.startSize, name => { size = name; });
        if (had?.words && !next && !$('words').value) $('words').value = had.words;
        if ($('words').value) showWords();
    })();
})();
