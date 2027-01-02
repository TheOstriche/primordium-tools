// Checks shared/character-rules.js: what a character's skills grant, and the stats, maximum HP, and armor that
// follow from a sheet. The sheet shows these and the GM tool imports with the same code, so both rely on them.
// Run: node tools/test-character.js   (or node tools/test.js for every test)
const fs = require('fs'), path = require('path');
global.window = globalThis;
for (const f of ['core.js', 'primordium-data.js', 'character-rules.js']) eval(fs.readFileSync(path.join(__dirname, '..', 'shared', f), 'utf8'));
const C = window.PrimordiumCharacter, D = window.PRIMORDIUM_DATA;
let fails = 0;
const check = (ok, msg) => { console.log((ok ? 'ok   ' : 'FAIL ') + msg); if (!ok) fails++; };
const sheet = extra => Object.assign({ level: 1, hpBase: 40, hpOther: 0, armorOther: 0, stats: { STR: 1, AGI: 0, KNO: 0, SPD: 0, PER: 0, SPE: 0 }, skills: {}, traits: [], items: [] }, extra);

// What skills grant: nothing untrained; Tier 0 arrives with Base Tier 1; a path needs its name and tier.
const sword = D.skills.find(s => s.name === 'Sword'), path0 = Object.keys(sword.paths)[0];
const count = (o, upTo) => Object.entries(o).filter(([t]) => +t <= upTo).reduce((a, [, l]) => a + l.length, 0);
check(C.granted(sheet()).length === 0 && C.granted(sheet({ skills: { Sword: { base: 0 } } })).length === 0, 'an untrained skill grants nothing');
check(C.granted(sheet({ skills: { Sword: { base: 2 } } })).length === count(sword.base, 2), 'Base Tier 2 grants Tier 0, 1, and 2');
check(C.granted(sheet({ skills: { Sword: { base: 4, path: path0, ptier: 2 } } })).length === count(sword.base, 4) + count(sword.paths[path0], 2), 'a path adds its tiers on top of the base');
check(C.granted(sheet({ skills: { 'No Such Skill': { base: 3 }, Sword: { base: 4, path: 'No Such Path', ptier: 3 } } })).length === count(sword.base, 4), 'a skill or path that no longer exists is ignored');

// Maximum HP: base + 25 at every 5th level + other + skills and traits.
check(C.core(sheet({ level: 4 })).maxhp === 40 && C.core(sheet({ level: 5 })).maxhp === 65 && C.core(sheet({ level: 12, hpOther: 3 })).maxhp === 93, 'max HP adds 25 at every 5th level');
check(C.core(sheet({ traits: [{ effect: '+5 HP' }, { effect: '+1 Strength' }, { effect: 'Something else' }] })).maxhp === 45, 'a "+5 HP" trait raises max HP');
check(C.core(sheet({ traits: [{ effect: '+1 Strength' }, { effect: '-1 Speed' }] })).st.STR === 2 && C.core(sheet({ traits: [{ effect: '-1 Speed' }] })).st.SPD === -1, 'stat traits change the stat');

// Trin: +1 to a chosen damage stat and two more choices (a stat or +5 HP).
const trin = C.core(sheet({ race: 'Trin', trin: { dmg: 'AGI', a: 'HP', b: 'PER' } }));
check(trin.st.AGI === 1 && trin.st.PER === 1 && trin.maxhp === 45, 'Trin choices: +1 Agility, +1 Perception, +5 HP');

// Armor: natural (race and skills) + worn armor (not shields, not unequipped items) + other.
const items = [{ kind: 'armor', slot: 'Chest', armor: 3, equipped: true }, { kind: 'armor', slot: 'Shield', armor: 9, equipped: true },
  { kind: 'armor', slot: 'Head / Neck', armor: 2, equipped: false }, { kind: 'weapon', armor: 5, equipped: true }];
