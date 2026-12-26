// Every app loads this. It has the browser keep the whole site for use without a network (sw.js), and says so once that is true.
const root = new URL('./', import.meta.url), workers = navigator.serviceWorker;
async function keep() {
  const all = await workers.register(new URL('sw.js', root), {scope: root.pathname, updateViaCache: 'none'}); if (!all) return; // a browser that allows none
  const say = yes => {
    const status = document.getElementById('pwa-status'), text = yes ? 'Works offline' : ''; if (status && status.textContent !== text) status.textContent = text;
    if (yes) document.documentElement.dataset.offline = 'ready'; else delete document.documentElement.dataset.offline;
  };
  // An app may be kept only once it is opened. On a first visit the worker starts after the app and has not seen that, so it is told what is open here, and answers once all of it is kept.
  const open = () => [location.href, ...[...document.querySelectorAll('iframe')].map(f => { try { return f.contentWindow.location.href; } catch { return f.src; } })];
  const kept = () => new Promise(done => { const {port1, port2} = new MessageChannel(); port1.onmessage = ({data}) => done(data === true); all.active.postMessage({open: open()}, [port2]); });
  let turn = 0;
  const check = async () => {
    if (!all.active) return;
    const mine = ++turn, wait = setTimeout(say, 300, false), yes = await kept();
    if (mine === turn) say(yes);
    clearTimeout(wait);
  };
  document.addEventListener('load', e => { if (e.target instanceof HTMLIFrameElement) check(); }, true); // another app was opened
  addEventListener('online', check);
  const ready = async () => {
    if (!all.active) return;
    check();
    // The whiteboard once had a worker of its own. With this one ready it is not needed any more.
    const own = (await workers.getRegistrations()).find(r => r.scope === new URL('whiteboard/', root).href);
    if (own) await own.unregister(); else if (!all.waiting && !all.installing) all.active.postMessage('posepointer-tidy');
  };
  const watch = w => w?.addEventListener('statechange', () => { if (w.state === 'activated') ready(); });
  watch(all.installing); all.addEventListener('updatefound', () => watch(all.installing));
  await ready();
}
// Not for an app inside another page, which has this already, and not for someone who has asked their browser to save data.
if (isSecureContext && workers && !navigator.connection?.saveData) {
  const go = () => keep().catch(error => console.warn('Not kept for offline use:', error));
  if (document.readyState === 'complete') go(); else addEventListener('load', go, {once: true});
}
