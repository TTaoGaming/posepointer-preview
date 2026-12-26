// anatomy/ and range/ are the app itself, which the shell shows in a frame. Opened by their own address they go to the shell, so that
// everyone gets the app's start screen with its own loop, then Start camera, and the shared bar.
// A visitor from an early release still has the whiteboard's old copy, which may know no other app: it is let go first, so that the
// shell comes from the site. offline.js then keeps the whole site again.
// ?own always stays: for a check of the page by itself.
(() => {
  const name = location.pathname.split('/').at(-2);
  if (window.top !== window || new URLSearchParams(location.search).has('own')) return;
  const page = document.documentElement, go = () => location.replace(`/whiteboard/?tester=${name}`);
  if (!navigator.serviceWorker) return go();
  page.style.visibility = 'hidden'; // so that no half page flashes by
  setTimeout(go, 1500);
  navigator.serviceWorker.getRegistration('/whiteboard/')
    .then(copy => copy && new URL(copy.scope).pathname === '/whiteboard/' && navigator.onLine ? copy.unregister() : null).then(go, go);
})();
