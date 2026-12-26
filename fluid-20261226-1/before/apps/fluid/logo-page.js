/* global URL, document, fetch, localStorage, location */
/* global idbKeyval, logoForm, window */
// The page where a person gives their own words. Kept in this browser's own store and sent nowhere.
(() => {
    const $ = id => document.getElementById(id), store = idbKeyval.createStore('fluid-logo', 'logo');
    const LOOK = 'posepointer.fluid.v3'; // the kept choices of lighter.js: the letters belong to them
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
    const had = idbKeyval.get('own', store).catch(() => null);
    // For a copy that takes more than words: what a person gave there goes in place of the words.
    window.fluidLogoPage = { say, had, get chosen() { return !!next; }, give(what, picture) { $('words').value = ''; asked++; show(what, picture); } };
    const kept = () => { try { return JSON.parse(localStorage.getItem(LOOK)) ?? {}; } catch { return {}; } };
    async function showWords() {
        const words = $('words').value.split('\n').map(l => l.trim()).filter(Boolean).slice(0, 2).join('\n'), mine = ++asked;
        const picture = words && kinds[kind] ? await logoForm.write(words, kind, kinds[kind]) : null;
        if (mine === asked) show(words ? { words } : null, picture);
    }
    $('words').addEventListener('input', () => {
        say('');
        showWords();
    });
    const use = where => async () => {
        try { await idbKeyval.set('own', next, store); localStorage.setItem(LOOK, JSON.stringify({ ...kept(), logo: 'own', look: { ...kept().look, letters: kind, size } })); location.assign(where()); } catch { say('This browser does not keep things, so your words cannot be used here.', true); }
    };
    $('use').addEventListener('click', use(() => $('back').href));
    $('booth').addEventListener('click', use(() => { const to = new URL($('back').href); to.searchParams.set('venue', 1); return to.href; }));
    (async () => {
        const { logo } = await (await fetch('settings.json')).json(), words = await had;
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
        if (words?.words && !next && !$('words').value) $('words').value = words.words;
        if ($('words').value) showWords();
    })();
})();
