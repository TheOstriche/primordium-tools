// First Session: moving between screens, drawing them, and passing clicks to them. Loaded last.
// The screen's name is in the address (#stats), so a reload or a bookmark opens the same screen. Nothing is saved.
"use strict";
(function () {
  SCREENS.sort((a, b) => a.chapter - b.chapter || (a.order || 0) - (b.order || 0));
  const stage = $('#stage'), data = {};
  let at = 0;
  const cur = () => SCREENS[at], dataOf = s => data[s.id] ??= { step: 0, ...(s.state ? s.state() : {}) };
  const ctx = { go: id => go(SCREENS.findIndex(s => s.id === id)) };

  // Redraws the screen. The pressed button keeps keyboard focus; a die just rolled spins before it lands.
  function draw(opened) {
    const s = cur(), d = dataOf(s), was = document.activeElement, key = !opened && was && stage.contains(was) && was.dataset.do ? `[data-do="${was.dataset.do}"][data-v="${CSS.escape(was.dataset.v)}"]` : '';
    const deckFocus = !opened && was && stage.contains(was) && was.dataset.deck ? `[data-deck="${was.dataset.deck}"]${was.dataset.i ? `[data-i="${was.dataset.i}"]` : ''}` : '';
    if (!d.fresh) stage.classList.remove('rolling');
    stage.innerHTML = `<div class="screen ${s.pause ? 'pause' : ''} ${opened ? 'enter' : ''}" id="screen-${s.id}">${s.view(d)}</div>`;
    d.fresh = false;
    stage.querySelectorAll('[data-tumble]').forEach(el => FX.tumble(el, +el.dataset.tumble, +el.dataset.max));
    const again = (key || deckFocus) && $(key || deckFocus, stage);
    if (again && !again.disabled) again.focus({ preventScroll: true }); else if (key || deckFocus) stage.focus({ preventScroll: true });
    if (d.drawn) { FX.deal(d.drawn.map(id => $(`.hand [data-card="${CSS.escape(id)}"]`, stage))); d.drawn = null; }
    if (d.fx) { const [k, ...a] = d.fx; d.fx = null; if (k === 'hp') FX.hp(a[0], $('.hp.hero', stage), a[1]); else if (k === 'banner') FX.banner(a[0]); else FX.sparkle($('.hp.wolf', stage)); }
    if (opened) { stage.scrollTop = 0; stage.focus({ preventScroll: true }); if (s.shown) s.shown(d); }
    chrome();
  }
  // The chapter names, the dots of this chapter, and the two buttons.
  function chrome() {
    const s = cur(), d = dataOf(s), here = SCREENS.filter(x => x.chapter === s.chapter), next = SCREENS[at + 1];
    $('#chapters').innerHTML = CHAPTERS.map((c, i) => `<button type="button" data-goto="${SCREENS.findIndex(x => x.chapter === i)}" ${i === s.chapter ? 'aria-current="step"' : ''}>${c}</button>`).join('');
    $('#dots').innerHTML = here.map(x => `<button type="button" class="${x.pause ? 'pause' : ''}" data-goto="${SCREENS.indexOf(x)}" aria-label="${esc(x.title)}" title="${esc(x.title)}" ${x === s ? 'aria-current="page"' : ''}></button>`).join('');
    $('#btn-back').disabled = !at && !d.step;
    const more = d.step < (s.steps || 0);
    $('#btn-next').disabled = !more && !next;
    $('#btn-next').style.visibility = more || next ? '' : 'hidden';   // the last screen has its own way out
    $('#btn-next').classList.toggle('ghost', !!s.optionalNext);
    $('#btn-next').textContent = more || !next ? 'Next' : s.pause ? 'Everyone is ready' : s.optionalNext ? 'Extras' : next.chapter !== s.chapter ? `Next: ${CHAPTERS[next.chapter]}` : 'Next';
    document.title = `${s.title} · Primordium First Session`;
  }
  function go(i, fromEnd = false) {
    if (i < 0 || i >= SCREENS.length) return;
    at = i; dataOf(cur()).step = fromEnd ? cur().steps || 0 : 0;
    history.replaceState(null, '', '#' + cur().id);
    draw(true);
  }
  function move(by) {
    const s = cur(), d = dataOf(s), step = d.step + by;
    if (s.steps && step >= 0 && step <= s.steps) { d.step = step; draw(true); } else go(at + by, by < 0);
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.id === 'btn-next') return move(1);
    if (b.id === 'btn-back') return move(-1);
    if (b.id === 'btn-full') return full();
    if (b.dataset.goto) return go(+b.dataset.goto);
    if (!stage.contains(b)) return;
    const d = dataOf(cur());
    if (b.dataset.deck) return void Deck.tap(d.d, d.b, b, () => draw());   // the live deck (Your cards)
    const act = b.dataset.do && cur().do && cur().do[b.dataset.do]; if (!act) return;
    const id = cur().id; act(d, b.dataset.v, ctx); if (cur().id === id) draw();
  });
  function full() { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); }
  // Arrow keys and Page Up / Page Down (which presenter remotes send) move; Space does too, unless a button has focus.
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const onButton = e.target.closest && e.target.closest('button, a');
    if (['ArrowRight', 'PageDown'].includes(e.key) || (e.key === ' ' && !onButton)) { e.preventDefault(); if (!$('#btn-next').disabled) move(1); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); if (!$('#btn-back').disabled) move(-1); }
    else if (e.key.toLowerCase() === 'f') full();
  });
  const fromHash = () => SCREENS.findIndex(s => '#' + s.id === location.hash);
  window.addEventListener('hashchange', () => { const i = fromHash(); if (i >= 0 && i !== at) go(i); });
  FX.configure({ shake: '#stage' });
  go(Math.max(0, fromHash()));
})();
