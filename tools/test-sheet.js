// Checks that characters saved by earlier versions of the sheet still open with everything they had (sheet/js/store.js).
// Run: node tools/test-sheet.js
const fs = require('fs'), path = require('path'), vm = require('vm');
let failed = 0;
const check = (ok, name) => { console.log((ok ? 'ok   ' : 'FAIL ') + name); if (!ok) failed++; };

// store.js as the page loads it, with only the parts of a browser it touches.
const noop = () => {};
const box = { console, setTimeout, clearTimeout, localStorage: { getItem: () => null, setItem: noop, removeItem: noop }, document: { addEventListener: noop }, addEventListener: noop };
box.window = box;
vm.createContext(box);
for (const f of ['shared/core.js', 'shared/primordium-data.js', 'sheet/data.js', 'sheet/js/store.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), box, { filename: f });
const { adopt, upgrade, blank } = vm.runInContext('({ adopt, upgrade, blank })', box);
const open = c => { const text = JSON.stringify({ [c.id]: c }); return upgrade(Object.values(adopt(JSON.parse(text)))[0]); };

// A character as the version before the Gameplay tab saved it (2026-12): one text for all notes.
const old = { ...JSON.parse(JSON.stringify(blank('Old'))), id: 'old1', notes: 'Met the smith\n\nOwes 50 marks', marks: 320, mode: 'combat', resist: 'Fire',
  items: [{ id: 'i1', name: 'Sword', qty: 1, equipped: true, kind: 'weapon', wtype: 'Sword', tier: 3 }], aug: [{ id: 'a1', cat: 'stack', type: 'Flame', count: 2, need: 4 }] };
delete old.noteList;
const now = open(old), rest = c => { const { notes, noteList, ...r } = c; return JSON.stringify(r); };
check(now.noteList.length === 1 && now.noteList[0].text === old.notes && now.noteList[0].title && now.noteList[0].id, 'the old notes become the first note, word for word');
check(rest(now) === rest(old), 'nothing else about the character changes');
check(upgrade(now).noteList.length === 1 && open(now).noteList.length === 1, 'opening it again does not repeat the note');
check(open({ ...old, notes: '' }).noteList.length === 0, 'empty notes make no note');
const both = open({ ...now, notes: 'typed on an old phone' });
check(both.noteList.length === 2 && both.noteList[1].text === 'typed on an old phone', 'notes typed in an old version are added to the list, not lost');

// Version 1: equipment, weapons, and stacks kept apart.
const first = open({ id: 'v1', name: 'First', level: 2, stats: {}, equip: [{ item: 'Cap', armor: 1 }], weapons: [{ item: 'Axe', tier: 1 }], inventory: 'rope', stacks: { Flame: 2 }, notes: 'x' });
check(first.items.length === 3 && first.aug.length === 1 && first.noteList.length === 1, 'a version 1 character keeps its gear, stacks, and notes');

const odd = open({ id: 'x', name: 'Odd', noteList: [null, 5, { id: '"><img>', title: 't', text: 'u' }] });
check(odd.noteList.length === 1 && /^[\w-]+$/.test(odd.noteList[0].id) && open({ id: 'y', name: 'Y', noteList: 'text' }).noteList.length === 0, 'damaged notes in a backup are dropped or given a safe id');

// Damaged or hand-edited backups: whatever a field holds, the character comes back in a shape the app can show.
const full = { ...now, id: 'full', traits: [{ name: 'Nimble', effect: '+1 Agility', cost: 1 }], abilities: [{ name: 'Gift', skill: '' }], deckPicks: { a: '2' },
  skills: { Sword: { base: 4, path: 'Duelist', ptier: 2 }, Tactics: { base: 1, path: '', ptier: 0 } } };
check(JSON.stringify(open(full)) === JSON.stringify(full), 'a sound character is not changed by the repairs');
const SHAPES = { stats: 'set', trin: 'set', skills: 'set', items: 'list', aug: 'list', traits: 'list', abilities: 'list', noteList: 'list' };
const fits = c => Object.entries(SHAPES).every(([k, want]) => want === 'list'
  ? Array.isArray(c[k]) && c[k].every(x => x && typeof x === 'object') : c[k] && typeof c[k] === 'object' && !Array.isArray(c[k]))
  && Object.values(c.skills).every(x => x && x.base >= 0 && x.base <= 4);
const wrong = Object.keys(SHAPES).concat('deckPicks', 'equip', 'weapons').flatMap(k => [5, 'x', true, null, {}, [], [null], [5, 'x']].filter(v => {
  try { return !fits(open({ ...full, [k]: v })) || !fits(open({ id: 'v', name: 'V', [k]: v })); } catch (e) { return true; }
}).map(v => `${k}: ${JSON.stringify(v)}`));
check(!wrong.length, 'a wrong value in any field is repaired' + (wrong.length ? ': ' + wrong.join('; ') : ''));
const mixed = open({ ...full, items: [null, ...full.items], traits: [5, ...full.traits] });
check(JSON.stringify(mixed.items) === JSON.stringify(full.items) && JSON.stringify(mixed.traits) === JSON.stringify(full.traits), 'the sound entries beside a damaged one are kept');
const tiers = open({ ...full, skills: { Sword: { base: 1e999, path: '', ptier: -3 }, constructor: { base: 1 }, Bow: null, Fire: 3 } });
check(JSON.stringify(Object.keys(tiers.skills)) === '["Sword"]' && tiers.skills.Sword.base <= 4 && tiers.skills.Sword.ptier === 0, 'impossible tiers and unknown skills are put right');
process.exit(failed ? 1 : 0);
