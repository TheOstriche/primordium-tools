// The Combat tab's battle map: choosing a ready-made one or the GM's own image, its size and zoom, and lining up tokens.
// The ready-made maps are in maps.js and painted by map-art.js; the board with its tokens is grid.js.
(function () {
  const { h, fill, toast } = UI, V = CombatScreen;
  // uploadKey: the GM's own image, kept while a ready-made map is in use so it can be picked again.
  const DEFAULT_MAP = { cols: GMMaps.STANDARD.cols, rows: GMMaps.STANDARD.rows, cell: 40, lineOpacity: 0.35, imageKey: null, uploadKey: null };

  const mapOf = cb => mapFor(V.encounterOf(cb) || cb);
  function mapFor(holder) {   // an encounter, or a combat whose encounter was deleted
    if (!holder.map) holder.map = Object.assign({}, DEFAULT_MAP);
    for (const k of Object.keys(DEFAULT_MAP)) if (holder.map[k] === undefined) holder.map[k] = DEFAULT_MAP[k];
    if (holder.map.imageKey && !GMMaps.find(holder.map.imageKey)) holder.map.uploadKey = holder.map.imageKey;
    return holder.map;
  }

  function prepareMap(enc) {
    const map = mapFor(enc), ready = GMMaps.find(map.imageKey);
    return h('div.map-line',
      ready ? h('img', { src: Grid.thumbUrl(ready), alt: '' }) : null,
      h('div', h('strong', mapName(map)), h('p.muted.small', map.cols + ' × ' + map.rows + ' squares')),
      h('button', { onclick: () => chooseMap(map, def => { useMap(map, def); Store.changed(); V.refresh(); }) }, 'Choose a map'));
  }

  // Zoom so the whole grid fits in the middle area.
  function fitToScreen() {
    const cb = V.combat();
    const wrap = V.els.center && V.els.center.querySelector('.board-wrap');
    if (!cb || !wrap) return;
    const map = mapOf(cb);
    const fit = Math.floor(Math.min((wrap.clientWidth - 26) / map.cols, (wrap.clientHeight - 26) / map.rows));
    V.act(() => { map.cell = Math.max(16, Math.min(90, fit)); });
  }

  // Players and allies along the left, enemies along the right, on squares they can stand on.
  const autoPlace = (cb, map) => GMMaps.placeTokens(cb.combatants, map, Combat.footprint, Grid.isOpen(map));

  // Keep tokens on the grid after it shrinks.
  function keepOnGrid(cb, map) {
    for (const c of cb.combatants) {
      if (c.x == null) continue;
      const [fw, fh] = Combat.footprint(c);
      c.x = Math.max(0, Math.min(map.cols - fw, c.x));
      c.y = Math.max(0, Math.min(map.rows - fh, c.y));
    }
  }

  function mapSettings(cb) {
    const map = mapOf(cb);
    const num = (label, key) => h('label.field', label,
      h('input', { type: 'number', min: 4, max: 120, value: map[key], onchange: e => V.act(() => {
        map[key] = Math.max(4, Math.min(120, parseInt(e.target.value, 10) || map[key]));
        keepOnGrid(cb, map);
      }) }));
    const upload = h('input', { type: 'file', accept: 'image/*', hidden: true, onchange: e => uploadImage(cb, e.target.files[0]) });
    const ready = GMMaps.find(map.imageKey), fixed = ready && !ready.anySize;
    return V.menu('map', 'Map', [
      h('div', h('strong', mapName(map)), h('span.muted.small', ' · ' + map.cols + ' × ' + map.rows + ' squares')),
      h('button.primary', { onclick: () => chooseMap(map, def => pickMap(cb, def)) }, 'Choose a map'),
      fixed ? null : h('div.menu-grid', num('Columns', 'cols'), num('Rows', 'rows')),
      h('label.field', 'Zoom',
        h('input', { type: 'range', min: 16, max: 90, value: map.cell, oninput: e => { map.cell = +e.target.value; V.drawGrid(cb); }, onchange: () => Store.changed() })),
      h('label.field', 'Grid lines',
        h('input', { type: 'range', min: 0, max: 1, step: 0.05, value: map.lineOpacity, oninput: e => { map.lineOpacity = +e.target.value; V.drawGrid(cb); }, onchange: () => Store.changed() })),
      h('div.row',
        h('button.ghost', { onclick: fitToScreen }, 'Fit to screen'),
        h('button.ghost', { onclick: () => V.act(() => { cb.combatants.forEach(c => { c.x = null; c.y = null; }); autoPlace(cb, map); }) }, 'Line up tokens')),
      h('div.row',
        h('button', { onclick: () => upload.click() }, map.uploadKey ? 'Replace your image' : 'Upload your own'),
        ready ? h('button.ghost', { onclick: () => pickMap(cb, null) }, 'No picture')
          : map.imageKey ? h('button.ghost', { onclick: () => removeImage(cb) }, 'Remove image') : null,
        upload),
      map.imageKey && !ready ? h('button.ghost', { onclick: () => fitRowsToImage(cb) }, 'Match rows to the image') : null
    ]);
  }

  // ---------- Ready-made maps ----------

  function mapName(map) {
    const ready = GMMaps.find(map.imageKey);
    return ready ? ready.name : map.imageKey ? 'Your image' : 'Plain grid';
  }
  // def: a ready-made map, 'upload' for the GM's own image, or null for no picture.
  function useMap(map, def) {
    map.imageKey = def === 'upload' ? map.uploadKey : def ? GMMaps.keyOf(def) : null;
    if (def && def !== 'upload' && !def.anySize) { map.cols = def.cols; map.rows = def.rows; }
  }
  // While setting up, tokens line up again on the new map; mid-fight they stay where they are.
  function pickMap(cb, def) {
    const map = mapOf(cb), before = map.cols + 'x' + map.rows;
    V.openMenu = null;
    V.act(() => {
      useMap(map, def);
      if (cb.phase === 0) { cb.combatants.forEach(c => { c.x = null; c.y = null; }); autoPlace(cb, map); }
      else keepOnGrid(cb, map);
    });
    if (map.cols + 'x' + map.rows !== before) fitToScreen();
    if (def === 'upload') fitRowsToImage(cb);
  }

  let mapGroup = 'All';
  function chooseMap(map, onPick) {
    const seg = h('div.seg'), list = h('div.map-list');
    const dialog = h('dialog.map-picker', { 'aria-label': 'Choose a map', onclose: () => dialog.remove(), onclick: e => { if (e.target === dialog) dialog.close(); } },
      h('div.card-head', h('h2', 'Choose a map'), h('button.ghost', { onclick: () => dialog.close() }, 'Close')),
      h('p.muted.small', '1 square is 1M. Maps are ' + GMMaps.STANDARD.cols + ' × ' + GMMaps.STANDARD.rows + ' squares, large maps ' + GMMaps.LARGE.cols + ' × ' + GMMaps.LARGE.rows + '. Plain grounds keep the size you set.'),
      seg, list);
    const card = (name, picture, on, def) => h('button.map-card' + (on ? '.on' : ''), { 'aria-pressed': String(!!on), onclick: () => { dialog.close(); onPick(def); } }, picture, h('span', name));
    // Pictures are painted one at a time, so the list opens at once.
    let waiting = [];
    function next() {
      const job = waiting.shift();
      if (!job || !dialog.isConnected) return;
      job();
      setTimeout(next, 0);
    }
    function draw() {
      const idle = !waiting.length;
      waiting = [];
      fill(seg, ['All', ...GMMaps.GROUPS].map(g => h('button', { 'aria-pressed': String(g === mapGroup), onclick: () => { mapGroup = g; draw(); } }, g)));
      const own = mapGroup === 'All' ? h('div.map-cards',
        card('Plain grid', h('div.map-blank'), !map.imageKey, null),
        map.uploadKey ? card('Your image', h('div.map-blank', 'Uploaded'), map.imageKey === map.uploadKey, 'upload') : null) : null;
      fill(list, own, GMMaps.GROUPS.filter(g => mapGroup === 'All' || g === mapGroup).map(g => [h('h3', g), h('div.map-cards',
        GMMaps.MAPS.filter(m => m.group === g).map(m => {
          const img = h('img', { alt: '' });
          waiting.push(() => { img.src = Grid.thumbUrl(m); });
          return card(m.name, img, map.imageKey === GMMaps.keyOf(m), m);
        }))]));
      if (idle) setTimeout(next, 0);
    }
    document.body.append(dialog);
    draw();
    dialog.showModal();
  }

  async function uploadImage(cb, file) {
    if (!file) return;
    const holder = V.encounterOf(cb) || cb;
    const key = 'map-' + holder.id;
    await Store.images.put(key, file);
    Grid.forgetImage(key);
    V.act(() => { mapOf(cb).imageKey = mapOf(cb).uploadKey = key; });
    await fitRowsToImage(cb);
    toast('Map image added. Set Columns to the number of squares across the map.', 'good');
  }

  async function fitRowsToImage(cb) {
    const map = mapOf(cb);
    const url = await Grid.imageUrl(map.imageKey);
    if (!url) return;
    const img = new Image();
    img.src = url;
    await img.decode();
    V.act(() => {
      map.rows = Math.max(4, Math.round(map.cols * img.naturalHeight / img.naturalWidth));
      keepOnGrid(cb, map);
    });
  }

  async function removeImage(cb) {
    const map = mapOf(cb);
    if (!confirm('Remove the map image?')) return;
    await Store.images.remove(map.imageKey);
    Grid.forgetImage(map.imageKey);
    V.act(() => { map.imageKey = map.uploadKey = null; });
  }

  Object.assign(CombatScreen, { mapOf, prepareMap, fitToScreen, autoPlace, keepOnGrid, mapSettings });
})();
