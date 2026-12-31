// Draws the ready-made battle maps (their list is in maps.js) on a canvas. There are no image files: each map is
// painted from its description when it is needed, and always comes out the same.
// Everything is measured in squares: x 3.5, y 2 is three and a half squares across and two down.
// plan(def) works out where everything stands, with no drawing, so tests and token placing can use it.
// paint(ctx, plan, px) draws it at px pixels per square.
(function (root) {
  // ---------- Chance that repeats: the same map name always gives the same map ----------
  function seedOf(text) { let h = 2166136261; for (const c of text) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) {
    let a = seed;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const hash = (x, y, s) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ s; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  function noise(x, y, s) {   // smooth, 0 to 1
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  // Patches of light and dark. Each size of patch is turned a different way, so no square pattern shows.
  const cloud = (x, y, s) => noise(x * .14 + y * .08, y * .14 - x * .08, s) * .5 + noise(x * .3 - y * .4, y * .3 + x * .4, s + 1) * .3 + noise(x * 1.5 + y * .7, y * 1.5 - x * .7, s + 2) * .2;

  // ---------- Grounds: dark, middle and light tone, how grainy, and the small marks on top ----------
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const G = (tones, grain, marks) => ({ tones: tones.map(hex), grain, marks });
  const GROUND = {
    grass: G(['#55683a', '#687c46', '#7f9054'], 10, 'tufts'),
    dryGrass: G(['#837a48', '#998e57', '#ada268'], 10, 'tufts'),
    forest: G(['#3b4a2e', '#4d5b37', '#646842'], 12, 'leaves'),
    dirt: G(['#6d583f', '#80694c', '#94805f'], 12, 'pebbles'),
    path: G(['#8a7452', '#9d8763', '#ae9a76'], 10, 'pebbles'),
    sand: G(['#bda274', '#ceb588', '#dcc69c'], 7, 'ripples'),
    snow: G(['#c3ced8', '#d7dfe6', '#e9eef1'], 4, 'drifts'),
    stone: G(['#66655f', '#7a7871', '#8e8b83'], 11, 'cracks'),
    cave: G(['#544f4a', '#66605a', '#7a736b'], 11, 'pebbles'),
    ash: G(['#3f3b3c', '#504a4a', '#625a58'], 11, 'cracks'),
    mud: G(['#4c4632', '#5b533b', '#6c6347'], 8, 'tufts'),
    rock: G(['#24222a', '#2d2a32', '#37333b'], 7, null),
    cliff: G(['#5b5650', '#726b63', '#8b8379'], 22, null),
    water: G(['#2f5f74', '#3a7086', '#4b8496'], 4, 'waves'),
    sea: G(['#23506b', '#2c5f7b', '#3a728c'], 4, 'waves'),
    murk: G(['#38483a', '#425444', '#516450'], 5, 'waves'),
    ice: G(['#94b4c6', '#aac6d4', '#c3d9e2'], 3, 'iceCracks'),
    lava: G(['#b03a14', '#dd6a1c', '#f7b03c'], 12, null),
    boards: G(['#6b4d32', '#7b5a3b', '#8b6845'], 8, null)
  };
  // Grounds nobody starts the fight standing in.
  const DEEP = { rock: 1, cliff: 1, water: 1, sea: 1, murk: 1, lava: 1 };

  // ---------- Shapes: how far a point is from the edge, below zero inside ----------
  function toShape(s, x, y) {
    if (s.r) { const [rx, ry, rw, rh] = s.r, dx = Math.abs(x - rx - rw / 2) - rw / 2, dy = Math.abs(y - ry - rh / 2) - rh / 2; return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)); }
    if (s.c) { const [cx, cy, rx, ry = rx] = s.c; return (Math.hypot((x - cx) / rx, (y - cy) / ry) - 1) * Math.min(rx, ry); }
    let best = 1e9;                                   // s.l: a line through points, s.w wide
    for (let i = 1; i < s.l.length; i++) {
      const [ax, ay] = s.l[i - 1], [bx, by] = s.l[i], vx = bx - ax, vy = by - ay;
      const t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy || 1)));
      best = Math.min(best, Math.hypot(x - ax - vx * t, y - ay - vy * t));
    }
    return best - s.w / 2;
  }
  function toLayer(l, x, y, seed) {
    const w = l.wob == null ? .9 : l.wob;
    if (w) { const nx = x, ny = y; x += (noise(nx * .55, ny * .55, seed) - .5) * 2 * w + (noise(nx * 2, ny * 2, seed + 7) - .5) * .35 * w; y += (noise(nx * .55, ny * .55, seed + 3) - .5) * 2 * w; }
    let d = 1e9;
    for (const s of l.shapes) d = Math.min(d, toShape(s, x, y));
    return l.outside ? -d : d;
  }

  // ---------- Things: how much room each takes (radius in squares), and whether it blocks a square ----------
  const THING = {
    tree: { r: 1.1, solid: .55 }, pine: { r: .95, solid: .5 }, snowPine: { r: .95, solid: .5 }, deadTree: { r: .9, solid: .4 }, palm: { r: 1.1, solid: .4 },
    bush: { r: .55 }, rock: { r: .55, solid: .5 }, boulder: { r: 1.1, solid: 1 }, reeds: { r: .5 }, log: { r: .9 }, stump: { r: .4 }, cactus: { r: .4, solid: .4 },
    mushroom: { r: .35 }, bones: { r: .4 }, crystal: { r: .5, solid: .4 }, stalagmite: { r: .4, solid: .4 }, rubble: { r: .7 },
    campfire: { r: .5, solid: .5 }, tent: { r: 1.5, solid: 1.4 }, crate: { r: .45, solid: .4 }, barrel: { r: .4, solid: .4 }, sack: { r: .35 }, cart: { r: 1.1, solid: .9 }, hay: { r: .6, solid: .5 },
    well: { r: .9, solid: .8 }, fountain: { r: 1.9, solid: 1.8 }, pillar: { r: .5, solid: .45 }, brokenPillar: { r: .5, solid: .45 }, statue: { r: .8, solid: .7 }, brazier: { r: .4, solid: .4 },
    grave: { r: .5, solid: .3 }, coffin: { r: 1, box: [1, 2] }, altar: { r: 1.2, box: [3, 1.4] }, throne: { r: .8, solid: .7 },
    table: { r: 1, box: [2, 1] }, longTable: { r: 3, box: [6, 1] }, roundTable: { r: .8, solid: .7 }, stool: { r: .25 }, bench: { r: 1 }, bed: { r: .9, box: [1, 2] }, counter: { r: 2, box: [5, .8] }, shelf: { r: 1.5, box: [3, .7] },
    rug: { r: 2 }, stairs: { r: 1 }, house: { r: 3, box: [6, 5] }, stall: { r: 1.5, box: [3, 2] }, tower: { r: 2, solid: 2.1 }, boat: { r: 1.5, solid: .8 }, mast: { r: .5, solid: .5 }, hatch: { r: 1, box: [2, 2] }, cage: { r: 1, box: [2, 2] },
    fence: { r: 0 }, wall: { r: 0 }, lowWall: { r: 0 }, bridge: { r: 0 }, door: { r: 0 }, rails: { r: 0 }, crops: { r: 0 }, grate: { r: .5 }
  };

  // ---------- plan: everything about a map, worked out ----------
  function plan(def) {
    const seed = seedOf(def.id), rnd = rng(seed), { cols, rows } = def;
    const layers = (def.layers || []).map((l, i) => Object.assign({ seed: seed + 100 * (i + 1) }, l));
    const floors = def.allFloor ? [{ r: [0, 0, cols, rows], kind: def.allFloor }] : def.floors || [], things = (def.things || []).map(t => thing(t, rnd));
    const decks = things.filter(t => t.type === 'bridge').map(t => t.r).concat(floors.map(f => f.r));
    const inside = (r, x, y, pad = 0) => x > r[0] - pad && y > r[1] - pad && x < r[0] + r[2] + pad && y < r[1] + r[3] + pad;
    const groundAt = (x, y) => {
      if (decks.some(r => inside(r, x, y))) return 'floor';
      let g = def.ground;
      for (const l of layers) if (toLayer(l, x, y, l.seed) < 0) g = l.ground;
      return g;
    };
    // Scatter: { type, n, on, clear, gap, where, s }: n of them, only on the grounds named, away from layers ('clear' squares), never overlapping.
    for (const sc of def.scatter || []) {
      const types = [].concat(sc.type);
      for (let i = 0, tries = 0; i < sc.n && tries < sc.n * 25; tries++) {
        const type = types[Math.floor(rnd() * types.length)], s = (sc.s || 1) * (.8 + rnd() * .4), r = THING[type].r * s;
        const x = rnd() * cols, y = rnd() * rows, clear = sc.clear == null ? r * .8 : sc.clear;
        if (sc.where && !sc.where(x, y)) continue;
        if (![].concat(sc.on || def.ground).includes(groundAt(x, y))) continue;
        if (!sc.on && layers.some(l => toLayer(l, x, y, l.seed) < clear)) continue;
        if (decks.some(d => inside(d, x, y, r))) continue;
        if (things.some(t => t.type === 'crops' ? inside(t.r, x, y, r) : t.x != null && Math.hypot(t.x - x, t.y - y) < (THING[t.type].box ? Math.max(...THING[t.type].box) * .6 * t.s : THING[t.type].r * t.s) * (sc.gap || .8) + r * (sc.gap || .8))) continue;
        things.push({ type, x, y, s, a: rnd() * 6.283, seed: Math.floor(rnd() * 1e9), loose: true });
        i++;
      }
    }
    // Squares that are open to stand on.
    const open = [];
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const cx = x + .5, cy = y + .5, g = groundAt(cx, cy);
      open.push(!DEEP[g] && !things.some(t => blocks(t, cx, cy)));
    }
    return { def, cols, rows, seed, layers, floors, things, open, isOpen: (x, y) => x >= 0 && y >= 0 && x < cols && y < rows && open[y * cols + x] };
  }
  // A thing is written [type, x, y, { a: degrees, s: size, ... }], or [type, { r: [x, y, w, h] } or { l: [x1, y1, x2, y2] }].
  function thing(t, rnd) {
    const o = typeof t[1] === 'object' ? t[1] : Object.assign({ x: t[1], y: t[2] }, t[3]);
    return Object.assign({ s: 1 }, o, { type: t[0], a: (o.a || 0) * Math.PI / 180, seed: Math.floor(rnd() * 1e9) });
  }
  function blocks(t, x, y) {
    const k = THING[t.type];
    if (t.x == null) return false;
    const dx = x - t.x, dy = y - t.y;
    if (k.box) {
      const u = Math.abs(dx * Math.cos(t.a) + dy * Math.sin(t.a)), v = Math.abs(dy * Math.cos(t.a) - dx * Math.sin(t.a));
      const [w, h] = t.size || k.box;
      return u < w * t.s / 2 + .2 && v < h * t.s / 2 + .2;
    }
    return !!k.solid && Math.hypot(dx, dy) < k.solid * t.s + .35;
  }

  // ---------- paint ----------
  const mix = (a, b, t) => a + (b - a) * t;
  function tone(g, n, i) { const [a, b, c] = g.tones; return n < .5 ? mix(a[i], b[i], n * 2) : mix(b[i], c[i], n * 2 - 1); }
  const step = (lo, hi, v) => { const t = Math.max(0, Math.min(1, (v - lo) / (hi - lo))); return t * t * (3 - 2 * t); };

  // The ground: a smaller picture worked out point by point, then stretched over the board.
  function paintGround(ctx, p, px, newCanvas) {
    const res = Math.min(px, 20), w = Math.round(p.cols * res), h = Math.round(p.rows * res);
    const cv = newCanvas(w, h), c2 = cv.getContext('2d'), img = c2.createImageData(w, h), out = img.data, base = GROUND[p.def.ground];
    for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) {
      const x = (i + .5) / res, y = (j + .5) / res, grit = hash(i, j, p.seed) - .5;
      const n = step(.2, .8, cloud(x, y, p.seed));
      let r = tone(base, n, 0), g = tone(base, n, 1), b = tone(base, n, 2), grain = base.grain;
      for (const l of p.layers) {
        const d = toLayer(l, x, y, l.seed), m = GROUND[l.ground];
        const shade = l.shade == null ? .3 : l.shade, wide = l.edge || .8;
        if (d > 0 && d < wide && shade) { const s = 1 - shade * (1 - d / wide); r *= s; g *= s; b *= s; }   // a darker bank around it
        const a = step(.07, -.07, d);
        if (a <= 0) continue;
        const n2 = l.deep ? 1 - step(0, l.deep, -d) * .85 + (n - .5) * .3 : step(.2, .8, cloud(x, y, l.seed));
        const q = Math.max(0, Math.min(1, n2));
        let lift = 1;
        if (l.rim && d > -.32) lift = 1 + l.rim * (1 + d / .32);
        r = mix(r, tone(m, q, 0) * lift, a); g = mix(g, tone(m, q, 1) * lift, a); b = mix(b, tone(m, q, 2) * lift, a); grain = mix(grain, m.grain, a);
      }
      out[k] = r + grit * grain; out[k + 1] = g + grit * grain; out[k + 2] = b + grit * grain; out[k + 3] = 255;
    }
    c2.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(cv, 0, 0, p.cols, p.rows);
  }

  // Small marks that say what the ground is.
  function marks(ctx, p) {
    const rnd = rng(p.seed + 5), n = p.cols * p.rows;
    const topAt = (x, y) => { let g = p.def.ground, d = 9; for (const l of p.layers) { const e = toLayer(l, x, y, l.seed); if (e < 0) g = l.ground; d = Math.min(d, Math.abs(e)); } return d < .15 ? null : g; };
    for (let i = 0; i < n * 1.3; i++) {
      const x = rnd() * p.cols, y = rnd() * p.rows, g = topAt(x, y), r1 = rnd(), r2 = rnd(), m = g && GROUND[g].marks;
      if (!m || p.floors.some(f => x > f.r[0] && y > f.r[1] && x < f.r[0] + f.r[2] && y < f.r[1] + f.r[3])) continue;
      ctx.lineCap = 'round';
      if (m === 'tufts') { ctx.strokeStyle = r1 < .5 ? 'rgba(20,30,8,.28)' : 'rgba(225,230,160,.22)'; ctx.lineWidth = .035; for (const k of [-.09, 0, .09]) line(ctx, x + k * .5, y, x + k * 1.5, y - .14 - r2 * .1); }
      else if (m === 'leaves') { ctx.fillStyle = ['rgba(150,110,50,.35)', 'rgba(110,130,60,.4)', 'rgba(25,30,15,.3)'][Math.floor(r1 * 3)]; oval(ctx, x, y, .09, .045, r2 * 6); }
      else if (m === 'pebbles') { if (r1 < .5) { ctx.fillStyle = 'rgba(0,0,0,.22)'; oval(ctx, x + .02, y + .03, .05 + r2 * .05, .04 + r2 * .03, r1 * 6); ctx.fillStyle = 'rgba(235,225,205,.28)'; oval(ctx, x, y, .045 + r2 * .05, .035 + r2 * .03, r1 * 6); } }
      else if (m === 'ripples') { if (r1 < .45) { ctx.strokeStyle = 'rgba(120,90,50,.2)'; ctx.lineWidth = .04; curve(ctx, x, y, .5 + r2 * .8, .12); } }
      else if (m === 'drifts') { if (r1 < .4) { ctx.strokeStyle = 'rgba(110,135,165,.25)'; ctx.lineWidth = .05; curve(ctx, x, y, .4 + r2 * .7, .1); } }
      else if (m === 'waves') { if (r1 < .5) { ctx.strokeStyle = 'rgba(215,238,245,.2)'; ctx.lineWidth = .04; curve(ctx, x, y, .25 + r2 * .4, .08); } }
      else if (m === 'cracks') { if (r1 < .3) { ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = .035; crack(ctx, rnd, x, y, 3, .35); } }
      else if (m === 'iceCracks') { if (r1 < .12) { ctx.strokeStyle = 'rgba(245,252,255,.6)'; ctx.lineWidth = .035; crack(ctx, rnd, x, y, 5, .6); } }
    }
  }
  function line(ctx, x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
  function oval(ctx, x, y, rx, ry = rx, a = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, a, 0, 6.2832); ctx.fill(); }
  function curve(ctx, x, y, w, h) { ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x - w / 4, y - h, x, y); ctx.quadraticCurveTo(x + w / 4, y + h, x + w / 2, y); ctx.stroke(); }
  function crack(ctx, rnd, x, y, n, len) { let a = rnd() * 6.28; ctx.beginPath(); ctx.moveTo(x, y); for (let i = 0; i < n; i++) { a += (rnd() - .5) * 1.4; x += Math.cos(a) * len * (.5 + rnd()); y += Math.sin(a) * len * (.5 + rnd()); ctx.lineTo(x, y); } ctx.stroke(); }

  // ---------- Built floors ----------
  // { r: [x, y, w, h], kind, wall }: rooms that touch run together; a wall is drawn around the whole group.
  const WALLS = { stone: ['#23212a', '#8b8781', '#a5a099'], wood: ['#2b1d12', '#5f432b', '#7a5839'], brick: ['#2a1c18', '#7d5a4b', '#96705f'], hull: ['#23160d', '#553a24', '#7a5636'] };
  function floors(ctx, p) {
    const rects = (f, grow) => { ctx.fillRect(f.r[0] - grow, f.r[1] - grow, f.r[2] + 2 * grow, f.r[3] + 2 * grow); };
    for (const [grow, i] of [[.5, 0], [.42, 1], [.14, 2]]) for (const f of p.floors) if (f.wall) { ctx.fillStyle = WALLS[f.wall][i]; rects(f, grow); }
    for (const f of p.floors) if (f.wall) {                // the joints between wall stones
      const [x, y, w, h] = f.r; ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = .04;
      if (f.wall === 'wood' || f.wall === 'hull') continue;
      for (let i = 0; i <= w; i++) { line(ctx, x + i, y - .42, x + i, y); line(ctx, x + i, y + h, x + i, y + h + .42); }
      for (let i = 0; i <= h; i++) { line(ctx, x - .42, y + i, x, y + i); line(ctx, x + w, y + i, x + w + .42, y + i); }
    }
    for (const f of p.floors) floor(ctx, p, f);
    for (const f of p.floors) if (f.wall) {                // the wall's shadow on the floor, where the wall really stands
      const [x, y, w, h] = f.r, walled = (cx, cy) => !p.floors.some(o => cx > o.r[0] && cy > o.r[1] && cx < o.r[0] + o.r[2] && cy < o.r[1] + o.r[3]);
      ctx.fillStyle = 'rgba(0,0,0,.13)';
      for (const d of [.14, .3, .5]) {
        for (let i = 0; i < w; i++) if (walled(x + i + .5, y - .2)) ctx.fillRect(x + i, y, 1, d);
        for (let i = 0; i < h; i++) if (walled(x - .2, y + i + .5)) ctx.fillRect(x, y + i, d, 1);
      }
    }
  }
  function floor(ctx, p, f) {
    const [x, y, w, h] = f.r, rnd = rng(p.seed + Math.round(x * 71 + y * 991)), kind = f.kind || 'flagstone';
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    const block = (bx, by, bw, bh, c, vary, gap = .03) => {
      const v = (rnd() - .5) * vary;
      ctx.fillStyle = `rgb(${c.map(k => Math.round(k + v)).join()})`; ctx.fillRect(bx + gap, by + gap, bw - 2 * gap, bh - 2 * gap);
      ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.fillRect(bx + gap, by + gap, bw - 2 * gap, .05);
      ctx.fillStyle = 'rgba(0,0,0,.1)'; ctx.fillRect(bx + gap, by + bh - gap - .05, bw - 2 * gap, .05);
    };
    if (kind === 'planks' || kind === 'deck') {
      const c = kind === 'deck' ? [146, 112, 74] : [128, 93, 60];
      ctx.fillStyle = '#3a2616'; ctx.fillRect(x, y, w, h);
      for (let j = 0; j < h * 2; j++) for (let i = -rnd() * 4; i < w;) {
        const len = 2.5 + rnd() * 3; block(x + i, y + j / 2, len, .5, c, 24, .018);
        ctx.strokeStyle = 'rgba(40,22,8,.18)'; ctx.lineWidth = .02; line(ctx, x + i + .1, y + j / 2 + .15 + rnd() * .2, x + i + len - .1, y + j / 2 + .15 + rnd() * .2);
        i += len;
      }
    } else if (kind === 'cobbles') {
      ctx.fillStyle = '#4f4b45'; ctx.fillRect(x, y, w, h);
      for (let j = 0; j < h * 2.5 + 1; j++) for (let i = -1; i < w * 2.5 + 1; i++) {
        const v = 112 + (rnd() - .5) * 34; ctx.fillStyle = `rgb(${v | 0},${v * .97 | 0},${v * .9 | 0})`;
        oval(ctx, x + (i + (j % 2) / 2 + .5) / 2.5 + (rnd() - .5) * .05, y + (j + .5) / 2.5 + (rnd() - .5) * .05, .18, .16, rnd());
      }
    } else if (kind === 'tiles') {
      ctx.fillStyle = '#4a4540'; ctx.fillRect(x, y, w, h);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) block(x + i, y + j, 1, 1, (x + i + y + j) % 2 ? [148, 141, 130] : [104, 98, 98], 12, .02);
    } else if (kind === 'brick') {
      ctx.fillStyle = '#332b28'; ctx.fillRect(x, y, w, h);
      for (let j = 0; j < h * 3; j++) for (let i = -1; i < w * 1.5; i++) block(x + (i + (j % 2) / 2) / 1.5, y + j / 3, 1 / 1.5, 1 / 3, [104, 88, 80], 22, .02);
    } else {                                                // flagstone: big stones, some split
      ctx.fillStyle = '#45423e'; ctx.fillRect(x, y, w, h);
      const c = f.tone || [122, 118, 110];
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const q = rnd();
        if (q < .2) { block(x + i, y + j, .5, 1, c, 22); block(x + i + .5, y + j, .5, 1, c, 22); }
        else if (q < .4) { block(x + i, y + j, 1, .5, c, 22); block(x + i, y + j + .5, 1, .5, c, 22); }
        else block(x + i, y + j, 1, 1, c, 22);
        if (rnd() < .05) { ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = .03; crack(ctx, rnd, x + i + .5, y + j + .5, 3, .25); }
      }
    }
    ctx.restore();
  }

  // ---------- Pieces ----------
  const SH = 'rgba(0,0,0,.3)';
  function poly(ctx, pts) { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill(); }
  function lump(rnd, r, n, rough) { return Array.from({ length: n }, (_, i) => { const a = i / n * 6.2832, q = r * (1 - rough / 2 + rnd() * rough); return [Math.cos(a) * q, Math.sin(a) * q]; }); }
  const moved = (pts, dx, dy, s = 1) => pts.map(([x, y]) => [x * s + dx, y * s + dy]);
  function box(ctx, x, y, w, h, c, edge = 'rgba(0,0,0,.45)') { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); ctx.strokeStyle = edge; ctx.lineWidth = .05; ctx.strokeRect(x, y, w, h); }
  function rough(ctx, rnd, r, dark, mid, light) {   // a stone: shadow, body, lit side
    const pts = lump(rnd, r, 9, .35);
    ctx.fillStyle = SH; poly(ctx, moved(pts, r * .18, r * .22)); ctx.fillStyle = dark; poly(ctx, pts);
    ctx.fillStyle = mid; poly(ctx, moved(pts, -r * .06, -r * .08, .82)); ctx.fillStyle = light; poly(ctx, moved(pts, -r * .16, -r * .2, .48));
  }
  function crown(ctx, rnd, r, tones) {              // a leafy tree from above
    ctx.fillStyle = SH; oval(ctx, r * .16, r * .22, r * 1.02);
    const puffs = Array.from({ length: 11 }, (_, i) => { const a = i / 11 * 6.28 + rnd() * .4; return [Math.cos(a) * r * .66, Math.sin(a) * r * .66, r * (.32 + rnd() * .1)]; });
    ctx.fillStyle = tones[0]; for (const [x, y, q] of puffs) oval(ctx, x, y, q); oval(ctx, 0, 0, r * .75);
    ctx.fillStyle = tones[1]; for (const [x, y, q] of puffs) oval(ctx, x * .84 - r * .06, y * .84 - r * .08, q * .74); oval(ctx, -r * .05, -r * .06, r * .5);
    ctx.fillStyle = tones[2]; for (let i = 0; i < 9; i++) { const a = rnd() * 6.28, d = rnd() * r * .55; oval(ctx, Math.cos(a) * d - r * .16, Math.sin(a) * d - r * .2, r * (.09 + rnd() * .1)); }
  }
  function spikes(ctx, r, n, tones, snow) {          // a pine from above: stacked stars
    ctx.fillStyle = SH; oval(ctx, r * .16, r * .22, r * .95);
    [1, .72, .46, .22].forEach((k, j) => {
      const pts = Array.from({ length: n * 2 }, (_, i) => { const a = (i + j * .7) / n * Math.PI, q = r * k * (i % 2 ? .66 : 1); return [Math.cos(a) * q, Math.sin(a) * q]; });
      ctx.fillStyle = tones[Math.min(j, tones.length - 1)]; poly(ctx, pts);
      if (snow) { ctx.fillStyle = 'rgba(240,246,250,.72)'; poly(ctx, moved(pts, -r * .04, -r * .05, .74)); }
    });
  }
  const WOOD = '#7a5636', WOOD2 = '#926a45', DARKWOOD = '#4e3521', STONE = ['#4d4a47', '#7c7872', '#9b968e'];
  const TREES = [['#2f4a26', '#456536', '#628548'], ['#38491f', '#526830', '#728845'], ['#2b4730', '#3e6142', '#5b7f58']];
  const FALL = [['#5a4a1f', '#7d6a2e', '#a08a42'], ['#5c3a1e', '#80552b', '#a5743d']];
  const pick = (rnd, list) => list[Math.floor(rnd() * list.length)];

  const DRAW = {
    tree: (c, r) => crown(c, r, 1.05, pick(r, TREES)), autumn: (c, r) => crown(c, r, 1.05, pick(r, FALL)),
    pine: c => spikes(c, .95, 10, ['#22392c', '#2d4a37', '#3b5c45', '#4c7056']), snowPine: c => spikes(c, .95, 10, ['#263d34', '#34503f', '#45644f'], true),
    deadTree: (c, r) => {
      c.lineCap = 'round';
      const arms = Array.from({ length: 6 }, (_, i) => [i / 6 * 6.28 + r() * .6, .55 + r() * .35, r()]);
      for (const [col, d] of [[SH, .09], ['#4a3e33', 0], ['#6f6050', -.03]]) {
        c.strokeStyle = col;
        for (const [a, l, q] of arms) { const x = Math.cos(a) * l, y = Math.sin(a) * l; c.lineWidth = d === -.03 ? .05 : .12; line(c, d, d, x + d, y + d); c.lineWidth *= .6; line(c, x * .55 + d, y * .55 + d, x * .55 + Math.cos(a + .7 + q * .4) * .3 + d, y * .55 + Math.sin(a + .7 + q * .4) * .3 + d); }
        c.fillStyle = col; oval(c, d, d, d === -.03 ? .1 : .18);
      }
    },
    palm: (c, r) => {
      for (const [col, d] of [[SH, .16], ['#4a6a2f', 0]]) for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28 + r() * .15; c.fillStyle = col; c.beginPath(); c.moveTo(d, d); const e = [Math.cos(a) * 1.15 + d, Math.sin(a) * 1.15 + d]; c.quadraticCurveTo(Math.cos(a - .35) * .7 + d, Math.sin(a - .35) * .7 + d, ...e); c.quadraticCurveTo(Math.cos(a + .35) * .7 + d, Math.sin(a + .35) * .7 + d, d, d); c.fill(); if (!d) { c.strokeStyle = '#86a552'; c.lineWidth = .04; line(c, 0, 0, e[0] * .85, e[1] * .85); } }
      c.fillStyle = '#6a4a2a'; oval(c, 0, 0, .13);
    },
    bush: (c, r) => crown(c, r, .5, ['#3b5128', '#53703a', '#728c4c']),
    rock: (c, r) => rough(c, r, .5, ...STONE), boulder: (c, r) => rough(c, r, 1.1, ...STONE),
    rubble: (c, r) => { for (let i = 0; i < 7; i++) { c.save(); c.translate((r() - .5) * 1.1, (r() - .5) * 1.1); rough(c, r, .1 + r() * .14, ...STONE); c.restore(); } },
    reeds: (c, r) => { c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const x = (r() - .5) * .7, y = (r() - .5) * .5; c.strokeStyle = i % 3 ? '#74813f' : '#97a058'; c.lineWidth = .05; line(c, x, y, x + (r() - .5) * .25, y - .35); if (i % 4 === 0) { c.fillStyle = '#5c4126'; oval(c, x, y - .35, .045, .09); } } },
    log: c => { c.fillStyle = SH; c.fillRect(-.8, -.12, 1.7, .4); box(c, -.85, -.18, 1.7, .36, '#6b4c30'); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = .03; line(c, -.7, -.06, .6, -.06); line(c, -.5, .06, .8, .06); c.fillStyle = '#b08c5c'; oval(c, .85, 0, .1, .18); },
    stump: c => { c.fillStyle = SH; oval(c, .06, .08, .3); c.fillStyle = DARKWOOD; oval(c, 0, 0, .3); c.fillStyle = '#b08c5c'; oval(c, 0, 0, .23); c.strokeStyle = 'rgba(70,40,15,.5)'; c.lineWidth = .025; for (const q of [.07, .14]) { c.beginPath(); c.arc(0, 0, q, 0, 6.3); c.stroke(); } },
    cactus: c => { c.fillStyle = SH; oval(c, .1, .12, .3); c.fillStyle = '#4b6b38'; oval(c, 0, 0, .3); c.strokeStyle = '#83a058'; c.lineWidth = .035; for (let i = 0; i < 10; i++) line(c, 0, 0, Math.cos(i * .628) * .27, Math.sin(i * .628) * .27); },
    mushroom: (c, r) => { for (let i = 0; i < 4; i++) { const x = (r() - .5) * .5, y = (r() - .5) * .5, q = .08 + r() * .09; c.fillStyle = SH; oval(c, x + .03, y + .04, q); c.fillStyle = '#9a6a58'; oval(c, x, y, q); c.fillStyle = '#d8c0a4'; oval(c, x - q * .3, y - q * .3, q * .3); } },
    bones: c => { c.strokeStyle = '#d6ccb4'; c.lineCap = 'round'; c.lineWidth = .06; line(c, -.3, .1, .1, .2); line(c, -.2, -.1, .3, 0); line(c, 0, -.25, .1, .25); c.fillStyle = '#e2d9c3'; oval(c, -.25, -.2, .12, .1); c.fillStyle = '#3a342c'; oval(c, -.29, -.2, .025); oval(c, -.21, -.2, .025); },
    crystal: (c, r) => { for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + r() * .5, l = .3 + r() * .25, ex = Math.cos(a) * l, ey = Math.sin(a) * l, nx = -Math.sin(a) * .09, ny = Math.cos(a) * .09; c.fillStyle = '#4f7f93'; poly(c, [[0, 0], [ex * .6 + nx, ey * .6 + ny], [ex, ey], [ex * .6 - nx, ey * .6 - ny]]); c.fillStyle = '#a5d3da'; poly(c, [[0, 0], [ex * .6 + nx, ey * .6 + ny], [ex, ey]]); } },
    stalagmite: (c, r) => { rough(c, r, .38, '#3b3733', '#5d5751', '#857d74'); c.fillStyle = '#a79e92'; oval(c, -.03, -.04, .05); },
    campfire: (c, r) => { c.fillStyle = 'rgba(255,170,70,.2)'; oval(c, 0, 0, 1.3); oval(c, 0, 0, .85); c.fillStyle = '#2a2320'; oval(c, 0, 0, .36); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#7c7872' : '#928d85'; oval(c, Math.cos(i * .698) * .4, Math.sin(i * .698) * .4, .1); } c.fillStyle = '#e2701e'; poly(c, lump(r, .24, 8, .6)); c.fillStyle = '#ffd05e'; poly(c, lump(r, .13, 7, .5)); },
    tent: (c, r, t) => { const k = t.color || '#a8916a'; c.fillStyle = SH; c.fillRect(-1.25, -.85, 2.7, 2); c.fillStyle = k; c.fillRect(-1.35, -1, 2.7, 2); c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(-1.35, 0, 2.7, 1); c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = .05; c.strokeRect(-1.35, -1, 2.7, 2); line(c, -1.45, 0, 1.45, 0); c.fillStyle = '#2f261c'; poly(c, [[1.35, -.4], [.85, 0], [1.35, .4]]); },
    crate: c => { c.fillStyle = SH; c.fillRect(-.3, -.28, .8, .8); box(c, -.4, -.4, .8, .8, WOOD2); c.strokeStyle = 'rgba(50,28,10,.6)'; c.lineWidth = .05; c.strokeRect(-.3, -.3, .6, .6); line(c, -.3, -.3, .3, .3); },
    barrel: c => { c.fillStyle = SH; oval(c, .08, .1, .37); c.fillStyle = DARKWOOD; oval(c, 0, 0, .37); c.fillStyle = WOOD2; oval(c, 0, 0, .29); c.strokeStyle = 'rgba(50,28,10,.55)'; c.lineWidth = .03; for (const k of [-.14, 0, .14]) line(c, k, -.25, k, .25); },
    sack: c => { c.fillStyle = SH; oval(c, .06, .08, .3, .25); c.fillStyle = '#a88f63'; oval(c, 0, 0, .3, .25); c.fillStyle = '#c5ad80'; oval(c, -.06, -.06, .15, .11); },
    cart: c => { c.fillStyle = SH; c.fillRect(-.85, -.45, 1.8, 1.2); c.fillStyle = '#35241a'; for (const x of [-.5, .5]) { c.fillRect(x - .28, -.78, .56, .14); c.fillRect(x - .28, .64, .56, .14); } box(c, -.95, -.6, 1.9, 1.2, WOOD2); c.strokeStyle = 'rgba(50,28,10,.5)'; c.lineWidth = .04; for (const y of [-.3, 0, .3]) line(c, -.9, y, .9, y); c.strokeStyle = WOOD; c.lineWidth = .09; line(c, .95, -.35, 1.75, -.25); line(c, .95, .35, 1.75, .25); },
    hay: (c, r) => { c.fillStyle = SH; c.fillRect(-.45, -.25, 1.1, .75); box(c, -.55, -.38, 1.1, .76, '#bfa257'); c.strokeStyle = 'rgba(110,80,25,.5)'; c.lineWidth = .025; for (let i = 0; i < 14; i++) { const x = (r() - .5) * .9, y = (r() - .5) * .6; line(c, x, y, x + .15, y + (r() - .5) * .1); } },
    well: c => { c.fillStyle = SH; oval(c, .12, .15, .85); c.fillStyle = '#5d5953'; oval(c, 0, 0, .85); for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#8b867d' : '#a09a90'; oval(c, Math.cos(i * .5236) * .68, Math.sin(i * .5236) * .68, .16); } c.fillStyle = '#1c3040'; oval(c, 0, 0, .5); c.strokeStyle = WOOD; c.lineWidth = .12; line(c, -.85, 0, .85, 0); },
    fountain: c => { c.fillStyle = SH; oval(c, .15, .2, 1.85); c.fillStyle = '#625e58'; oval(c, 0, 0, 1.85); c.fillStyle = '#a39d92'; oval(c, 0, 0, 1.75); c.fillStyle = '#3d7a8f'; oval(c, 0, 0, 1.4); c.strokeStyle = 'rgba(220,242,248,.4)'; c.lineWidth = .05; for (const q of [.75, 1, 1.22]) { c.beginPath(); c.arc(0, 0, q, 0, 6.3); c.stroke(); } c.fillStyle = '#8b867d'; oval(c, 0, 0, .5); c.fillStyle = '#b9e0e8'; oval(c, 0, 0, .22); },
    pillar: c => { c.fillStyle = SH; oval(c, .12, .16, .48); box(c, -.48, -.48, .96, .96, '#6d6963'); c.fillStyle = '#8f8a81'; oval(c, 0, 0, .42); c.fillStyle = '#b3ada2'; oval(c, -.05, -.06, .28); },
    brokenPillar: (c, r) => { box(c, -.48, -.48, .96, .96, '#66625c'); rough(c, r, .4, '#5b5751', '#89847b', '#a9a398'); },
    statue: c => { c.fillStyle = SH; c.fillRect(-.6, -.55, 1.4, 1.4); box(c, -.7, -.7, 1.4, 1.4, '#77736c'); box(c, -.55, -.55, 1.1, 1.1, '#918c83'); c.fillStyle = '#5d5953'; oval(c, .04, .06, .42, .26); c.fillStyle = '#bdb7ab'; oval(c, 0, 0, .42, .24); c.fillStyle = '#d3cdc1'; oval(c, 0, -.02, .15); },
    brazier: (c, r) => { c.fillStyle = 'rgba(255,170,70,.16)'; oval(c, 0, 0, 1.6); oval(c, 0, 0, 1); c.fillStyle = '#2c2826'; oval(c, 0, 0, .33); c.fillStyle = '#dc6a1d'; poly(c, lump(r, .23, 8, .5)); c.fillStyle = '#ffd263'; poly(c, lump(r, .12, 7, .5)); },
    grave: (c, r) => { c.fillStyle = 'rgba(60,42,25,.45)'; c.fillRect(-.35, -.15, .7, 1.15); c.fillStyle = SH; c.fillRect(-.3, -.32, .75, .24); box(c, -.38, -.42, .76, .24, r() < .5 ? '#8b877f' : '#9b968d'); },
    coffin: c => { const p = [[-.3, -.95], [.3, -.95], [.46, -.45], [.3, .95], [-.3, .95], [-.46, -.45]]; c.fillStyle = SH; poly(c, moved(p, .1, .12)); c.fillStyle = '#5c5851'; poly(c, p); c.fillStyle = '#8f8a80'; poly(c, moved(p, 0, 0, .84)); c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = .05; line(c, 0, -.6, 0, .5); line(c, -.2, -.35, .2, -.35); },
    altar: c => { c.fillStyle = SH; c.fillRect(-1.35, -.5, 3, 1.4); box(c, -1.5, -.7, 3, 1.4, '#77726a'); box(c, -1.3, -.5, 2.6, 1, '#a39d92'); c.fillStyle = '#7d3535'; c.fillRect(-.45, -.7, .9, 1.4); for (const x of [-1.05, 1.05]) { c.fillStyle = '#e9dfc4'; oval(c, x, 0, .1); c.fillStyle = '#ffc04d'; oval(c, x, 0, .05); } },
    throne: c => { c.fillStyle = SH; c.fillRect(-.45, -.5, 1.1, 1.2); box(c, -.55, -.6, 1.1, 1.2, '#6d5a35'); box(c, -.32, -.35, .64, .7, '#7d3535'); c.fillStyle = '#c9a85a'; c.fillRect(-.6, -.68, 1.2, .24); },
    table: c => { c.fillStyle = SH; c.fillRect(-.9, -.35, 2, 1); box(c, -1, -.5, 2, 1, WOOD2); c.strokeStyle = 'rgba(50,28,10,.35)'; c.lineWidth = .03; line(c, -1, -.17, 1, -.17); line(c, -1, .17, 1, .17); c.fillStyle = '#c9bfa5'; oval(c, -.4, 0, .15); c.fillStyle = '#8e8a80'; oval(c, .45, -.1, .09); },
    longTable: (c, r) => { c.fillStyle = SH; c.fillRect(-2.9, -.35, 6, 1); box(c, -3, -.5, 6, 1, WOOD2); c.strokeStyle = 'rgba(50,28,10,.35)'; c.lineWidth = .03; line(c, -3, -.17, 3, -.17); line(c, -3, .17, 3, .17); for (let x = -2.5; x < 3; x += 1) { c.fillStyle = r() < .6 ? '#c9bfa5' : '#8e8a80'; oval(c, x, (r() - .5) * .4, .14); } },
    roundTable: c => { c.fillStyle = SH; oval(c, .1, .13, .72); c.fillStyle = DARKWOOD; oval(c, 0, 0, .72); c.fillStyle = WOOD2; oval(c, 0, 0, .66); c.fillStyle = '#c9bfa5'; oval(c, -.22, .1, .13); c.fillStyle = '#8e8a80'; oval(c, .25, -.18, .09); },
    stool: c => { c.fillStyle = SH; oval(c, .05, .06, .22); c.fillStyle = '#6a4a2e'; oval(c, 0, 0, .22); c.fillStyle = '#8a6440'; oval(c, 0, 0, .16); },
    bench: (c, r, t) => { const w = t.w || 2; c.fillStyle = SH; c.fillRect(-w / 2 + .06, -.1, w, .34); box(c, -w / 2, -.17, w, .34, '#85603c'); },
    bed: (c, r, t) => { c.fillStyle = SH; c.fillRect(-.4, -.85, 1, 2); box(c, -.5, -1, 1, 2, WOOD); box(c, -.42, -.9, .84, 1.8, '#d5ccb6', 'rgba(0,0,0,.2)'); c.fillStyle = t.color || '#5a6d80'; c.fillRect(-.42, -.3, .84, 1.2); c.fillStyle = '#ece5d3'; c.fillRect(-.32, -.82, .64, .36); },
    counter: c => { c.fillStyle = SH; c.fillRect(-2.4, -.25, 5, .8); box(c, -2.5, -.4, 5, .8, '#6e4c2e'); c.fillStyle = '#9b7248'; c.fillRect(-2.42, -.32, 4.84, .4); c.fillStyle = '#c0b69c'; for (const x of [-1.7, -.2, 1.5]) oval(c, x, -.08, .1); },
    shelf: (c, r) => { c.fillStyle = SH; c.fillRect(-1.4, -.2, 3, .7); box(c, -1.5, -.35, 3, .7, DARKWOOD); for (let x = -1.42; x < 1.36;) { const w = .07 + r() * .08; c.fillStyle = pick(r, ['#7d3f35', '#3f5a6b', '#5b6b3c', '#8a6d38', '#5c4766', '#9a8c70']); c.fillRect(x, -.27, w - .015, .5); x += w; } },
    rug: (c, r, t) => { const [w, h] = t.size || [4, 2.4], k = t.color || '#7a3b36'; c.fillStyle = k; c.fillRect(-w / 2, -h / 2, w, h); c.strokeStyle = 'rgba(222,190,120,.65)'; c.lineWidth = .08; c.strokeRect(-w / 2 + .18, -h / 2 + .18, w - .36, h - .36); c.lineWidth = .03; c.strokeRect(-w / 2 + .34, -h / 2 + .34, w - .68, h - .68); },
    stairs: (c, r, t) => { const [w, h] = t.size || [2, 2], n = Math.round(h * 2.5); for (let i = 0; i < n; i++) { const v = 150 - i / n * 95; box(c, -w / 2, -h / 2 + i * h / n, w, h / n, `rgb(${v | 0},${v * .96 | 0},${v * .9 | 0})`); } },
    house: (c, r, t) => {
      const [w, h] = t.size || [6, 5], k = t.color || '#7b4a38'; c.fillStyle = SH; c.fillRect(-w / 2 + .25, -h / 2 + .3, w, h);
      c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip(); c.fillStyle = k; c.fillRect(-w / 2, -h / 2, w, h); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(-w / 2, 0, w, h / 2);
      c.lineWidth = .035; c.strokeStyle = 'rgba(0,0,0,.25)'; for (let y = -h / 2, j = 0; y < h / 2; y += .36, j++) { line(c, -w / 2, y, w / 2, y); for (let x = -w / 2 + (j % 2) * .22; x < w / 2; x += .44) line(c, x, y, x, y + .36); }
      for (let i = 0; i < w * h * .8; i++) { c.fillStyle = r() < .5 ? 'rgba(0,0,0,.1)' : 'rgba(255,235,205,.1)'; c.fillRect(-w / 2 + Math.floor(r() * w / .44) * .44, -h / 2 + Math.floor(r() * h / .36) * .36, .44, .36); }
      c.restore(); c.fillStyle = 'rgba(255,235,205,.3)'; c.fillRect(-w / 2, -.1, w, .14); c.strokeStyle = 'rgba(20,12,8,.7)'; c.lineWidth = .08; c.strokeRect(-w / 2, -h / 2, w, h);
      if (t.chimney !== false) { c.fillStyle = SH; c.fillRect(w / 4 + .1, -h / 4 + .12, .7, .7); box(c, w / 4, -h / 4, .7, .7, '#7f7a72'); c.fillStyle = '#26211e'; c.fillRect(w / 4 + .18, -h / 4 + .18, .34, .34); }
    },
    stall: (c, r, t) => { const k = t.color || '#8c3f38'; c.fillStyle = SH; c.fillRect(-1.35, -.8, 3, 2); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#ddd0b2' : k; c.fillRect(-1.5 + i * .5, -1, .5, 2); } c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(-1.5, 0, 3, 1); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = .05; c.strokeRect(-1.5, -1, 3, 2); },
    tower: c => { c.fillStyle = SH; oval(c, .2, .25, 2.1); c.fillStyle = '#4a4742'; oval(c, 0, 0, 2.1); for (let i = 0; i < 14; i++) { c.save(); c.rotate(i * .4488); box(c, 1.55, -.27, .48, .54, i % 2 ? '#8d887f' : '#a09b91'); c.restore(); } c.fillStyle = '#77736b'; oval(c, 0, 0, 1.5); c.fillStyle = '#3b2a1c'; c.fillRect(-.4, -.4, .8, .8); },
    boat: c => { const p = [[-1.5, 0], [-.9, -.5], [.6, -.5], [1.4, 0], [.6, .5], [-.9, .5]]; c.fillStyle = SH; poly(c, moved(p, .1, .15)); c.fillStyle = DARKWOOD; poly(c, p); c.fillStyle = '#94693f'; poly(c, moved(p, 0, 0, .82)); c.fillStyle = '#5d4229'; c.fillRect(-.6, -.4, .2, .8); c.fillRect(.3, -.4, .2, .8); },
    mast: c => { c.fillStyle = SH; oval(c, .12, .16, .48); c.fillStyle = '#3d2a1a'; oval(c, 0, 0, .48); c.fillStyle = '#94693f'; oval(c, 0, 0, .34); c.fillStyle = '#b98a57'; oval(c, -.05, -.05, .16); },
    hatch: c => { box(c, -1, -1, 2, 2, DARKWOOD); c.fillStyle = '#17100a'; c.fillRect(-.82, -.82, 1.64, 1.64); c.strokeStyle = '#8a6440'; c.lineWidth = .11; for (const k of [-.55, -.18, .18, .55]) { line(c, k, -.85, k, .85); line(c, -.85, k, .85, k); } },
    cage: c => { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(-.9, -.9, 2, 2); c.strokeStyle = '#34322f'; c.lineWidth = .12; c.strokeRect(-1, -1, 2, 2); c.lineWidth = .05; for (let k = -.75; k < 1; k += .25) { line(c, k, -1, k, 1); } },
    grate: c => { box(c, -.45, -.45, .9, .9, '#191818'); c.strokeStyle = '#77726a'; c.lineWidth = .07; for (const k of [-.25, 0, .25]) line(c, k, -.42, k, .42); },

    // Things with a length, drawn where they are written
    fence: (c, r, t) => run(t.l, 1, (x, y, i, n) => { c.fillStyle = DARKWOOD; oval(c, x, y, .1); }, () => { const [x1, y1, x2, y2] = t.l; c.strokeStyle = SH; c.lineWidth = .1; line(c, x1 + .06, y1 + .09, x2 + .06, y2 + .09); c.strokeStyle = WOOD2; c.lineWidth = .08; line(c, x1, y1, x2, y2); }),
    wall: (c, r, t) => slab(c, r, t.l, t.w || .5, t.wood ? ['#2b1d12', WOOD, WOOD2] : ['#2b2927', '#8b8781', '#a5a099'], t.wood),
    lowWall: (c, r, t) => run(t.l, .42, (x, y) => { c.save(); c.translate(x + (r() - .5) * .1, y + (r() - .5) * .1); rough(c, r, .27, ...STONE); c.restore(); }),
    door: (c, r, t) => { const [x1, y1, x2, y2] = t.l; c.lineCap = 'butt'; c.strokeStyle = '#1d130b'; c.lineWidth = .34; line(c, x1, y1, x2, y2); c.strokeStyle = t.iron ? '#55565b' : '#95683d'; c.lineWidth = .22; line(c, x1, y1, x2, y2); },
    bridge: (c, r, t) => {
      const [x, y, w, h] = t.r, across = t.across, L = across ? h : w, W = across ? w : h; c.save(); c.translate(x, y); if (across) { c.translate(w, 0); c.rotate(Math.PI / 2); }
      c.fillStyle = SH; c.fillRect(0, across ? -.3 : .2, L, W + .1); c.fillStyle = t.stone ? '#4b4742' : '#38261a'; c.fillRect(0, 0, L, W);
      for (let i = 0; i < L - .01; i += .5) { const v = (r() - .5) * 26; if (t.stone) for (let j = 0; j < W; j++) { const u = 126 + (r() - .5) * 24; c.fillStyle = `rgb(${u | 0},${u * .97 | 0},${u * .91 | 0})`; c.fillRect(i + .02, j + .02, .46, .96); } else { c.fillStyle = `rgb(${142 + v | 0},${106 + v | 0},${70 + v | 0})`; c.fillRect(i + .025, .04, .45, W - .08); } }
      c.fillStyle = t.stone ? '#9b968c' : '#5f432b'; if (!t.dock) { c.fillRect(0, -.12, L, .24); c.fillRect(0, W - .12, L, .24); } else for (let i = .25; i < L; i += 2) { c.fillStyle = '#3f2b1b'; oval(c, i, .08, .16); oval(c, i, W - .08, .16); } c.restore();
    },
    rails: (c, r, t) => { const [x1, y1, x2, y2] = t.l, d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; c.strokeStyle = '#5a4029'; c.lineWidth = .16; for (let i = .2; i < d; i += .5) line(c, x1 + ux * i - uy * .5, y1 + uy * i + ux * .5, x1 + ux * i + uy * .5, y1 + uy * i - ux * .5); c.strokeStyle = '#2d2b2b'; c.lineWidth = .1; for (const k of [-.3, .3]) line(c, x1 - uy * k, y1 + ux * k, x2 - uy * k, y2 + ux * k); c.strokeStyle = '#8f8d8b'; c.lineWidth = .04; for (const k of [-.3, .3]) line(c, x1 - uy * k, y1 + ux * k, x2 - uy * k, y2 + ux * k); },
    crops: (c, r, t) => { const [x, y, w, h] = t.r; c.fillStyle = 'rgba(80,56,32,.85)'; c.fillRect(x, y, w, h); for (let j = .25; j < h; j += .5) { c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(x, y + j + .1, w, .12); for (let i = .15; i < w; i += .28) { c.fillStyle = pick(r, t.gold ? ['#b39a45', '#c9b05b', '#9c8538'] : ['#5d7f38', '#719246', '#4b6c2e']); oval(c, x + i, y + j, .11 + r() * .05); } } }
  };
  function run([x1, y1, x2, y2], gap, at, before) { if (before) before(); const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / gap)); for (let i = 0; i <= n; i++) at(x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n, i, n); }
  function slab(c, r, [x1, y1, x2, y2], w, [dark, mid, light], plain) {
    const d = Math.hypot(x2 - x1, y2 - y1); c.save(); c.translate(x1, y1); c.rotate(Math.atan2(y2 - y1, x2 - x1));
    c.fillStyle = SH; c.fillRect(-w / 2 + .1, -w / 2 + .14, d + w, w); c.fillStyle = dark; c.fillRect(-w / 2, -w / 2, d + w, w); c.fillStyle = mid; c.fillRect(-w / 2 + .05, -w / 2 + .05, d + w - .1, w - .1); c.fillStyle = light; c.fillRect(-w / 2 + .05, -w / 2 + .05, d + w - .1, w * .35);
    if (!plain) { c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = .04; for (let i = .5 + r() * .3; i < d; i += .7 + r() * .4) line(c, i, -w / 2, i, w / 2); } c.restore();
  }

  // What lies flat goes first, then low things, then trees over everything.
  const ORDER = { crops: 0, bridge: 0, rails: 1, rug: 1, grate: 1, stairs: 1, bones: 1, tree: 4, pine: 4, snowPine: 4, palm: 4, deadTree: 3, wall: 3, door: 3, house: 3, tower: 4 };
  function paint(ctx, p, px, newCanvas) {
    ctx.save(); ctx.scale(px, px);
    paintGround(ctx, p, px, newCanvas); marks(ctx, p); floors(ctx, p);
    const list = p.things.map((t, i) => [ORDER[t.type] == null ? 2 : ORDER[t.type], i, t]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    for (const [, , t] of list) {
      const rnd = rng(t.seed), draw = DRAW[t.type === 'tree' && p.def.autumn ? 'autumn' : t.type];
      ctx.save();
      if (t.x != null) { ctx.translate(t.x, t.y); if (t.a && !(t.loose && /tree|pine|rock|boulder|bush/i.test(t.type))) ctx.rotate(t.a); ctx.scale(t.s, t.s); }
      draw(ctx, rnd, t); ctx.restore();
    }
    if (p.def.tint) { ctx.fillStyle = p.def.tint; ctx.fillRect(0, 0, p.cols, p.rows); }
    ctx.restore();
  }

  const api = { plan, paint, GROUND, THING, DRAW };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MapArt = api;
})(typeof window !== 'undefined' ? window : globalThis);
