// Checks handing a character from the sheet to the GM tool by QR code: what the code carries (shared/character-rules.js),
// that anything else is refused, and that the GM tool's reader (gm/lib/jsQR.js) reads the codes shared/qr.js draws, also
// small, tilted, blurred and noisy as a camera sees them.   Run: node tools/test-scan.js
const fs = require('fs'), path = require('path');
global.window = globalThis;
for (const f of ['core.js', 'primordium-data.js', 'character-rules.js', 'qr.js']) eval(fs.readFileSync(path.join(__dirname, '..', 'shared', f), 'utf8'));
const jsQR = require('../gm/lib/jsQR.js');
const C = window.PrimordiumCharacter, D = window.PRIMORDIUM_DATA, QR = window.PrimordiumQR;
let fails = 0;
const check = (ok, msg) => { console.log((ok ? 'ok   ' : 'FAIL ') + msg); if (!ok) fails++; };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ---------- what the code carries ---------- */
const base = { id: 'mb3x9k2a', name: 'Kara', race: '', level: 1, hpBase: 40, hpOther: 0, armorOther: 0, trin: {}, stats: { STR: 1, AGI: 0, KNO: 0, SPD: 2, PER: -1, SPE: 0 }, skills: {}, traits: [], items: [] };
const skills = Object.fromEntries(D.skills.map(s => [s.name, { base: 4, path: Object.keys(s.paths)[0], ptier: 4 }]));
const party = [base,
  ...Object.keys(D.races).map((race, i) => ({ ...base, id: 'r' + i, name: 'Of ' + race, race, level: i + 1, trin: { dmg: 'AGI', a: 'HP', b: 'PER' } })),
  { ...base, id: 'full', name: 'Þórr “the Quiet” 龍', level: 20, skills, traits: D.traits, hpOther: 7, armorOther: 2, items: [{ kind: 'armor', slot: 'Chest', armor: 12, equipped: true }] },
  { ...base, id: 'blank', name: '  ', level: '', hpBase: '', stats: {} }];
check(party.every(c => same(C.readScan(C.scanText(c)), C.forGM(c))), `${party.length} characters come out of the code exactly as a backup import gives them`);
const full = C.core(party[party.length - 2]), g = C.readScan(C.scanText(party[party.length - 2]));
check(g.hp === full.maxhp && g.armor === full.armor && same(g.stats, full.st), 'HP is the maximum, armor the total, and stats include skills, traits and race');
check([...C.readScan(C.scanText({ ...base, name: '龍'.repeat(200) })).name].length === 60, 'a very long name is shortened, not refused');

/* ---------- anything else is refused ---------- */
const row = (over = {}) => { const a = ['ab1', 'Kara', '', 3, 40, 2, 0, 0, 0, 0, 0, 0]; for (const [i, v] of Object.entries(over)) a[i] = v; return 'PRMCHAR1' + JSON.stringify(a); };
check(!!C.readScan(row()), 'a well-formed code is taken');
const bad = ['', null, 'https://example.com', 'PRMCHAR1', 'PRMCHAR1{}', 'PRMCHAR1[1]', row({ 0: '"><b>' }), row({ 0: 5 }), row({ 1: ' ' }), row({ 1: 7 }), row({ 3: 0 }), row({ 4: '40' }), row({ 4: 1e9 }), row({ 5: null }), row({ 11: [] }), row({ 12: 1 }), row({ 1: 'x'.repeat(61) })];
check(bad.every(t => C.readScan(t) === null), `${bad.length} damaged or foreign codes are refused`);
check(C.readScan(row({ 2: '__proto__' })).race === '' && C.readScan(row({ 2: 'Nobody' })).race === '', 'an unknown race is left out');

/* ---------- the reader reads what qr.js draws ---------- */
// A picture of the code: px per module, turned by angle, its far side narrowed by tilt, then blurred, dimmed and noisy.
function photo(text, { px, angle = 0, tilt = 0, blur = 0, noise = 0, low = 0, high = 255 }) {
  const q = QR.make(text), W = 640, H = 480, grey = new Float32Array(W * H), cos = Math.cos(angle), sin = Math.sin(angle);
  const at = (x, y) => {
    const dx = x - W / 2, dy = y - H / 2, u = dx * cos + dy * sin, v = dy * cos - dx * sin, k = 1 / (1 - tilt * u / W), mx = Math.floor(u * k / px + q.size / 2), my = Math.floor(v * k / px + q.size / 2);
    if (mx >= 0 && my >= 0 && mx < q.size && my < q.size) return q.dark(mx, my) ? low : high;
    return mx >= -4 && my >= -4 && mx < q.size + 4 && my < q.size + 4 ? high : 90;   // the white edge, then the room
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) grey[y * W + x] = (at(x, y) + at(x + .5, y) + at(x, y + .5) + at(x + .5, y + .5)) / 4;
  let seed = 7;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647 - .5;
  const out = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let sum = 0, n = 0;
    for (let j = -blur; j <= blur; j++) for (let i = -blur; i <= blur; i++) if (x + i >= 0 && x + i < W && y + j >= 0 && y + j < H) { sum += grey[(y + j) * W + x + i]; n++; }
    const o = (y * W + x) * 4; out[o] = out[o + 1] = out[o + 2] = sum / n + rand() * noise; out[o + 3] = 255;
  }
  const r = jsQR(out, W, H, { inversionAttempts: 'dontInvert' });
  return r && r.data;
}
const texts = party.map(C.scanText);
check(texts.every(t => photo(t, { px: 6 }) === t), 'every code is read from a plain picture, letters outside English included');
const views = { 'small (3 pixels a square)': { px: 3 }, turned: { px: 5, angle: .5 }, tilted: { px: 6, angle: .1, tilt: .5 }, 'blurred and noisy': { px: 6, blur: 2, noise: 20 }, 'dim, with little contrast': { px: 5, angle: -.2, blur: 1, low: 70, high: 150, noise: 20 } };
for (const [name, view] of Object.entries(views)) check([0, 3].every(i => photo(texts[i], view) === texts[i]), `read when ${name}`);

const sizes = texts.map(t => QR.make(t).version);
check(Math.max(...sizes.slice(0, -2)) <= 6, `codes stay coarse (sizes ${Math.min(...sizes)} to ${Math.max(...sizes)} of 40)`);

console.log(fails ? `\n${fails} check(s) failed` : '\nAll checks passed');
process.exit(fails ? 1 : 0);
