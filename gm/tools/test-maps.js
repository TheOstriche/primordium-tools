// Checks the ready-made battle maps (js/maps.js, js/map-art.js) without a browser.
// Run:  node gm/tools/test-maps.js
const Maps = require('../js/maps.js'), Art = require('../js/map-art.js');
let failed = 0;
const check = (ok, label, bad) => { if (!ok) failed++; console.log((ok ? 'ok   ' : 'FAIL ') + label + (ok || !bad ? '' : ': ' + [].concat(bad).join('; '))); };
const bad = test => Maps.MAPS.filter(m => !test(m)).map(m => m.id);
const none = (label, list) => check(!list.length, label, list);

none('every id and name is used once', Maps.MAPS.filter((m, i) => Maps.MAPS.findIndex(o => o.id === m.id || o.name === m.name) !== i).map(m => m.id));
none('every map is in a known group and has the standard or the large size', bad(m => Maps.GROUPS.includes(m.group) && [Maps.STANDARD, Maps.LARGE].some(s => s.cols === m.cols && s.rows === m.rows)));
none('every ground and piece is one the painter knows', bad(m => [m.ground, ...(m.layers || []).map(l => l.ground)].every(g => Art.GROUND[g])
  && [...(m.things || []).map(t => t[0]), ...(m.scatter || []).flatMap(s => s.type)].every(t => Art.THING[t] && Art.DRAW[t])));
check(Maps.MAPS.every(m => Maps.find(Maps.keyOf(m)) === m), 'a saved key finds its map');
check([null, undefined, 5, 'map-abc', 'ready:', 'ready:nothing', 'ready:__proto__', 'ready:constructor'].every(k => Maps.find(k) === null), 'any other key finds nothing');

// Paint each map on a stand-in canvas that notes numbers that are not numbers.
let wrong = 0, calls = 0;
const ctx = new Proxy({}, { get: (t, k) => k === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) : k in t ? t[k] : (...a) => { calls++; if (a.some(v => typeof v === 'number' && !Number.isFinite(v))) wrong++; }, set: (t, k, v) => { t[k] = v; return true; } });
const canvas = () => ({ getContext: () => ctx });
const plans = {};
none('every map paints', bad(m => { try { wrong = calls = 0; Art.paint(ctx, plans[m.id] = Art.plan(m), 2, canvas); return !wrong && calls; } catch (e) { return false; } }));
const text = p => JSON.stringify([p.things, p.open]);
none('a map comes out the same every time', bad(m => text(Art.plan(m)) === text(plans[m.id])));

// A big fight lines up on every map: on open squares, inside the map, nobody sharing a square, sides apart.
const SIZE = { Huge: [2, 2], Massive: [3, 3], Large: [2, 1] }, footprint = c => SIZE[c.size] || [1, 1];
const fight = () => [...Array.from({ length: 6 }, () => ({ kind: 'player' })), { kind: 'ally', size: 'Large' }, ...Array.from({ length: 8 }, () => ({ kind: 'enemy' })), { kind: 'enemy', size: 'Huge' }, { kind: 'enemy', size: 'Massive' }].map(c => Object.assign({ x: null, y: null }, c));
const cells = c => { const [w, h] = footprint(c), out = []; for (let y = c.y; y < c.y + h; y++) for (let x = c.x; x < c.x + w; x++) out.push([x, y]); return out; };
none('17 tokens line up on every map', bad(m => {
  const open = m.anySize ? () => true : plans[m.id].isOpen, list = fight();
  Maps.placeTokens(list, m, footprint, open);
  const all = list.flatMap(cells), mid = k => { const l = list.filter(c => (c.kind === 'enemy') === k); return l.reduce((t, c) => t + c.x, 0) / l.length; };
  return all.every(([x, y]) => x >= 0 && y >= 0 && x < m.cols && y < m.rows && open(x, y)) && new Set(all.map(String)).size === all.length && mid(true) - mid(false) > m.cols / 3;
}));
const tiny = fight(); Maps.placeTokens(tiny, { cols: 4, rows: 4 }, footprint, () => true);
check(tiny.every(c => c.x >= 0 && c.y >= 0 && c.x + footprint(c)[0] <= 4 && c.y + footprint(c)[1] <= 4), 'too many tokens for a tiny map still land on it');
const stay = [{ kind: 'enemy', x: 28, y: 10 }, { kind: 'enemy', x: null, y: null }]; Maps.placeTokens(stay, Maps.STANDARD, footprint, () => true);
check(stay[0].x === 28 && stay[0].y === 10 && !(stay[1].x === 28 && stay[1].y === 10), 'a new token does not land on one already placed');

console.log(failed ? '\n' + failed + ' check(s) failed' : '\nAll checks passed (' + Maps.MAPS.length + ' maps)');
process.exit(failed ? 1 : 0);
