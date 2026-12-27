// The way back to the front page (index.html, where a tool is chosen), the same in every tool: in the ⋯ menu in the corner.
// An empty <button data-tools-menu> becomes a ⋯ button that opens a small menu holding the link (Codex, GM tool). A tool with
// its own ⋯ menu puts <a data-tools-home> in it (sheet), or calls PrimordiumTools.home() (map).
// Load it after the page's buttons. The look is .tools-menu in theme.css.
(function (root) {
  "use strict";
  const HOME = '../index.html';   // the file's name is needed when a tool is opened from a double-clicked file
  const LABEL = 'All Primordium tools';
  // The front page is not saved for offline use: leaving without a connection would only show the browser's error page.
  const offline = () => /^http/.test(location.protocol) && navigator.onLine === false;
  const tell = a => { a.textContent = offline() ? LABEL + ' (needs a connection)' : LABEL; };
  function home() { if (!offline()) location.href = HOME; }

  document.querySelectorAll('[data-tools-menu]').forEach(button => {
    const wrap = document.createElement('div'), list = document.createElement('div'), link = document.createElement('a');
    wrap.className = 'tools-menu';
    button.replaceWith(wrap);
    list.className = 'tools-list'; list.hidden = true;
    link.dataset.toolsHome = '';
    list.append(link); wrap.append(button, list);
    button.classList.add('theme-btn');
    button.textContent = '⋯';
    button.setAttribute('aria-label', 'Menu'); button.title = 'Menu';
    const show = on => { list.hidden = !on; button.setAttribute('aria-expanded', String(on)); if (on) link.focus(); };
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => { tell(link); show(list.hidden); });
    document.addEventListener('pointerdown', e => { if (!list.hidden && !wrap.contains(e.target)) show(false); });
    wrap.addEventListener('keydown', e => { if (e.key === 'Escape' && !list.hidden) { show(false); button.focus(); } });
  });
  document.querySelectorAll('[data-tools-home]').forEach(a => {
    a.href = HOME;
    tell(a);
    a.addEventListener('click', e => { if (offline()) { e.preventDefault(); tell(a); } });
  });
  for (const event of ['online', 'offline']) root.addEventListener(event, () => document.querySelectorAll('[data-tools-home]').forEach(tell));
  root.PrimordiumTools = { home, LABEL };
})(window);