const armored = C.core(sheet({ items, armorOther: 1 }));
check(armored.worn === 3 && armored.armor === armored.natural + 4, 'armor counts equipped armor, not shields, weapons, or the pack');
const natural = Object.entries(D.races).find(([, r]) => r.armor);
check(!natural || C.core(sheet({ race: natural[0] })).natural === natural[1].armor, `a race's natural armor counts${natural ? ' (' + natural[0] + ')' : ''}`);

// Every effect in the skill data is one core() applies, so a tier can never silently grant nothing.
const granted = C.granted(sheet({ skills: Object.fromEntries(D.skills.map(s => [s.name, { base: 4 }])) })), withFx = granted.filter(i => (i.effects || []).length);
check(withFx.length > 0 && withFx.every(i => i.effects.every(f => f.stat || f.maxhp || f.armor || f.maxhpPerStat)), `${withFx.length} base-tier perks with automatic effects are all understood`);

// Damage bonus: stat + equipped item tier + path tier + what always applies; then the ability's rarity and type.
const Core = window.PrimordiumCore, held = (wtype, tier, equipped = true) => ({ kind: 'weapon', wtype, tier, equipped });
const fighter = sheet({ stats: { STR: 1, AGI: 4, KNO: 5, SPD: 0, PER: 0, SPE: 0 }, items: [held('Sword', 2), held('Sword', 5, false), held('Magic focus', 3), { kind: 'armor', slot: 'Shield', tier: 1, equipped: true }],
  skills: { Sword: { base: 4, path: path0, ptier: 3 }, 'Fire Magic': { base: 1 }, Shield: { base: 1 } }, traits: [{ effect: '+1 Damage bonus with all physical weapons.' }, { effect: '+1 Damage bonus with fire spells.' }, { effect: '+1 temporary Damage bonus when fighting a single opponent.' }] });
check(C.damageBonus(fighter, 'Sword', 'AGI').total === 4 + 2 + 3 + 1, 'Damage bonus: stat, equipped tier, path tier, and traits that always apply');
check(C.damageBonus(fighter, 'Fire Magic', 'KNO').total === 5 + 3 + 1 && C.damageBonus(fighter, 'Frost Magic', 'KNO').total === 8, 'a magic focus counts for every magic, a trait only for its own');
check(C.damageBonus(fighter, 'Shield', null).total === 1, 'shield strikes use the shield\'s tier');
check(C.damageBonus(sheet({ traits: [{ effect: '+1 attack bonus with all physical weapons.' }], dmgOther: 2 }), 'Mace', 'STR').total === 1 + 1 + 2, 'older trait wording and the sheet\'s own field count');
const ab = (rarity, type) => Core.abilityBonus(7, { rarity, type });
check([ab('Basic'), ab('Uncommon'), ab('Rare'), ab('Epic'), ab('Legendary'), ab('Mythic')].join() === '7,7,10,14,21,28', 'rarity multiplies it: Rare x1.5 (rounded down), Epic x2, Legendary x3, Mythic x4');
check(ab('Common', 'Quick') === 3 && ab('Rare', 'Defensive') === 5 && Core.abilityBonus(7, { kind: 'perk' }) === 3 && Core.abilityBonus(-2, { rarity: 'Epic' }) === 0, 'Quick, Defensive, and perks get half, rounded down once; never below 0');

// Two weapons (owner, 2026-12-30): off-hand abilities use the off hand, abilities with both use the average, the rest the main hand.
const two = sheet({ items: [held('Dagger', 4), { ...held('Dagger', 1), hand: 'off' }] }), dag = hand => C.damageBonus(two, 'Dagger', 'AGI', hand).tier;
check([dag(), dag('off'), dag('both')].join() === '4,1,2', 'main hand, off hand, and the average of both, rounded down');
check(C.damageBonus(sheet({ items: [held('Dagger', 3)] }), 'Dagger', 'AGI', 'off').tier === 3, 'with no weapon marked off-hand, the one equipped counts');
const byHand = h => D.skills.flatMap(s => [s.base, ...Object.values(s.paths)].flatMap(t => Object.values(t).flat())).filter(i => Core.handOf(i) === h).map(i => i.name).sort().join();
check(byHand('off') === 'Dagger Off-Hand Attack,One Handed Axe Off-Hand Attack,Sword Off Hand Attack,Unexpected Blade' && byHand('both') === 'Lumberman’s Onslaught,Sprinting Strike', 'off-hand and two-weapon abilities are recognized');

