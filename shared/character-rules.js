// Character rules shared by the player sheet and the GM tool: what a character's skills grant,
// the totals that follow from a sheet (stats, maximum HP, armor), and handing a character to the GM tool.
// Needs core.js and primordium-data.js loaded first.
(function (root) {
  const D = root.PRIMORDIUM_DATA;
  const SK = Object.fromEntries(D.skills.map(s => [s.name, s]));
  const { STATS, STAT_KEYS: STATK, UNARMED, PATH_TIER_LEVELS, maxPathTier } = root.PrimordiumCore;
  const n = v => Number(v) || 0;

  // Every ability and perk a character's skill tiers grant.
  function granted(c) {
    const out = [];
    for (const [k, s] of Object.entries(c.skills || {})) {
      const d = SK[k]; if (!d) continue;
      for (let t = 0; t <= n(s.base); t++) { if (t === 0 && n(s.base) === 0) continue; (d.base[t] || []).forEach(i => out.push({...i, skill: k, tierLabel: t === 0 ? 'Tier 0' : `Base Tier ${t}`})); }
      if (s.path && d.paths[s.path]) for (let t = 1; t <= n(s.ptier); t++) (d.paths[s.path][t] || []).forEach(i => out.push({...i, skill: k, tierLabel: `${s.path} Tier ${t}`}));
    }
    return out;
  }

  // What a character can do without training (owner, 2026-12-30): the Tier 0 basic attack of each equipped weapon whose skill
  // they never trained, and an unarmed strike. A bow or crossbow brings what its attack needs (its Tier 0 accuracy, and
  // reloading). Off-hand attacks and everything above Tier 0 still take training.
  function untrained(c) {
    const held = (c.items || []).filter(i => i.equipped && i.kind === 'weapon').map(i => i.wtype);
    const skills = D.skills.filter(s => s.group === 'Physical' && held.includes(s.name) && !(n(((c.skills || {})[s.name] || {}).base) > 0));
    return [...skills.flatMap(s => (s.base[0] || []).filter(i => i.kind === 'perk' || (i.type === 'Standard' && i.rarity === 'Basic')).map(i => ({ ...i, skill: s.name, tierLabel: 'Untrained' }))),
      { ...UNARMED, tierLabel: 'Untrained' }];
  }

  // Skills with a higher path tier than the character's level allows, as sentences.
  const pathProblems = c => Object.entries(c.skills || {}).filter(([k, s]) => SK[k] && s.path && n(s.ptier) > maxPathTier(c.level))
    .map(([k, s]) => `${k}: ${s.path} Tier ${n(s.ptier)} needs level ${PATH_TIER_LEVELS[Math.min(4, n(s.ptier))]}.`);

  /* ---------- background traits ---------- */
  // What a trait does is stored as its `rules` (docs/data-formats.md): { effects, noSkillPoints, startSkills, bonus }.
  // 'weapons' stands for every physical skill but Shield, which is not a weapon.
  const WEAPONS = D.skills.filter(s => s.group === 'Physical' && s.name !== 'Shield').map(s => s.name);
  const TRAIT = Object.fromEntries(D.traits.map(t => [t.name, t]));
  // A character keeps its own copy of each trait. Copies saved before 2027-01 hold only the text, sometimes in an older
  // wording or of a trait that is gone, so those few wordings are still read here. Nothing else reads a trait's text.
  function readTrait(text) {
    const t = String(text), rules = {};
    let m = t.match(/^([+-]\d+) (Strength|Agility|Knowledge|Speed|Perception|Speech|HP)$/);
    if (m) rules.effects = [m[2] === 'HP' ? { maxhp: Number(m[1]) } : { stat: STATK[m[2]], add: Number(m[1]) }];
    if (/\bno skill points\b/i.test(t)) rules.noSkillPoints = true;
    if ((m = t.match(/^Start with Base Tier 1 in (.+?)\.?$/))) rules.startSkills = m[1] === 'one weapon skill' ? 'weapons'
      : m[1].split(/,\s*(?:or\s+)?|\s+or\s+/).map(x => SK[x] ? x : x + ' Magic').filter(x => SK[x]);
    if ((m = t.match(/^\+(\d+) (?:Damage|attack) bonus with (?:all physical (weapons)|(fire|frost|shock) spells)/i)))
      rules.bonus = { add: Number(m[1]), skills: m[2] ? 'weapons' : [m[3][0].toUpperCase() + m[3].slice(1).toLowerCase() + ' Magic'] };
    return Object.keys(rules).length ? rules : undefined;
  }
  // A trait's rules, complete and safe to use: a copy can come from a damaged backup.
  function traitRules(t) {
    const known = Object.hasOwn(TRAIT, t.name) && TRAIT[t.name].effect === t.effect;
    const r = (known ? TRAIT[t.name].rules : t.rules && typeof t.rules === 'object' ? t.rules : readTrait(t.effect)) || {};
    const skills = v => v === 'weapons' ? [...WEAPONS] : Array.isArray(v) ? v.filter(x => typeof x === 'string' && Object.hasOwn(SK, x)) : [];
    const b = r.bonus && typeof r.bonus === 'object' ? r.bonus : {};
    return {
      effects: (Array.isArray(r.effects) ? r.effects : []).filter(f => f && ((STATS.includes(f.stat) && Number.isFinite(f.add)) || Number.isFinite(f.maxhp))),
      noSkillPoints: r.noSkillPoints === true, startSkills: skills(r.startSkills), bonus: { add: n(b.add), skills: skills(b.skills) }
    };
  }
  const traitFx = t => traitRules(t).effects;   // on stats or HP

  // Trait limits: at most TRAIT_MAX in all, and one from each group (a stat, Age, Previous job, Gameplay changing) except
  // "Other". A trait that leaves no skill points (Normal) also rules out every other trait.
  // A character's own copy of a trait may be older than the groups, so the group is looked up by name.
  const TRAIT_MAX = 6;
  const locksAll = t => traitRules(t).noSkillPoints;
  const traitGroup = t => (Object.hasOwn(TRAIT, t.name) && TRAIT[t.name].group) || t.group || 'Other';
  // Groups with more than one trait taken: { group: [names] }.
  function traitConflicts(traits) {
    const by = {};
    for (const t of traits || []) { const g = traitGroup(t); if (g !== 'Other') (by[g] ??= []).push(t.name); }
    return Object.fromEntries(Object.entries(by).filter(([, names]) => names.length > 1));
  }
  // Every trait limit a sheet breaks, as sentences.
  function traitProblems(traits) {
    const list = traits || [], lock = list.find(locksAll);
    return [...Object.entries(traitConflicts(list)).map(([g, names]) => `Only one ${g} trait is allowed: ${names.join(', ')}.`),
      ...(list.length > TRAIT_MAX ? [`At most ${TRAIT_MAX} traits are allowed, and this character has ${list.length}.`] : []),
      ...(lock && list.length > 1 ? [`${lock.name} rules out every other trait.`] : [])];
  }

  // The skills a trait can start a character in at Base Tier 1. More than one name means the player picks one.
  const traitSkills = t => traitRules(t).startSkills;
  // Skill points earned so far: 2 at level 1, 1 each level, 1 more at every 5th level, the race's magic point, and one
  // for each skill tier a trait starts the character with. Normal starts with none at all, not even the race's.
  function skillPoints(c) {
    const traits = c.traits || [], level = n(c.level), race = D.races[c.race] || {}, none = traits.some(locksAll);
    const start = none ? 0 : 2, magic = !none && race.freeMagicPoint ? 1 : 0, fromTraits = none ? 0 : traits.filter(t => traitSkills(t).length).length;
    return { start, magic, fromTraits, earned: start + level - 1 + Math.floor(level / 5) + magic + fromTraits };
  }

  // Stats, maximum HP, and armor outside combat. Tolerates sheets saved by older versions.
  function core(c) {
    const st = {}; STATS.forEach(s => st[s] = n((c.stats || {})[s]));
    let hpSkill = 0, armSkill = 0; const hpPer = [];
    const trin = c.trin || {};
    if (c.race === 'Trin') { if (trin.dmg) st[trin.dmg] += 1; for (const x of [trin.a, trin.b]) if (x === 'HP') hpSkill += 5; else if (x) st[x] += 1; }
    for (const t of c.traits || []) for (const f of traitFx(t)) { if (f.stat) st[f.stat] += f.add; if (f.maxhp) hpSkill += f.maxhp; }
    for (const i of granted(c)) for (const f of (i.effects || [])) { if (f.stat) st[f.stat] += f.add; if (f.maxhp) hpSkill += f.maxhp; if (f.armor) armSkill += f.armor; if (f.maxhpPerStat) hpPer.push(f); }
    for (const f of hpPer) hpSkill += f.per * Math.max(0, st[f.maxhpPerStat]);
    const race = D.races[c.race] || {};
    const natural = n(race.armor) + armSkill;
    const worn = (c.items || []).filter(i => i.equipped && i.kind === 'armor' && i.slot !== 'Shield').reduce((a, i) => a + n(i.armor), 0);
    const maxhp = n(c.hpBase) + 25 * Math.floor(n(c.level) / 5) + n(c.hpOther) + hpSkill;
    return { st, hpSkill, natural, worn, armor: natural + worn + n(c.armorOther), maxhp, race };
  }

  /* ---------- from the sheet to the GM tool ---------- */
  // What the GM tool keeps of a character. A backup file and a scanned code both go through this, so their numbers agree.
  // HP is the maximum, armor the total.
  function forGM(c) {
    const t = core(c);
    return { id: c.id || null, name: String(c.name || '').trim() || 'Unnamed', race: c.race || '', level: Math.max(1, n(c.level) || 1), hp: t.maxhp, armor: t.armor, stats: t.st };
  }
  // The same as the text of a QR code: the sheet shows it, the GM tool's camera reads it. Short, so the code stays coarse
  // and easy to read: PRMCHAR1[id, name, race, level, HP, armor, then the stats in STATS order].
  const SCAN = 'PRMCHAR1', NAME_MAX = 60;
  function scanText(c) {
    const g = forGM(c);
    return SCAN + JSON.stringify([g.id, [...g.name].slice(0, NAME_MAX).join(''), g.race, g.level, g.hp, g.armor, ...STATS.map(s => g.stats[s])]);
  }
  // A scanned code is outside input: anything that is not exactly a character gives null.
  function readScan(text) {
    if (typeof text !== 'string' || !text.startsWith(SCAN) || text.length > 1000) return null;
    let a;
    try { a = JSON.parse(text.slice(SCAN.length)); } catch (e) { return null; }
    if (!Array.isArray(a) || a.length !== 6 + STATS.length) return null;
    const [id, name, race, level, hp, armor, ...stats] = a;
    if (typeof id !== 'string' || !/^[\w-]{1,40}$/.test(id) || typeof name !== 'string' || !name.trim() || [...name].length > NAME_MAX) return null;
    if (![level, hp, armor, ...stats].every(v => Number.isFinite(v) && Math.abs(v) <= 99999) || level < 1) return null;
    return { id, name: name.trim(), race: typeof race === 'string' && Object.hasOwn(D.races, race) ? race : '', level, hp, armor, stats: Object.fromEntries(STATS.map((s, i) => [s, stats[i]])) };
  }

  // The stat a skill's damage uses, from the guide text (guide-data.js, which the page has to load); null when it deals none.
  const DAMAGE_STAT = { A: 'AGI', S: 'STR', K: 'KNO' };
  const damageStat = skill => skill === UNARMED.skill ? UNARMED.stat : DAMAGE_STAT[(root.PRIMORDIUM_GUIDE.skillNotes[skill] || {}).stat] || null;

  // The Damage bonus with a skill, by its parts: { stat, tier, path, always, total }. statKey: the skill's damage stat
  // (null for Shield). Counts equipped items, the traits and perks that always apply, and the sheet's own "other" field.
  // Bonuses with a condition are temporary (../shared/core.js), so they are left to the player.
  // hand: 'main', 'off', or 'both' (Core.handOf); a weapon marked hand: 'off' on the sheet is in the off hand. With only
  // one of the two hands filled, that weapon counts.
  function damageBonus(c, skill, statKey, hand = 'main') {
    if (skill === UNARMED.skill) {   // no weapon, so no tier, path, or weapon trait: Strength and the sheet's own field
      const stat = core(c).st[UNARMED.stat], always = n(c.dmgOther);
      return { stat, tier: 0, path: 0, always, total: stat + always, held: false };
    }
    const d = SK[skill], s = (c.skills || {})[skill] || {}, st = core(c).st, magic = d.group === 'Mental';
    const worn = (c.items || []).filter(i => i.equipped), names = new Set(granted(c).filter(i => i.kind === 'perk').map(i => i.name));
    const best = list => list.reduce((a, i) => Math.max(a, n(i.tier)), 0);
    const held = worn.filter(i => skill === 'Shield' ? i.slot === 'Shield' : i.kind === 'weapon' && i.wtype === (magic ? 'Magic focus' : skill));
    const off = held.filter(i => i.kind === 'weapon' && i.hand === 'off'), main = held.filter(i => !off.includes(i));
    const mainTier = best(main.length ? main : off), offTier = best(off.length ? off : main);
    const handTier = hand === 'off' ? offTier : hand === 'both' ? Math.floor((mainTier + offTier) / 2) : mainTier;
    const tier = handTier + (skill === 'Crossbow' && held.length && names.has('Augmented Crossbow') ? 2 : 0);
    let always = n(c.dmgOther);
    for (const t of c.traits || []) {
      const b = traitRules(t).bonus;
      if (b.skills.includes(skill)) always += b.add;
    }
    if (!magic && names.has('Chosen Weapon')) always += 1;
    if (skill === 'Crossbow' && names.has('Heavy Weapon Expert')) always += Math.floor(Math.max(0, st.STR) / 2);
    if (skill === 'Crossbow' && names.has('Armored Artillery')) always += Math.floor(best(worn.filter(i => i.kind === 'armor' && i.slot !== 'Shield')) / 2);
    const stat = statKey ? st[statKey] : 0, path = n(s.ptier);
    return { stat, tier, path, always, total: stat + tier + path + always, held: held.length > 0, offHand: off.length > 0 };
  }

  root.PrimordiumCharacter = { SK, STATS, WEAPONS, damageStat, granted, untrained, pathProblems, readTrait, traitRules, traitFx, traitGroup, traitConflicts, traitProblems, TRAIT_MAX, locksAll, traitSkills, skillPoints, core, forGM, scanText, readScan, damageBonus };
})(typeof window !== 'undefined' ? window : globalThis);
