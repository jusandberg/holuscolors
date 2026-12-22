// When the lessons are open inside the Practice Hub, show a Home button that goes back to its tiles.
// On their own (the web copy), the button stays hidden. Only the words "hello" and "home" are exchanged.
(() => {
  if (window.parent === window) return;
  addEventListener('message', e => { if (e.source === window.parent && e.data === 'holus-hub') document.documentElement.classList.add('in-hub'); });
  addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-hub-home]'); if (a) { e.preventDefault(); window.parent.postMessage('holus-home', '*'); } }, true);
  window.parent.postMessage('holus-hello', '*');
})();
