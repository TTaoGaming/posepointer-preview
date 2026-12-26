/* global document, logoForm, fluidBrandFile, fluidLogoPage */
// The part of that page where a person gives a logo or a picture: the file is read by brand.js, which says in plain words what is wrong
// with one it cannot use, and is kept in this browser's own store. It is sent nowhere.
(() => {
    const { say, give, had } = fluidLogoPage, DARK = { ground: '#000000', light: false };
    function small(canvas) { // at most 1200 dots, which is as large as it is ever shown
        const k = Math.min(1, 1200 / Math.max(canvas.width, canvas.height)), c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(canvas.width * k)); c.height = Math.max(1, Math.round(canvas.height * k));
        const pen = c.getContext('2d');
        pen.imageSmoothingQuality = 'high';
        pen.drawImage(canvas, 0, 0, c.width, c.height);
        return c;
    }
    function shown(canvas) {
        const form = logoForm.on(canvas, 'drawing', DARK); // as the paint will show it, and what there is to know about it
        give({ picture: canvas.toDataURL('image/png') }, form.picture);
        return form.tells;
    }
    document.getElementById('file').addEventListener('change', async e => {
        const [file] = e.target.files;
        e.target.value = '';
        if (!file) return;
        say('Opening…');
        try {
            const own = await fluidBrandFile.read(file), tells = shown(small(own));
            // What the preview may show wrong without anybody noticing comes first, and in the color of a fault.
            if (own.letters) tells.unshift('The words in this SVG are live text, so they may stand here in another font. Are these not your letters? Turn the text into outlines, or save the logo as PNG.');
            if (own.night) tells.unshift('The black background was taken out, and parts of the logo that are as dark as it went too. If something is missing here, use a PNG or SVG without a background.');
            say(tells.join(' '), own.letters);
        } catch (error) { give(null); say(error.message, true); }
    });
    // The logo that is in use is there again, so that only its size can be changed.
    void had.then(async kept => {
        if (!kept?.picture) return;
        const image = document.createElement('img');
        image.src = kept.picture;
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = image.naturalWidth; canvas.height = image.naturalHeight;
        canvas.getContext('2d').drawImage(image, 0, 0);
        if (!fluidLogoPage.chosen) shown(canvas);
    }).catch(() => {});
})();
