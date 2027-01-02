// Checks that the stored data agrees with itself and with the code: names the code looks up exist, every value
// is one the apps understand, and the Codex's notes line up with the shared lists.
// Run: node tools/test-data.js   (or node tools/test.js for every test)
const fs = require('fs'), path = require('path');
const { root, read, perksNamedInCode } = require('./lib/data-links.js');
const { FILE: DATA_FILE, NPC_FILE, layout, npcLayout, rulesInText, agrees } = require('./format-data.js');
const { CONFIRMED, readEntry } = require('./lib/read-rules.js');
global.window = {};
for (const f of ['shared/core.js', 'shared/primordium-data.js', 'shared/npc-data.js', 'shared/guide-data.js', 'codex/codex-data.js']) eval(fs.readFileSync(path.join(root, f), 'utf8'));
const Core = window.PrimordiumCore, P = window.PRIMORDIUM_DATA, NPCS = window.PRIMORDIUM_NPCS, C = window.CODEX_DATA, G = window.PRIMORDIUM_GUIDE;
let fails = 0;
const check = (ok, msg, bad) => { console.log((ok ? 'ok   ' : 'FAIL ') + msg + (ok || !bad ? '' : ': ' + [].concat(bad).slice(0, 8).join('; '))); if (!ok) fails++; };
const same = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());

/* ---------- skills ---------- */
const entriesOf = s => [...Object.entries(s.base).flatMap(([t, l]) => l.map(e => ({ ...e, where: `${s.name} Tier ${t}` }))),
  ...Object.entries(s.paths).flatMap(([p, tiers]) => Object.entries(tiers).flatMap(([t, l]) => l.map(e => ({ ...e, where: `${s.name} / ${p} ${t}` }))))];
const entries = P.skills.flatMap(entriesOf);
check(new Set(P.skills.map(s => s.name)).size === P.skills.length, `${P.skills.length} skills, all names unique`);
check(P.skills.every(s => same(Object.keys(s.base), ['0', '1', '2', '3', '4'])), 'every skill has Tier 0 and Base Tiers 1-4',
  P.skills.filter(s => !same(Object.keys(s.base), ['0', '1', '2', '3', '4'])).map(s => s.name));
const badPath = P.skills.flatMap(s => Object.entries(s.paths).filter(([, t]) => !same(Object.keys(t), ['1', '2', '3', '4'])).map(([p]) => s.name + ' / ' + p));
check(!badPath.length, 'every path has Tiers 1-4', badPath);
const badEntry = entries.filter(e => !['ability', 'perk'].includes(e.kind) || !e.name || !e.usage ||
  (e.kind === 'ability' && (!Core.RARITIES.includes(e.rarity) || !['Standard', 'Quick', 'Defensive'].includes(e.type))));
check(!badEntry.length, `${entries.length} abilities and perks have a kind, name, and usage (abilities: a rarity and type)`, badEntry.map(e => e.where + ' / ' + e.name));
const badFx = entries.filter(e => (e.effects || []).some(f => !((f.stat && Core.STATS.includes(f.stat) && Number.isFinite(f.add)) || Number.isFinite(f.maxhp) || Number.isFinite(f.armor) ||
  (Core.STATS.includes(f.maxhpPerStat) && Number.isFinite(f.per)))));
check(!badFx.length, 'every effect is a stat, maxhp, armor, or maxhpPerStat change', badFx.map(e => e.where + ' / ' + e.name));

/* ---------- names the code depends on ---------- */
for (const g of perksNamedInCode()) {
  const pool = g.skill ? entriesOf(P.skills.find(s => s.name === g.skill)) : entries;
  const missing = g.names.filter(n => !pool.some(e => e.name === n));
  check(g.names.length && !missing.length, `${g.names.length} names used by ${g.where} exist${g.skill ? ' in ' + g.skill : ''}`, missing);
}
check(P.skills.some(s => s.name === 'Tactics'), 'the Tactics skill exists (the deck is built from it)');

/* ---------- the rules stored beside each text ---------- */
// The apps use the stored rules and never read the text, so the two must say the same (tools/lib/read-rules.js).
const stored = rulesInText(P, NPCS), apart = stored.filter(r => !agrees(r));
check(!apart.length, `${stored.filter(r => r.holder[r.key] !== undefined).length} stored rules say the same as their text (if not: node tools/format-data.js --read takes the text's side; a wording it can not read goes in CONFIRMED)`,
  apart.map(r => `${r.where}: stored ${JSON.stringify(r.holder[r.key]) || 'none'}, text ${JSON.stringify(r.read) || 'none'}`));
