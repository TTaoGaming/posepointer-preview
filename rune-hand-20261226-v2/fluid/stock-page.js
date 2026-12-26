/* global document, window */
// What the stock app's script.js expects on its page and this page does not show: a counter of visits, its settings panel and its
// advertisement for the phone app. Each is an empty stand-in, so that script.js runs as it was published and asks no other site.
window.ga = () => {};
window.dat = {
    GUI: class {
        constructor() { this.domElement = document.createElement('div'); }
        row() {
            const box = document.createElement('div'), row = { __li: document.createElement('li'), domElement: box.appendChild(document.createElement('div')) };
            for (const say of ['name', 'step', 'listen', 'onChange', 'onFinishChange']) row[say] = () => row;
            return row;
        }
        add() { return this.row(); }
        addColor() { return this.row(); }
        addFolder() { return this; }
        close() {}
    },
};
