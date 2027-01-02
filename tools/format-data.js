// Lays out the game data so GitHub Desktop shows exactly what changed: shared/primordium-data.js with one ability, perk,
// race, or trait to a line, and shared/npc-data.js with one field to a line. Only the layout: the contents stay the same.
//   node tools/format-data.js          after replacing or hand-editing those files
//   node tools/format-data.js --read   also fills in the rules the apps use from the text (tools/lib/read-rules.js), and
//                                      lists every one it changed. Check that list against the text.
const fs = require('fs'), path = require('path');
const { confirmed, readEntry, readCreatureType } = require('./lib/read-rules.js');
const FILE = 'shared/primordium-data.js', NPC_FILE = 'shared/npc-data.js';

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

const npcLayout = npcs => '// Primordium 2.0 NPC Guide: all creatures, generated from the NPC Guide working sheet.\nwindow.PRIMORDIUM_NPCS = ' + JSON.stringify(npcs, null, 1) + ';\n';

// Puts a field right after another one, keeping the order of the rest. Undefined takes it out.
function setAfter(o, after, key, value) {
  const all = Object.entries(o).filter(([k]) => k !== key), at = all.findIndex(([k]) => k === after) + 1 || all.length;
  for (const k of Object.keys(o)) delete o[k];
  if (value !== undefined) all.splice(at, 0, [key, value]);
  Object.assign(o, Object.fromEntries(all));
}
const entriesOf = s => [s.base, ...Object.values(s.paths)].flatMap(t => Object.values(t).flat());

// Every stored rule next to what its text says: [{ where, holder, after, key, read }]. --read and the test both use it.
function rulesInText(data, npcs) {
  const win = { PRIMORDIUM_DATA: data, PrimordiumCore: require('../shared/core.js') };
  new Function('window', fs.readFileSync(path.join(__dirname, '..', 'shared/character-rules.js'), 'utf8'))(win);
  const Skills = require('../gm/js/skills.js')(data);
  return [
    ...data.skills.flatMap(s => entriesOf(s).map(i => ({ where: `${s.name} / ${i.name}`, holder: i, key: 'rules', read: readEntry(i) }))),
    ...data.traits.map(t => ({ where: `trait ${t.name}`, holder: t, key: 'rules', read: win.PrimordiumCharacter.readTrait(t.effect) })),
    ...npcs.flatMap(c => (c.abilities || []).map(a => ({ where: `${c.name} / ${a.name}`, holder: a, after: 'rarity', key: 'type', read: readCreatureType(a) }))),
    ...npcs.filter(c => c.humanoid).map(c => ({ where: c.name, holder: c, after: 'combatSkill', key: 'combatRules', read: Skills.readCombatSkill(c.combatSkill) }))
  ].filter(r => !confirmed(r.holder));
}
const agrees = r => J(r.holder[r.key]) === J(r.read);

module.exports = { FILE, NPC_FILE, layout, npcLayout, rulesInText, agrees };

if (require.main === module) {
  const load = text => { const win = {}; new Function('window', text)(win); return win; };
  const open = rel => { const file = path.join(__dirname, '..', rel), was = fs.readFileSync(file, 'utf8'); return { rel, file, was, win: load(was) }; };
  const main = open(FILE), creatures = open(NPC_FILE), data = main.win.PRIMORDIUM_DATA, npcs = creatures.win.PRIMORDIUM_NPCS;
  if (process.argv.includes('--read')) for (const r of rulesInText(data, npcs).filter(r => !agrees(r))) {
    console.log(`${r.where}: ${r.key} ${J(r.holder[r.key]) || 'none'} -> ${J(r.read) || 'none'}`);
    setAfter(r.holder, r.after, r.key, r.read);
  }
  for (const [f, now, value] of [[main, layout(data), w => w.PRIMORDIUM_DATA], [creatures, npcLayout(npcs), w => w.PRIMORDIUM_NPCS]]) {
    if (J(value(load(now))) !== J(value(f.win))) { console.error(`The new layout would change ${f.rel}. It was not written.`); process.exit(1); }
    fs.writeFileSync(f.file, f.was.includes('\r\n') ? now.replace(/\n/g, '\r\n') : now);
    console.log(`${f.rel}: ${now.split('\n').length - 1} lines`);
  }
}
