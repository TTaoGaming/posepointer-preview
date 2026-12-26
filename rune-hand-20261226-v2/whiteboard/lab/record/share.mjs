// @ts-check
// The one report every app can hand to a therapist: PDF, CSV or JSON. Nothing is sent or kept; each call makes a file.
//   const r = report({app: 'Maze', date: new Date().toISOString(), values: [
//     {kind: 'time', label: 'Time to the exit', value: 41, unit: 's'}], notMeasured: ['Finger bend']});
//   await save('maze.pdf', await r.pdf());   save('maze.csv', r.csv());   save('maze.json', r.json());
// kind: 'range' (joint bend, always in °), or 'score', 'count', 'time' (play, never in °). They print in separate tables,
// so a game score can never sit where a joint angle belongs.
import {csvCell} from './record.mjs';

/** @typedef {{kind:'range'|'score'|'count'|'time', label:string, value:number|null, unit:string, section?:string, text?:string, note?:string}} Value */
/** @typedef {{app:string, date:string, values:Value[], notMeasured:string[], notes?:string[], sample?:string|null, cover?:string|string[]|null, grid?:{title:string, head:string[], widths:any[], rows:any[][]}|null}} Input */
const PLAY = ['score', 'count', 'time'];

/** @param {Input} input */
export function report({app, date, values, notMeasured, notes = [], sample = null, cover = null, grid = null}) {
  if (!app) throw new Error('report: no app name');
  if (Number.isNaN(Date.parse(date))) throw new Error('report: no date');
  if (!Array.isArray(notMeasured)) throw new Error('report: say what was not measured, or give an empty list');
  for (const v of values) {
    if (!v.label || (v.value !== null && !Number.isFinite(v.value))) throw new Error(`report: ${v.label || 'a value'} is damaged`);
    if (v.kind !== 'range' && !PLAY.includes(v.kind)) throw new Error(`report: ${v.label} has no known kind`);
    if ((v.kind === 'range') !== (v.unit === '°')) throw new Error(`report: ${v.label} mixes a joint angle with a game result`);
  }
  // several drawn pages carry every number themselves; only the notes follow the last one
  const drawn = Array.isArray(cover) ? cover : null;
  const data = {format: 'posepointer-report', version: 1, app, date, sample, values, notMeasured, notes};
  const text = (/** @type {Value} */ v) => v.text ?? (v.value === null ? 'not measured' : `${v.value}${v.unit === '°' ? '' : ' '}${v.unit}`);
  return {
    json: () => JSON.stringify(data, null, 1),
    csv: () => [['app', 'date', 'kind', 'section', 'label', 'value', 'unit', 'note', 'sample'],
      ...values.map(v => [app, date, v.kind, v.section ?? null, v.label, v.value, v.unit, v.note ?? null, sample]),
      ...notMeasured.map(l => [app, date, 'not measured', null, l, null, null, null, sample])]
      .map(r => r.map(csvCell).join(',')).join('\r\n') + '\r\n',
    async pdf() {
      const make = await pdfMaker();
      // two full hands are 40 rows: closer lines keep them on one page
      const gap = () => values.length > 24 ? .8 : 2;
      const lines = {hLineWidth: () => .5, vLineWidth: () => 0, hLineColor: () => '#bbb', paddingTop: gap, paddingBottom: gap};
      const table = (/** @type {string} */ title, /** @type {Value[]} */ list) => {
        if (!list.length) return [];
        /** @type {any[][]} */ const body = [];
        let section = '';
        for (const v of list) {
          if (v.section && v.section !== section) { section = v.section; body.push([{text: section, bold: true, colSpan: 3, margin: [0, 4, 0, 0]}, '', '']); }
          body.push([v.label, {text: text(v), bold: true}, {text: v.note ?? '', color: '#444'}]);
        }
        return [{text: title, bold: true, fontSize: 12, margin: [0, 8, 0, 2]}, {table: {widths: [140, 190, '*'], body}, layout: lines, fontSize: 9}];
      };
      const small = notes.length ? [{ul: notes, fontSize: drawn ? 7.5 : 8.5, margin: [0, 6, 0, 0]}] : [];
      return make.createPdf({pageSize: 'LETTER', pageMargins: [36, 28, 36, 28], info: {title: app}, content: drawn ? [
        ...drawn.map((svg, i) => ({svg, width: 540, ...(i < drawn.length - 1 ? {pageBreak: 'after'} : {})})), ...small] : [
        // a drawn first page, when an app has one; the tables follow it
        ...(cover ? [{svg: cover, width: 540, pageBreak: 'after'}] : []),
        ...(sample ? [{text: `SAMPLE · ${sample}`, bold: true, color: '#a33'}] : []),
        {text: app, fontSize: 17, bold: true}, {text: new Date(date).toLocaleString(), color: '#444'},
        {text: 'Name: ______________________________     Therapist: ______________________', margin: [0, 8, 0, 0]},
        ...(grid ? [{text: grid.title, bold: true, fontSize: 12, margin: [0, 8, 0, 4]}, {table: {headerRows: 1, widths: grid.widths, body: [grid.head.map(t => ({text: t, bold: true})), ...grid.rows]}, layout: {...lines, paddingTop: () => 4, paddingBottom: () => 4}, fontSize: 10}]
          : table('Joint range', values.filter(v => v.kind === 'range'))), ...table('Play', values.filter(v => v.kind !== 'range')),
        ...(notMeasured.length ? [{text: 'Not measured: ' + notMeasured.join('; ') + '.', margin: [0, 8, 0, 0], fontSize: 9.5}] : []),
        ...small]}).getBlob();
    }};
}

/** @returns {Promise<any>} */
async function pdfMaker() {
  const g = /** @type {any} */ (globalThis);
  // loaded only when someone asks for a PDF: the two files are 1.8 MB
  for (const name of g.pdfMake ? [] : ['pdfmake.min.js', 'vfs_fonts.js']) await new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = new URL('../' + name, import.meta.url).href;
    s.onload = ok; s.onerror = () => no(new Error('The PDF maker did not load.')); document.head.append(s);
  });
  return g.pdfMake;
}

/** Gives the person the file. A host page may set globalThis.saveFile(name, blob) to use its own save dialog.
 * @param {string} name @param {string|Blob} data */
export async function save(name, data) {
  const type = name.endsWith('.csv') ? 'text/csv' : name.endsWith('.pdf') ? 'application/pdf' : 'application/json';
  const blob = data instanceof Blob ? data : new Blob([data], {type}), host = /** @type {any} */ (globalThis).saveFile;
  if (host) return host(name, blob);
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
