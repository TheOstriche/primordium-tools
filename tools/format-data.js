// Lays out shared/primordium-data.js with one ability, perk, race, or trait to a line, so GitHub Desktop shows exactly
// what changed. Only the layout: the contents stay the same. Run after replacing or hand-editing that file:
//   node tools/format-data.js
const fs = require('fs'), path = require('path');
const FILE = 'shared/primordium-data.js';

const J = JSON.stringify;
const block = (open, rows, close, pad) => rows.length ? `${open}\n${rows.map(r => pad + ' ' + r).join(',\n')}\n${pad}${close}` : open + close;
const list = (rows, pad) => block('[', rows.map(r => J(r)), ']', pad);
const named = (o, each, pad) => block('{', Object.entries(o).map(([k, v]) => `${J(k)}: ${each(v, pad + ' ')}`), '}', pad);
const tiers = (o, pad) => named(o, list, pad);

// A skill's own fields share its first line; its tiers and paths follow.
function skill(s, pad) {
  const parts = { base: tiers, paths: (o, p) => named(o, tiers, p) };
  const rows = [];
  let line = [];
  for (const [k, v] of Object.entries(s)) {
    if (!parts[k]) { line.push(`${J(k)}: ${J(v)}`); continue; }
    if (line.length) rows.push(line.join(', '));
    line = [];
    rows.push(`${J(k)}: ${parts[k](v, pad + ' ')}`);
  }
  if (line.length) rows.push(line.join(', '));
  return block('{', rows, '}', pad);
}

function layout(data) {
  const parts = {
    skills: v => block('[', v.map(s => skill(s, '  ')), ']', ' '),
    races: v => named(v, r => J(r), ' '),
    traits: v => list(v, ' ')
  };
  return '// Primordium 2.0 game data, generated from the approved working sheets. One entry to a line (tools/format-data.js).\n'
    + `window.PRIMORDIUM_DATA = ${block('{', Object.entries(data).map(([k, v]) => `${J(k)}: ${parts[k] ? parts[k](v) : J(v)}`), '}', '')};\n`;
}

module.exports = { FILE, layout };

if (require.main === module) {
  const file = path.join(__dirname, '..', FILE), was = fs.readFileSync(file, 'utf8'), win = {};
  new Function('window', was)(win);
  const now = layout(win.PRIMORDIUM_DATA), check = {};
  new Function('window', now)(check);
  if (J(check.PRIMORDIUM_DATA) !== J(win.PRIMORDIUM_DATA)) { console.error('The new layout would change the data. Nothing was written.'); process.exit(1); }
  fs.writeFileSync(file, was.includes('\r\n') ? now.replace(/\n/g, '\r\n') : now);
  console.log(`${FILE}: ${now.split('\n').length - 1} lines`);
}