const texts = new Set([...entries.map(e => e.name + '|' + e.usage), ...P.traits.map(t => t.name + '|' + t.effect)]);
check(Object.entries(CONFIRMED).every(([name, text]) => texts.has(name + '|' + text)), 'every wording confirmed by hand is still in the data');
const whole = v => Number.isInteger(v) && v > 0;
const badRules = entries.filter(e => e.rules && !(Object.keys(e.rules).every(k => ['bonus', 'attack', 'hand', 'firstPhaseOnly', 'statTwice'].includes(k)) && ['bonus', 'firstPhaseOnly', 'statTwice'].every(k => e.rules[k] === undefined || e.rules[k] === true)
  && (!e.rules.attack || ['strikes', 'dice', 'sides'].every(k => whole(e.rules.attack[k]))) && [undefined, 'off', 'both'].includes(e.rules.hand)));
check(!badRules.length, 'every stored rule of an ability or perk is one the apps know', badRules.map(e => e.where + ' / ' + e.name));
check(JSON.stringify(readEntry(Core.UNARMED)) === JSON.stringify(Core.UNARMED.rules), 'the unarmed strike\'s rules match its text');

// One entry to a line, so GitHub Desktop shows which ability, race, or trait changed.
check(read(NPC_FILE).replace(/\r\n/g, '\n') === npcLayout(NPCS), `${NPC_FILE} has one field to a line (if not, run node tools/format-data.js)`);
check(read(DATA_FILE).replace(/\r\n/g, '\n') === layout(P), `${DATA_FILE} has one entry to a line (if not, run node tools/format-data.js)`);

/* ---------- races and traits ---------- */
const races = Object.entries(P.races);
check(races.every(([, r]) => Number.isInteger(r.hp) && r.stats.length === 6 && r.stats.every(Number.isInteger) && Array.isArray(r.traits)),
  `${races.length} races have HP, six stats, and specials`);
check(same(Object.keys(G.raceLore), Object.keys(P.races)), 'every race has guide lore and every lore entry is a race');
check(P.races.Trin && P.races.Trin.choice, 'Trin exists with its stat choice (the sheet and character-rules.js handle it by name)');
check(new Set(P.traits.map(t => t.name)).size === P.traits.length, `${P.traits.length} traits, all names unique`);
const traitGroups = G.traitSections.flatMap(s => s.groups);
check(P.traits.every(t => ['Physical', 'Mental', 'Major'].includes(t.category) && Number.isInteger(t.cost) && t.effect),
  'every trait has a known category, a whole-number cost, and an effect', P.traits.filter(t => !['Physical', 'Mental', 'Major'].includes(t.category)).map(t => t.name));
// The group sets what may be taken together, so it must agree with what the trait does (owner, 2026-12-27).
const groupOf = t => { const m = t.effect.match(/^[+-]\d+ (\w+)$/); return t.category === 'Major' ? 'Gameplay changing' : m ? (m[1] === 'HP' ? 'Age' : m[1]) : /^Start with Base Tier/.test(t.effect) ? 'Previous job' : 'Other'; };
check(P.traits.every(t => t.group === groupOf(t)), 'every trait is in the group its effect belongs to', P.traits.filter(t => t.group !== groupOf(t)).map(t => t.name));
check(same(new Set(P.traits.map(t => t.group)), traitGroups) && new Set(traitGroups).size === traitGroups.length, 'the trait sections list every group once');
check(P.traits.every(t => !/^\+[3-9] (Speed|Perception|Speech|Strength|Agility|Knowledge)$/.test(t.effect)), 'no trait raises a stat by more than 2');
check(new Set(P.traits.filter(t => t.group === 'Previous job').map(t => t.cost)).size === 1, 'every previous job costs the same');

/* ---------- guide text and Codex notes line up with the shared lists ---------- */
check(same(Object.keys(G.skillNotes), P.skills.map(s => s.name)), 'every skill has a guide summary and every summary is a skill');
check(Object.values(G.skillNotes).every(s => !s.stat || 'ASK'.includes(s.stat)), 'every damage stat letter is A, S, or K');
check(JSON.stringify(G.wealth.map(w => w.roll)) === '[1,2,3,4]' && G.wealth.every(w => Number.isInteger(w.marks)) && JSON.stringify(G.equipment.map(w => w.roll)) === '[1,2,3,4]' && G.equipment.every(w => w.gear && w.condition > 0 && w.condition <= 1), 'starting wealth and starting equipment each cover a D4');
const families = new Set(NPCS.map(n => n.family));
check(Object.keys(C.creatureFamilies).every(f => families.has(f)), 'every Codex family note names a family that has creatures',
  Object.keys(C.creatureFamilies).filter(f => !families.has(f)));
check(same(C.tables.deck.map(d => d.rarity), Core.RARITIES), 'the Codex deck table lists every rarity in order');

