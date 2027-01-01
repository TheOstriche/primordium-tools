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

  // A background trait's effect on stats or HP ("+1 Strength", "+5 HP").
  function traitFx(t) {
    const fx = []; const m = String(t.effect).match(/^([+-]\d+) (Strength|Agility|Knowledge|Speed|Perception|Speech)$/); if (m) fx.push({stat: STATK[m[2]], add: Number(m[1])});
    const h = String(t.effect).match(/^([+-]\d+) HP$/); if (h) fx.push({maxhp: Number(h[1])}); return fx;
  }

  // Trait limits: at most TRAIT_MAX in all, and one from each group (a stat, Age, Previous job, Gameplay changing) except
  // "Other". A trait that leaves no skill points (Normal) also rules out every other trait.
  // A character's own copy of a trait may be older than the groups, so the group is looked up by name.
  const TRAIT_MAX = 6;
  const locksAll = t => /\bno skill points\b/i.test(t.effect);
  const GROUP = Object.fromEntries(D.traits.map(t => [t.name, t.group]));
  const traitGroup = t => GROUP[t.name] || t.group || 'Other';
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

  // The skills a trait can start a character in at Base Tier 1 ("Start with Base Tier 1 in Fire, Frost, or Shock.").
  // More than one name means the player picks one. "One weapon skill" is any physical skill but Shield, which is not a weapon.
  const WEAPONS = D.skills.filter(s => s.group === 'Physical' && s.name !== 'Shield').map(s => s.name);
  function traitSkills(t) {
    const m = String(t.effect).match(/^Start with Base Tier 1 in (.+?)\.?$/);
    if (m && m[1] === 'one weapon skill') return [...WEAPONS];
    return m ? m[1].split(/,\s*(?:or\s+)?|\s+or\s+/).map(x => SK[x] ? x : x + ' Magic').filter(x => SK[x]) : [];
  }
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

  // The Damage bonus with a skill, by its parts: { stat, tier, path, always, total }. statKey: the skill's damage stat
  // (null for Shield). Counts equipped items, the traits and perks that always apply, and the sheet's own "other" field.
  // Bonuses with a condition are temporary (../shared/core.js), so they are left to the player.
  const ALWAYS = /^\+(\d+) (?:Damage|attack) bonus with (all physical weapons|fire spells|frost spells|shock spells)/i;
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
      const m = String(t.effect).match(ALWAYS); if (!m) continue;
      if (/physical/i.test(m[2]) ? !magic && skill !== 'Shield' : skill.toLowerCase().startsWith(m[2].split(' ')[0].toLowerCase())) always += Number(m[1]);
    }
    if (!magic && names.has('Chosen Weapon')) always += 1;
    if (skill === 'Crossbow' && names.has('Heavy Weapon Expert')) always += Math.floor(Math.max(0, st.STR) / 2);
    if (skill === 'Crossbow' && names.has('Armored Artillery')) always += Math.floor(best(worn.filter(i => i.kind === 'armor' && i.slot !== 'Shield')) / 2);
    const stat = statKey ? st[statKey] : 0, path = n(s.ptier);
    return { stat, tier, path, always, total: stat + tier + path + always, held: held.length > 0, offHand: off.length > 0 };
  }

  root.PrimordiumCharacter = { SK, STATS, granted, untrained, pathProblems, traitFx, traitGroup, traitConflicts, traitProblems, TRAIT_MAX, locksAll, traitSkills, skillPoints, core, forGM, scanText, readScan, damageBonus };
})(typeof window !== 'undefined' ? window : globalThis);