// Without training (owner, 2026-12-30): an equipped weapon's Tier 0 basic attack, and an unarmed strike with Strength.
const names = c => C.untrained(c).map(i => i.name).join();
check(names(sheet()) === 'Unarmed Strike' && names(sheet({ items: [held('Sword', 1, false), held('Magic focus', 1)] })) === 'Unarmed Strike', 'with no weapon in hand: an unarmed strike');
check(names(sheet({ items: [held('Sword', 1)] })) === 'Basic Sword Attack,Unarmed Strike', 'an untrained weapon gives its basic attack, not its off-hand attack');
check(names(sheet({ items: [held('Sword', 1)], skills: { Sword: { base: 1 } } })) === 'Unarmed Strike', 'a trained weapon is not listed as untrained');
check(names(sheet({ items: [held('Crossbow', 0)] })) === 'Basic Crossbow Attack,Reload Crossbow,Base Crossbow Accuracy,Unarmed Strike', 'an untrained crossbow can be aimed and reloaded');
check(D.skills.filter(s => s.group === 'Physical' && s.name !== 'Shield').every(s => C.untrained(sheet({ items: [held(s.name, 0)] })).some(i => i.name === `Basic ${s.name} Attack`)), 'every weapon has a basic attack anyone can use');
check(C.damageBonus(sheet({ items: [held('Mace', 2)] }), 'Mace', 'STR').total === 3, 'an untrained weapon gets the normal Damage bonus');
check(C.damageBonus(sheet({ items: [held('Mace', 2)], traits: [{ effect: '+1 Damage bonus with all physical weapons.' }], dmgOther: 1 }), 'Unarmed', 'STR').total === 2 && Core.usesBonus(Core.UNARMED), 'an unarmed strike uses Strength, with no weapon tier or weapon trait');

// Traits work from their stored rules. A character's own copy may hold only an old text, or damaged rules.
const T = name => D.traits.find(t => t.name === name), gains = t => JSON.stringify(C.traitRules(t));
check(gains({ ...T('Nimble'), rules: undefined }) === gains(T('Nimble')) && C.traitFx(T('Nimble'))[0].stat === 'AGI', 'a saved copy without rules works like the trait it is a copy of');
check(C.traitFx({ name: 'Sonic', effect: '+3 Speed' })[0].add === 3, 'a trait that no longer exists still gives what it says');
check(C.traitFx({ name: 'Nimble', effect: 'Worded in another way', rules: T('Nimble').rules })[0].add === 1, 'a copy saved with rules does not depend on its wording');
check([5, 'x', [], { effects: 5, startSkills: 3, bonus: 'x' }, { effects: [null, { stat: 'XXX', add: 1 }], startSkills: [null, 'constructor'], bonus: { add: 'x', skills: 5 } }].every(rules => gains({ name: 'Odd', effect: '', rules }) === gains({ effect: '' })), 'damaged rules in a saved copy count for nothing');

// Path tiers above the character's level are pointed out, never removed.
const early = { Sword: { base: 4, path: path0, ptier: 2 } };
check(C.pathProblems(sheet({ level: 7, skills: early })).join() === `Sword: ${path0} Tier 2 needs level 8.` && !C.pathProblems(sheet({ level: 8, skills: early })).length, 'a path tier above the level is a problem until the level is reached');
check(C.granted(sheet({ level: 1, skills: early })).length === count(sword.base, 4) + count(sword.paths[path0], 2), 'a saved character keeps the tiers it has');

// A sheet saved by an old version, or a damaged one, still adds up.
check(Number.isFinite(C.core({}).maxhp) && C.core({ stats: null, items: null, traits: null }).armor === 0, 'an empty or damaged sheet does not break the totals');

console.log(fails ? `\n${fails} check(s) failed` : '\nAll checks passed');
process.exit(fails ? 1 : 0);