// Target numbers and sure results are for the GM only (owner, 2026-12-26): they live in gm/docs/rules.md, as suggestions.
const told = G.rules.filter(s => ['checks', 'cards', 'death', 'exploration'].includes(s.id)).flatMap(s => s.entries.map(([k, v]) => [s.id + ' / ' + k, v]));
check(told.every(([, v]) => !/\b\d+\+(?!\d)|\babout \d|always (?:fails|succeeds)|Easy \d/i.test(v)), 'the guide text players read gives no target numbers', told.filter(([, v]) => /\b\d+\+(?!\d)|\babout \d|always (?:fails|succeeds)|Easy \d/i.test(v)).map(([k]) => k));
check(/## Suggested target numbers \(GM only\)\s+\*\*These are suggestions/.test(fs.readFileSync(path.join(root, 'gm/docs/rules.md'), 'utf8')), 'the GM\'s rules hold the suggested target numbers, marked as suggestions');

// One name for each stack (owner, 2026-12-30).
const oldStacks = [...entries.map(e => [e.name, e.usage + ' ' + e.desc]), ...NPCS.map(n => [n.name, JSON.stringify(n)]), ['guide', JSON.stringify(G)]].filter(([, t]) => /\b(?:fire|bleeding|blood) stack/i.test(t)).map(([w]) => w);
check(!oldStacks.length, 'flame stacks and bleed stacks go by one name everywhere', oldStacks);
check(NPCS.every(n => !n.wornArmor || (n.armor > 0 && n.humanoid && Number.isInteger(n.combatRules.weaponTier))), 'creatures that wear armor have an armor value and a gear tier');

// One name for flat damage bonuses, so it is always clear whether one is multiplied (owner, 2026-12-26).
const oldWords = [...entries.map(e => [e.where + ' / ' + e.name, e.usage]), ...P.traits.map(t => ['trait ' + t.name, t.effect]), ...NPCS.flatMap(n => (n.abilities || []).map(a => [n.name + ' / ' + a.name, a.text]))]
  .filter(([, t]) => /(?<!sneak )attack bonus|damage modifier|\+\d+ modifier|bonus damage|(?:other|after|knowledge) modifiers/i.test(t)).map(([w]) => w);
// A strike ability above Uncommon that keeps striking must say its multiplier is for the first phase.
const lasting = entries.filter(e => Core.RARITY_BONUS[e.rarity] > 1 && Core.usesBonus(e) && /\bfor \d+ phases\b[^.]*\b(?:strike|take)|phases continuously|\bcast every phase\b|\bstrike\b[^.]*\bevery phase\b/i.test(e.usage));
check(lasting.length >= 6 && lasting.every(Core.firstPhaseOnly), `${lasting.length} lasting abilities say their multiplier counts in the first phase only`, lasting.filter(e => !Core.firstPhaseOnly(e)).map(e => e.name));
check(!oldWords.length, 'flat bonuses are called a Damage bonus, or a temporary Damage bonus', oldWords);

/* ---------- creatures ---------- */
check(new Set(NPCS.map(n => n.name)).size === NPCS.length, `${NPCS.length} creatures, all names unique`);
const badNpc = NPCS.filter(n => !Core.ROLES.includes(n.role) || !Core.TACTICS.includes(n.tactics) || !Core.SIZES.includes(n.size) ||
  !same(Object.keys(n.stats), Core.STATS) || !(Number.isInteger(n.level) && n.level > 0) || !(Number.isInteger(n.partyLevel) && n.partyLevel > 0) || !Number.isFinite(n.armor) || !(Number.isFinite(n.hp) || (n.hp == null && n.specialHp)));
check(!badNpc.length, 'every creature has a valid role, tactics, size, level, armor, HP (or special HP), and six stats', badNpc.map(n => n.name));
const badAb = NPCS.flatMap(n => (n.abilities || []).filter(a => !Core.RARITIES.includes(a.rarity) || !a.text).map(a => n.name + ' / ' + a.name));
check(!badAb.length, 'every creature ability has a rarity and text', badAb);
const noMain = NPCS.filter(n => !n.humanoid && !n.abilities.some(a => !a.type || a.type === 'Standard')).map(n => n.name);
check(!noMain.length, 'every creature with abilities has one the tactics roll can pick', noMain);
check(NPCS.every(n => n.humanoid ? !!n.combatSkill && !(n.abilities || []).length : (n.abilities || []).length > 0),
  'humanoids have a combat skill and no abilities; everyone else has abilities', NPCS.filter(n => n.humanoid ? !n.combatSkill : !(n.abilities || []).length).map(n => n.name));
check(NPCS.every(n => (n.role === 'Boss') === (n.turnsPerPhase === 2)), 'Bosses, and only Bosses, take two turns per phase',
  NPCS.filter(n => (n.role === 'Boss') !== (n.turnsPerPhase === 2)).map(n => n.name));

console.log(fails ? `\n${fails} check(s) failed` : '\nAll checks passed');
process.exit(fails ? 1 : 0);
