// Checks the sheet's guided character creation (sheet/js/creation.js, sheet/creation-data.js): the questions name real
// skills, races, and traits; points and trait limits follow the guide; every combination of answers suggests playable
// builds; and a finished draft becomes a character whose totals add up.
// Run: node tools/test-creation.js   (or node tools/test.js for every test)
const fs = require('fs'), path = require('path');
global.window = globalThis;
for (const f of ['shared/core.js', 'shared/items-data.js', 'shared/items.js', 'shared/primordium-data.js', 'shared/character-rules.js', 'shared/guide-data.js', 'sheet/creation-data.js', 'sheet/js/creation.js']) {
  (0, eval)(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'));
}
const D = window.PRIMORDIUM_DATA, G = window.PRIMORDIUM_GUIDE, Q = window.SHEET_CREATION, C = window.PrimordiumCharacter, M = window.PrimordiumCreation, Items = window.PrimordiumItems;
const { STATS } = window.PrimordiumCore;
let fails = 0;
const check = (ok, msg, bad) => { console.log((ok ? 'ok   ' : 'FAIL ') + msg + (ok || !bad ? '' : ': ' + [].concat(bad).slice(0, 8).join('; '))); if (!ok) fails++; };
const draft = extra => Object.assign(M.blankDraft(), extra);
const blank = () => ({ id: 'x', name: '', race: '', level: 1, stats: Object.fromEntries(STATS.map(s => [s, 0])), hpBase: 40, hpOther: 0, hpCur: 40, armorOther: 0, trin: { dmg: '', a: '', b: '' }, items: [], traits: [], skills: {} });
let ids = 0; const uid = () => 'i' + ids++;

/* ---------- the data names things that exist ---------- */
const skills = new Set(D.skills.map(s => s.name)), traits = new Set(D.traits.map(t => t.name)), races = new Set(Object.keys(D.races));
const opts = Q.questions.flatMap(q => q.options);
const badSkills = [...opts.flatMap(o => Object.keys(o.skills || {})), ...Q.twoHanded, ...Object.keys(Q.traitsFor), ...Object.values(Q.raceFit).flatMap(Object.keys)].filter(x => !skills.has(x));
check(!badSkills.length, 'every skill the questions name exists', badSkills);
check(opts.every(o => (o.races || []).every(r => races.has(r)) && Object.keys(o.stats || {}).every(s => STATS.includes(s))) && Object.keys(Q.raceFit).every(r => races.has(r)), 'every race and stat they name exists');
check(Object.values(Q.traitsFor).flat().every(t => traits.has(t)), 'every suggested trait exists', Object.values(Q.traitsFor).flat().filter(t => !traits.has(t)));
check(D.skills.filter(s => M.damageStat(s.name)).every(s => Q.traitsFor[s.name]), 'every damage skill has traits to suggest', D.skills.filter(s => M.damageStat(s.name) && !Q.traitsFor[s.name]).map(s => s.name));
check(D.skills.filter(s => M.damageStat(s.name)).every(s => opts.some(o => (o.skills || {})[s.name] >= 5)), 'every weapon and magic school can be asked for directly');
const home = Q.questions.find(q => q.id === 'home').options.flatMap(o => o.races || []);
check(home.length === races.size && home.every(r => races.has(r)), 'every race can be reached from the home question, once');
check(new Set(Q.questions.map(q => q.id)).size === Q.questions.length && Q.questions.every(q => new Set(q.options.map(o => o.id)).size === q.options.length), 'question and option ids are unique');

check(Q.questions.find(q => q.id === 'magic').options.every(o => M.questions(draft({ answers: { magic: o.id } })).length === M.QUESTION_COUNT), `every route asks ${M.QUESTION_COUNT} questions`);

/* ---------- traits and points (Game Guide, Character Creation) ---------- */
const start = t => C.traitSkills(D.traits.find(x => x.name === t)).join();
check(start('Healer') === 'Restoration Magic' && start('Conjurer') === 'Soul Rifting Magic' && start('Mage of Destruction') === 'Fire Magic,Frost Magic,Shock Magic' && start('Strong') === '', 'traits that start a skill are understood');
check(D.traits.filter(t => /Start with Base Tier/i.test(t.effect)).every(t => C.traitSkills(t).length), 'no "Start with Base Tier" trait is missed');
const pts = x => C.skillPoints({ level: 1, ...x }).earned, T = n => D.traits.find(t => t.name === n);
check(pts({}) === 2 && pts({ level: 5 }) === 7 && pts({ race: 'Avichai' }) === 3 && pts({ traits: [T('Healer')] }) === 3 && pts({ traits: [T('Normal')] }) === 0 && pts({ race: 'Avichai', traits: [T('Normal')] }) === 0 && pts({ level: 3, traits: [T('Normal')] }) === 2, 'skill points: 2 at the start, +1 a level, +1 at 5th, a magic race, a skill trait, and none for Normal');
let d = draft({ race: 'Avichai' });
M.step(d, 'Fire Magic', 1);
check(!M.step(d, 'Fire Magic', 1) && M.step(d, 'Sword', 1) && M.budget(d).left === 0, 'the 2 starting points go into different skills');
check( /Choose the magic/.test(M.blocker(d, 'kit')), 'a race\'s own point asks which magic it trains');
d.magicPick = 'Fire Magic';
check(/different magic/.test(M.blocker(d, 'kit')) && !M.canRaise(d, 'Fire Magic'), 'and can not stack on the player\'s own points');
d.magicPick = 'Frost Magic';
check(!M.blocker(d, 'kit') && M.tierOf(d, 'Fire Magic') === 1 && M.tierOf(d, 'Frost Magic') === 1 && !M.step(d, 'Frost Magic', 1), 'an Avichai starts with two skills of their own and another magic');
check(M.step(d, 'Tactics', 1) && M.budget(d).left === -1 && /Skills: 1 over/.test(M.blocker(d, 'kit')), 'skills can be overspent while deciding, but not left that way');
d = draft({ race: 'Trin', traits: ['Healer'], skills: { 'Restoration Magic': 1, Shield: 1 } });
check(M.tierOf(d, 'Restoration Magic') === 2 && M.budget(d).left === 0, 'a tier from a previous job is added to the one bought: Tier 2, the highest start');
d.traits = [];
check(M.tierOf(d, 'Restoration Magic') === 1 && M.budget(d).left === 0, 'and goes with the trait, without costing a point');
check(/Background: 2 over/.test(M.blocker(draft({ traits: ['Herculean'] }), 'kit')) && !M.blocker(draft({ traits: ['Herculean', 'Ignorant', 'Slow'] }), 'kit'), 'traits can be overspent while deciding; flaws give points back');
d = draft();
check(!M.takeTrait(d, 'Quick').old.length && M.takeTrait(d, 'Fast').old[0] === 'Quick' && M.takeTrait(d, 'Slow').old[0] === 'Fast' && d.traits.join() === 'Slow', 'one trait per stat: another swaps it, boost or flaw');
d = draft(); ['Young', 'Ancient', 'Soldier', 'Healer', 'Void', 'Lycan', 'Liar', 'Faithful'].forEach(x => M.takeTrait(d, x));
check(d.traits.join() === 'Ancient,Healer,Lycan,Liar,Faithful', 'one age, one previous job, one gameplay changing trait; others have no limit');
d = draft(); ['Quick', 'Keen', 'Liar', 'Faithful', 'Attractive', 'Tactician'].forEach(x => M.takeTrait(d, x));
check(d.traits.length === 6 && M.takeTrait(d, 'Dark Magic').no && M.takeTrait(d, 'Fast').old[0] === 'Quick' && d.traits.length === 6, 'six traits at most, though one can still be swapped within its group');
d = draft({ race: 'Avichai', traits: ['Soldier', 'Quick'], traitPick: { Soldier: 'Sword' }, skills: { Sword: 1 }, magicPick: 'Fire Magic' }); M.takeTrait(d, 'Normal');
check(d.traits.join() === 'Normal' && !M.trained(d).length && !M.blocker(d, 'kit') && M.takeTrait(d, 'Quick').no && !M.canRaise(d, 'Sword'), 'Normal rules out every other trait and all starting skills');
check(C.traitProblems(['Normal', 'Quick', 'Fast', 'Keen', 'Liar', 'Faithful', 'Attractive'].map(T)).length === 3 && !C.traitProblems([T('Quick'), T('Liar')]).length, 'a sheet that breaks a trait limit says so');
check(JSON.stringify(C.traitConflicts([{ name: 'Quick' }, { name: 'Sonic', effect: '+3 Speed' }, { name: 'Fast' }, { name: 'Liar' }, { name: 'Faithful' }])) === '{"Speed":["Quick","Fast"]}', 'clashing traits on an older sheet are pointed out');
check(C.traitSkills(T('Soldier')).length === 10 && !C.traitSkills(T('Soldier')).includes('Shield') && pts({ traits: [T('Soldier')] }) === 3, 'Soldier starts any one weapon skill, and a shield is not a weapon');
check(M.blocker(draft({ race: 'Trin' }), 'race') && M.blocker(draft({ race: 'Trin', trin: { dmg: 'STR', a: 'SPD', b: 'SPD' } }), 'race') && !M.blocker(draft({ race: 'Trin', trin: { dmg: 'STR', a: 'HP', b: 'SPD' } }), 'race'), 'Trin needs three choices, and two different stats');
check(M.blocker(draft({ traits: ['Mage of Destruction'] }), 'kit') && !M.blocker(draft({ traits: ['Mage of Destruction'], traitPick: { 'Mage of Destruction': 'Shock Magic' } }), 'kit'), 'a trait with a choice of skills needs the choice');

/* ---------- every combination of answers ---------- */
// Walks the questions as a player would (later ones depend on earlier answers), checking each finished set.
let runs = 0; const bad = new Set(), seen = { race: new Set(), skill: new Set() };
function verify(x) {
  runs++;
  const say = m => bad.add(m + ' ' + JSON.stringify(x.answers)), builds = M.suggest(x);
  if (builds.length !== 3) return say('not 3 builds');
  if (new Set(builds.map(b => b.primary)).size !== 3) say('repeated main skill');
  builds.forEach((b, i) => {
    const y = draft({ route: 'quiz', answers: x.answers });
    M.applyBuild(y, i);
    y.name = 'A';
    for (const s of M.MAIN) if (M.blocker(y, s)) say(`${s}: ${M.blocker(y, s)}`);
    const g = M.budget(y);
    if (g.left !== 0) say('points left over');
    if (Object.values(y.skills).join() !== '1,1') say('not two different skills');
    if (M.trained(y).some(s => M.tierOf(y, s) > 2)) say('a skill suggested at Tier 3');
    if (!!b.magicPick !== !!D.races[b.race].freeMagicPoint) say('a race point without a magic, or the other way round');
    if (x.answers.magic === 'none' && b.race !== 'Avichai' && M.trained(y).some(M.isMagic)) say('magic for someone who wants none');
    if (x.answers.magic === 'all' && !M.isMagic(b.primary)) say('no magic for a mage');
    if (x.answers.magic === 'some' && !(M.trained(y).some(M.isMagic) && !M.isMagic(b.primary))) say('not a weapon and magic');
    if (M.tierOf(y, 'Shield') && Q.twoHanded.includes(b.primary)) say('a shield with a two-handed weapon');
    if (Object.keys(C.traitConflicts(M.traitsOf(y))).length) say('two traits from one group');
    if (!b.why.race || /undefined|NaN/.test(JSON.stringify(b))) say('broken reason');
    seen.race.add(b.race); M.trained(y).forEach(s => seen.skill.add(s));
  });
}
// Every path through the skill questions, with three that act on their own (worry, background, home) varied along the way
// (by a fixed pseudo-random sequence, so every run checks the same sets).
const last = ['worry', 'past', 'home'];
let seed = 7; const pick = k => { seed = (seed * 48271) % 2147483647; return seed % k; };
(function walk(x, i) {
  const list = M.questions(x), q = list[i];
  if (!q) return verify(x);
  const some = last.includes(q.id) ? [q.options[pick(q.options.length)]] : q.options;
  for (const o of some) walk({ ...x, answers: { ...x.answers, [q.id]: o.id } }, i + 1);
})(draft({ route: 'quiz' }), 0);
for (const past of Q.questions.find(q => q.id === 'past').options) for (const h of Q.questions.find(q => q.id === 'home').options)
  for (const magic of ['all', 'some', 'none']) verify(draft({ route: 'quiz', answers: { role: 'front', win: 'heavy', magic, school: 'soul', weapon: 'shield', door: 'talk', worry: 'fall', camp: 'read', past: past.id, home: h.id } }));
check(!bad.size, `${runs.toLocaleString('en-US')} sets of answers each give three complete, legal builds`, [...bad]);
check(seen.race.size === races.size, `every race is suggested to someone (${seen.race.size})`, [...races].filter(r => !seen.race.has(r)));
check(D.skills.every(s => seen.skill.has(s.name)), `every skill is suggested to someone (${seen.skill.size})`, D.skills.map(s => s.name).filter(s => !seen.skill.has(s)));
check(M.suggest(draft()).length === 3, 'no answers at all still suggests builds');

/* ---------- the finished character ---------- */
d = draft({ name: ' Kaela ', race: 'Etherios', traits: ['Assassin'], skills: { Dagger: 1, Endurance: 1 }, wealth: 3, gearRoll: 1, gear: ['Dagger', 'Light armor', 'Arrows'] });
let c = M.build(d, blank(), uid), core = C.core(c);
check(c.name === 'Kaela' && c.hpBase === 25 && core.maxhp === 35 && c.hpCur === 35 && core.st.AGI === 2, 'race, traits, and skills add up on the finished sheet');
const dag = c.items.find(i => i.wtype === 'Dagger'), full = Items.condition('Dagger', 0, 'Iron');
check(dag.equipped && dag.cond === Math.floor(full / 2) && dag.material === 'Iron' && c.items.find(i => i.slot === 'Chest').armor === 1 && !c.items.find(i => i.name.startsWith('Arrows')).equipped, 'gear starts equipped at the rolled Condition; ammunition goes in the pack');
check(c.marks === G.wealth[2].marks && M.build(draft({ wealth: 4 }), blank(), uid).marks === 100, 'wealth and equipment are separate rolls');
check(M.gearItem(draft({ gearRoll: 4, tier: 1 }), 'Sword', uid).material === 'Steel' && M.gearItem(draft({ wealth: 4, gearRoll: 2, tier: 1 }), 'Sword', uid).tier === 0 && M.gearItem(draft({ gearRoll: 3 }), 'Bow', uid).material === 'Oak', 'only a 4 allows Tier 1 gear; bows are wood');
check(C.core(M.build(draft({ race: 'Trin', trin: { dmg: 'STR', a: 'HP', b: 'PER' } }), blank(), uid)).maxhp === 45, 'Trin bonuses carry over');
const over = D.skills.filter(s => { const x = draft({ race: 'Trin', traits: [], skills: { [s.name]: 1 } }), k = M.build(x, blank(), uid); return Object.values(k.skills).reduce((a, v) => a + v.base, 0) > C.skillPoints(k).earned; });
check(!over.length, 'a finished character is never over budget on the Skills tab');

/* ---------- saved drafts ---------- */
const round = M.shaped(JSON.parse(JSON.stringify(d)));
check(JSON.stringify(round) === JSON.stringify({ ...d, step: 'start' }) || JSON.stringify(round) === JSON.stringify(d), 'a draft reads back as it was saved');
check([null, 1, 'x', [], {}, { v: 9 }].every(x => M.shaped(x) === null), 'something that is not a draft is refused');
const odd = M.shaped({ v: 1, step: 'nope', race: '__proto__', traits: ['x', 'Strong', 'Strong', 7], skills: { constructor: 3, Sword: 99, Dagger: -1, Bow: 1.5 }, gear: ['x', 'Sword'], wealth: 9, gearRoll: 2, side: 'x', answers: { role: '<b>' }, trin: null, tier: 1, name: 5 });
check(odd.step === 'start' && odd.race === '' && odd.traits.join() === 'Strong' && JSON.stringify(odd.skills) === '{"Sword":1}' && odd.gear.join() === 'Sword' && !odd.wealth && !Object.keys(odd.answers).length && odd.tier === 0 && odd.name === '' && odd.side === 'skills', 'unknown values in a damaged draft are dropped');

check(M.shaped({ v: 1, step: 'traits', race: 'Trin' }).step === 'kit' && M.shaped({ v: 1, traits: ['Quick', 'Fast', 'Sonic'] }).traits.join() === 'Fast', 'a draft saved before this change opens on the joined step, within the trait limits');

/* ---------- what players are told ---------- */
const told = Q.basics.flatMap(b => b.entries.map(e => e.rule ? (G.rules.find(s => s.id === e.rule[0]) || { entries: [] }).entries.find(x => x[0] === e.rule[1]) : e));
check(told.every(e => e && e[0] && e[1]), 'every introduction entry exists in the guide');
const action = Q.basics.find(b => b.title === 'Attempting an Action').entries.map(e => e.rule ? told.find(x => x && x[0] === e.rule[1])[1] : e[1]).join(' ');
check(!/natural|always|\b(?:4|6|8|10|12)\+?\b/i.test(action.replace(/D10/g, '')), 'attempting an action gives no target numbers and no sure passes or failures');

console.log(fails ? `\n${fails} check(s) failed` : '\nAll checks passed');
process.exit(fails ? 1 : 0);
