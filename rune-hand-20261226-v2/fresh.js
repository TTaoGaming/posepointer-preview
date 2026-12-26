// The whiteboard keeps itself for offline use. Someone who came before an update holds the old copy, without the new tools.
// The browser fetches the new copy in the background and swaps it in by itself. The old copy is never removed here, so a
// connection that drops half way leaves a whiteboard that works. A tool opened before the swap opens on its own page.
const kept = navigator.serviceWorker?.getRegistration('whiteboard/').then(async copy => {
  if (!copy?.active) return null; // Nothing is kept, so the site itself answers.
  let next = copy.installing ?? copy.waiting;
  copy.addEventListener('updatefound', () => { next = copy.installing; });
  const checked = await copy.update().then(() => true, () => false);
  next = copy.installing ?? copy.waiting ?? next;
  return {next, checked};
}).catch(() => null);
const within = (promise, ms, late) => Promise.race([promise, new Promise(done => setTimeout(done, ms, late))]);
const swapped = async next => { // true once the new copy is in use, false if it could not be fetched
  while (next && !['activated', 'redundant'].includes(next.state)) await new Promise(done => setTimeout(done, 100));
  return next?.state !== 'redundant';
};
const say = (link, words) => {
  const note = link.querySelector('[role=status]') ?? link.appendChild(Object.assign(document.createElement('p'), {className: 'note'}));
  note.setAttribute('role', 'status');
  note.textContent = words;
};
let opening = false;

document.addEventListener('click', async event => {
  const link = event.target.closest('a[href^="whiteboard/"]');
  if (!link || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (opening) return;
  opening = true;
  say(link, 'Opening…');
  const tool = new URL(link.href).searchParams.get('tester'); // none: the whiteboard itself
  const have = await within(kept ?? null, 3000, {checked: false});
  const current = !have || have.checked && await within(swapped(have.next), 5000, false);
  // Every app works offline once this device has kept the site (offline.js).
  const reached = !tool || await within(fetch(tool + '/', {cache: 'no-store'}).then(r => r.ok, () => false), 5000, false);
  opening = false;
  if (!reached) return say(link, 'This needs an internet connection the first time. After that every app works offline.');
  say(link, '');
  location.href = tool && !current ? tool + '/' : link.href;
});
