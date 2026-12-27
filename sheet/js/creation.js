// Guided character creation, the rules: the draft being made, what it may still spend, builds suggested from the
// questionnaire, and turning a finished draft into a character. No screen code, so tools/test-creation.js checks it.
// The questions are in ../creation-data.js; the screens in creator.js. Load after character-rules.js, items.js, and guide-data.js.
(function (root) {
  "use strict";
  const D = root.PRIMORDIUM_DATA, G = root.PRIMORDIUM_GUIDE, Q = root.SHEET_CREATION, Items = root.PrimordiumItems;
  const { STATS, STAT_NAMES } = root.PrimordiumCore, { SK, traitGroup, traitSkills, skillPoints, TRAIT_MAX, locksAll } = root.PrimordiumCharacter;
  const TRAIT = Object.fromEntries(D.traits.map(t => [t.name, t]));
  const TRAIT_POINTS = 2;   // Game Guide, Character Creation
  const OWN_MAX = 1;        // of the player's own starting points in one skill: they go into different skills (owner, 2026-12-26)
  const isMagic = skill => SK[skill] && SK[skill].group === 'Mental';
  // The stat a skill's damage uses (null for skills that deal none).
  const damageStat = skill => ({ A: 'AGI', S: 'STR', K: 'KNO' })[(G.skillNotes[skill] || {}).stat] || null;
  const sum = list => list.reduce((a, b) => a + b, 0);

  /* ---------- the draft ---------- */
  // skills holds only the tiers bought with points; tiers a trait gives are added on top (freeSkills).
  // traitPick: { trait name: skill } for a trait that starts one of several skills. side: which half of the "kit" step is
  // open, 'skills' or 'traits' ('' until the player picks where to begin). magicPick: the magic a race's own point trains. wealth and gearRoll are the two D4 rolls.
  const blankDraft = () => ({
    v: 1, step: 'start', route: 'browse', q: 0, answers: {}, build: null, race: '', trin: { dmg: '', a: '', b: '' },
    side: '', traits: [], traitPick: {}, skills: {}, magicPick: '', wealth: 0, gearRoll: 0, gear: [], tier: 0, name: ''
  });
  // A saved draft, read back safely: anything this version does not know is dropped.
  function shaped(raw) {
    const d = blankDraft();
    if (!raw || typeof raw !== 'object' || raw.v !== 1) return null;
    const obj = v => (v && typeof v === 'object' ? v : {}), own = Object.hasOwn;
    if (['quiz', 'browse'].includes(raw.route)) d.route = raw.route;
    for (const q of Q.questions) { const a = obj(raw.answers)[q.id]; if (q.options.some(o => o.id === a)) d.answers[q.id] = a; }
    d.q = Math.max(0, Math.min(questions(d).length - 1, Math.floor(Number(raw.q)) || 0));
    if ([0, 1, 2].includes(raw.build)) d.build = raw.build;
    if (typeof raw.race === 'string' && own(D.races, raw.race)) d.race = raw.race;
    const t = obj(raw.trin);
    if (['STR', 'AGI', 'KNO'].includes(t.dmg)) d.trin.dmg = t.dmg;
    for (const k of ['a', 'b']) if (['SPD', 'PER', 'SPE', 'HP'].includes(t[k])) d.trin[k] = t[k];
    if (['skills', 'traits'].includes(raw.side)) d.side = raw.side;
    // One trait per group: takeTrait() keeps the last of any that clash.
    if (Array.isArray(raw.traits)) raw.traits.filter(x => typeof x === 'string' && own(TRAIT, x) && !d.traits.includes(x)).forEach(x => takeTrait(d, x));
    for (const x of d.traits) { const s = obj(raw.traitPick)[x]; if (traitSkills(TRAIT[x]).includes(s)) d.traitPick[x] = s; }
    for (const [k, v] of Object.entries(obj(raw.skills))) if (own(SK, k) && Number.isInteger(v) && v > 0) d.skills[k] = Math.min(OWN_MAX, v);
    if (typeof raw.magicPick === 'string' && own(SK, raw.magicPick) && isMagic(raw.magicPick)) d.magicPick = raw.magicPick;
    if ([1, 2, 3, 4].includes(raw.wealth)) d.wealth = raw.wealth;
    if ([1, 2, 3, 4].includes(raw.gearRoll)) d.gearRoll = raw.gearRoll;
    if (d.gearRoll && Array.isArray(raw.gear)) d.gear = [...new Set(raw.gear)].filter(x => typeof x === 'string' && own(Items.GEAR, x));
    d.tier = raw.tier === 1 && maxTier(d) >= 1 ? 1 : 0;
    d.name = typeof raw.name === 'string' ? raw.name.slice(0, 60) : '';
    const at = ['traits', 'skills'].includes(raw.step) ? 'kit' : raw.step;   // two steps in drafts saved before they were joined
    d.step = steps(d).includes(at) ? at : 'start';
    return d;
  }

  /* ---------- the steps ---------- */
  // kit: skills and background traits together, in either order.
  const MAIN = ['race', 'kit', 'wealth', 'gear', 'finish'];
  const steps = d => ['start', 'basics', ...(d.route === 'quiz' ? ['quiz', 'builds'] : []), ...MAIN];
  // The questions that apply, given the answers so far.
  const questions = d => Q.questions.filter(q => !q.when || Object.entries(q.when).every(([id, ok]) => ok.includes(d.answers[id])));
  // How many questions a player answers: the same on every route, so the count never grows while answering (tested).
  const QUESTION_COUNT = questions({ answers: { magic: 'all' } }).length;
  // What still has to be settled before leaving a step ('' when it is ready).
  function blocker(d, step = d.step) {
    if (step === 'race') {
      if (!d.race) return 'Choose a race first.';
      if (D.races[d.race].choice && !(d.trin.dmg && d.trin.a && d.trin.b)) return `Choose all three ${d.race} bonuses.`;
      if (D.races[d.race].choice && d.trin.a === d.trin.b && d.trin.a !== 'HP') return 'Choose two different stats.';
    }
    if (step === 'kit') {
      // Either side may be overspent while deciding; both must be back at 0 or more to go on.
      const over = [['Skills', budget(d).left], ['Background', traitsLeft(d)]].filter(([, left]) => left < 0);
      if (over.length) return over.map(([side, left]) => `${side}: ${-left} over.`).join(' ') + ' Bring it back to 0 to go on.';
      if (openPicks(d).length) return `Choose the skill ${openPicks(d)[0]} starts you with.`;
      if (hasRacePoint(d)) {
        if (!d.magicPick) return `Choose the magic your ${d.race} skill point trains.`;
        if (d.skills[d.magicPick]) return `Your ${d.race} point must go to a different magic from your own points. ${d.magicPick} has both.`;
      }
    }
    if (step === 'finish' && !d.name.trim()) return 'Give your character a name.';
    return '';
  }
  // The first step that is not ready, for a draft about to be finished ('' when all are).
  const unready = d => MAIN.find(s => blocker(d, s)) || '';

  /* ---------- traits and skill points ---------- */
  const traitsOf = d => d.traits.map(x => TRAIT[x]);
  const traitCost = d => sum(traitsOf(d).map(t => t.cost));
  const openPicks = d => d.traits.filter(x => traitSkills(TRAIT[x]).length > 1 && !d.traitPick[x]);
  const traitsLeft = d => TRAIT_POINTS - traitCost(d);   // below 0 when overspent
  const lockedBy = d => d.traits.find(x => locksAll(TRAIT[x])) || '';   // Normal: no other traits, and no skills
  // Take a trait, giving up any other from its group (one per stat, one age, one previous job, one gameplay changing).
  // Returns { old: the ones it replaced } or { no: why it can not be taken }.
  function takeTrait(d, name) {
    if (lockedBy(d)) return { no: `${lockedBy(d)} rules out every other choice. Remove it first.` };
    if (locksAll(TRAIT[name])) { const old = d.traits; d.traits = [name]; d.traitPick = {}; return { old }; }
    const g = traitGroup(TRAIT[name]), old = g === 'Other' ? [] : d.traits.filter(x => traitGroup(TRAIT[x]) === g);
    if (!old.length && d.traits.length >= TRAIT_MAX) return { no: `You can have ${TRAIT_MAX} traits at most. Remove one first.` };
    old.forEach(x => dropTrait(d, x));
    d.traits.push(name);
    return { old };
  }
  function dropTrait(d, name) { d.traits = d.traits.filter(x => x !== name); delete d.traitPick[name]; }
  // A race's own skill point (Avichai) trains one magic, and never one the player's own points went into (owner, 2026-12-26).
  // So a skill can start at Tier 2 at most: a point, or the race's, on top of a previous job.
  const hasRacePoint = d => !!(D.races[d.race] || {}).freeMagicPoint && !lockedBy(d);
  const raceSkill = d => hasRacePoint(d) ? d.magicPick : '';
  // Tiers the chosen traits and race give: { skill: tiers }.
  function freeSkills(d) {
    const out = {};
    for (const x of d.traits) {
      const list = traitSkills(TRAIT[x]), s = list.length > 1 ? d.traitPick[x] : list[0];
      if (s) out[s] = 1;
    }
    if (raceSkill(d)) out[raceSkill(d)] = (out[raceSkill(d)] || 0) + 1;
    return out;
  }
  const tierOf = (d, skill) => lockedBy(d) ? 0 : Math.min(4, (d.skills[skill] || 0) + (freeSkills(d)[skill] || 0));
  const trained = d => Object.keys(SK).filter(s => tierOf(d, s) > 0);
  // The player's own points (what a trait or race gives is not part of them).
  function budget(d) {
    const points = skillPoints({ level: 1, race: d.race, traits: traitsOf(d) }).start, used = lockedBy(d) ? 0 : sum(Object.values(d.skills));
    return { points, used, left: points - used };
  }
  // Points may be overspent while deciding (blocker() holds the player on the step until it is settled).
  const canRaise = (d, skill) => !lockedBy(d) && (d.skills[skill] || 0) < OWN_MAX && skill !== raceSkill(d);
  function step(d, skill, by) {
    if (by > 0 && !canRaise(d, skill)) return false;
    const v = (d.skills[skill] || 0) + by;
    if (v < 0) return false;
    if (v) d.skills[skill] = v; else delete d.skills[skill];
    return true;
  }
  // Things worth telling the player about the chosen skills.
  function skillNotes(d) {
    const out = [], list = trained(d);
    if (!list.length) return out;
    const gained = list.flatMap(s => { const t = tierOf(d, s); return [0, 1, 2, 3, 4].filter(i => i <= t).flatMap(i => SK[s].base[i] || []); });
    if (budget(d).left <= 0 && !gained.some(i => i.kind === 'ability' && /\bstrike|summon|reanimate/i.test(i.usage))) out.push('None of these skills has an attack yet. That can be fine beside companions who do.');
    if (d.traits.includes('Void') && list.some(isMagic)) out.push(`Your Void trait: ${TRAIT.Void.effect}`);
    return out;
  }

  /* ---------- starting wealth, and equipment (two separate rolls) ---------- */
  const wealthRow = d => G.wealth.find(w => w.roll === d.wealth) || null;
  const gearRow = d => G.equipment.find(w => w.roll === d.gearRoll) || null;
  const maxTier = d => (gearRow(d) || {}).maxTier || 0;
  const AMMO = { Bow: 'Arrows', Crossbow: 'Bolts' };
  // Gear that goes with the trained skills.
  const suggestedGear = d => [...new Set(trained(d).map(s => isMagic(s) ? 'Magic focus' : s).filter(s => Items.GEAR[s]).flatMap(s => AMMO[s] ? [s, AMMO[s]] : [s]))];
  // A piece of starting gear as a sheet item: a plain material of the tier (wood for bows), at the rolled Condition.
  function gearItem(d, base, uid) {
    const g = Items.GEAR[base], tier = Math.min(d.tier, maxTier(d)), mats = Items.materialsFor(base, tier);
    const mat = g.category === 'ammo' ? '' : ((base === 'Bow' && mats.find(m => m.kind === 'wood')) || mats.find(m => m.name === ['Iron', 'Steel'][tier]) || mats[0]).name;
    const it = Items.toSheetItem(Items.gear(base, tier, mat), uid), row = gearRow(d);
    if (it.cond !== '' && it.cond != null) {
      const full = it.cond;
      it.cond = Math.floor(full * (row ? row.condition : 1));
      it.desc = it.desc.replace(`Condition ${full}`, `Condition ${it.cond}${it.cond < full ? ` of ${full}` : ''}`);
    }
    if (it.kind) it.equipped = true;
    return it;
  }

  /* ---------- the finished character ---------- */
  // base: a new, empty character (blank() in store.js). The same function feeds the live totals while choosing.
  function build(d, base, uid) {
    const c = base, race = D.races[d.race];
    c.name = d.name.trim();
    if (race) {
      c.race = d.race; c.hpBase = race.hp;
      STATS.forEach((s, i) => c.stats[s] = race.stats[i]);
      if (race.choice) c.trin = { ...d.trin };
    }
    c.traits = traitsOf(d).map(t => d.traitPick[t.name] ? { ...t, skill: d.traitPick[t.name] } : { ...t });
    for (const s of trained(d)) c.skills[s] = { base: tierOf(d, s), path: '', ptier: 0 };
    const row = wealthRow(d);
    if (row) c.marks = row.marks;
    c.items = d.gear.map(x => gearItem(d, x, uid));
    c.hpCur = root.PrimordiumCharacter.core(c).maxhp;
    return c;
  }
  // Traits the sheet can not apply on its own, so the player and GM settle them.
  const settle = d => traitsOf(d).filter(t => traitGroup(t) === 'Gameplay changing' || /\bchosen\b|\bstat point\b/i.test(t.effect));

  /* ---------- suggestions from the questionnaire ---------- */
  function score(d) {
    const s = { skills: {}, stats: Object.fromEntries(STATS.map(k => [k, 0])), hp: 0, races: null };
    for (const q of questions(d)) {
      const o = q.options.find(x => x.id === d.answers[q.id]);
      if (!o) continue;
      for (const [k, v] of Object.entries(o.skills || {})) s.skills[k] = (s.skills[k] || 0) + v;
      for (const [k, v] of Object.entries(o.stats || {})) s.stats[k] += v;
      s.hp += o.hp || 0;
      if (o.races) s.races = o.races;
    }
    return s;
  }
  // Highest first; ties keep the data's order, so the same answers always give the same builds.
  const rank = (list, f) => list.map((x, i) => [x, f(x), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map(x => x[0]);
  const ATTRIBUTE = Object.fromEntries(D.skills.filter(s => s.group === 'Attribute').map(s => [s.name, root.PrimordiumCore.STAT_KEYS[s.name] || null]));

  // Trin's three bonuses for a build: its main stat, then the two things the answers lean toward most.
  function trinPicks(main, s) {
    const rest = rank(['SPD', 'PER', 'SPE', 'HP'], k => k === 'HP' ? s.hp : s.stats[k]);
    return { dmg: ['STR', 'AGI', 'KNO'].includes(main) ? main : 'AGI', a: rest[0], b: rest[1] };
  }
  const raceStat = (race, trin, stat) => D.races[race].stats[STATS.indexOf(stat)] + (D.races[race].choice && [trin.dmg, trin.a, trin.b].includes(stat) ? 1 : 0);

  function suggestTraits(style, main, primary, s) {
    const by = eff => D.traits.find(t => t.effect === eff);
    if (style === 'special') {
      const out = [];
      for (const x of Q.traitsFor[primary] || []) if (sum(out.map(y => TRAIT[y].cost)) + TRAIT[x].cost <= TRAIT_POINTS) out.push(x);
      return out;
    }
    if (!main || !['steady', 'flaw'].includes(style)) return [];
    if (style === 'steady') return [by(`+1 ${STAT_NAMES[main]}`).name];
    // A +2 trait, paid for with flaws in the stats this build cares about least.
    const big = by(`+2 ${STAT_NAMES[main]}`), out = [big.name];
    for (const k of rank(STATS.filter(x => x !== main), x => -s.stats[x])) {
      const flaw = by(`-1 ${STAT_NAMES[k]}`);
      if (sum(out.map(y => TRAIT[y].cost)) <= TRAIT_POINTS) break;
      if (flaw && flaw.cost < 0) out.push(flaw.name);
    }
    return out;
  }

  // Three builds for the answers, best first: { race, trin, traits, traitPick, skills, main, primary, secondary, why }.
  function suggest(d) {
    const s = score(d), a = d.answers, val = k => s.skills[k] || 0;
    const attackers = D.skills.map(x => x.name).filter(damageStat), weapons = attackers.filter(x => !isMagic(x)), magics = attackers.filter(isMagic);
    const pool = a.magic === 'all' ? magics : weapons;
    // A shield is not a weapon: someone who wants one gets it beside a one-handed weapon.
    const wantsShield = a.magic === 'none' && val('Shield') > Math.max(...weapons.map(val));
    const primaries = rank(pool.filter(x => !(wantsShield && Q.twoHanded.includes(x))), val).slice(0, 3);
    const used = new Set(), builds = [];
    for (const primary of primaries) {
      const main = damageStat(primary);
      // What else could go beside it, best first. The attribute that feeds the main skill wins ties.
      const fits = rank(D.skills.map(x => x.name).filter(x => x !== primary && !weapons.includes(x) && (a.magic === 'all' || !isMagic(x)) && !(x === 'Shield' && Q.twoHanded.includes(primary))),
        x => val(x) + (ATTRIBUTE[x] === main ? 1 : ATTRIBUTE[x] ? 0 : .5));
      const secondary = a.magic === 'some' ? rank(magics, val)[0] : wantsShield ? 'Shield' : fits[0];
      let skills = { [primary]: 1, [secondary]: 1 };
      const also = ATTRIBUTE[secondary] || damageStat(secondary) || null;
      const fit = r => {
        const trin = trinPicks(main, s), R = D.races[r];
        let v = 2 * raceStat(r, trin, main) + (also && also !== main ? raceStat(r, trin, also) : 0) + (R.hp - 35) * (.02 + .02 * s.hp) + (R.armor || 0) * .5;
        for (const k of STATS) v += .4 * s.stats[k] * raceStat(r, trin, k);
        for (const k of [primary, secondary]) v += ((Q.raceFit[r] || {})[k]) || 0;
        if (R.freeMagicPoint) v += isMagic(primary) || isMagic(secondary) ? 2.5 : a.magic === 'none' ? -3 : 0;
        return v - (used.has(r) ? 5 : 0);   // three different characters are more useful than one race three times
      };
      const race = rank(s.races || Object.keys(D.races), fit)[0], R = D.races[race];
      used.add(race);
      // The race's point covers the magic beside a weapon, freeing one of the player's own; otherwise it adds another magic.
      let magicPick = '';
      if (R.freeMagicPoint) {
        if (a.magic === 'some') { magicPick = secondary; skills = { [primary]: 1, [fits[0]]: 1 }; }
        else magicPick = rank(magics.filter(m => !skills[m]), val)[0];
      }
      const traits = suggestTraits(a.past, main, primary, s);
      const traitPick = Object.fromEntries(traits.filter(x => traitSkills(TRAIT[x]).length > 1).map(x => [x, primary]));
      builds.push({ race, trin: R.choice ? trinPicks(main, s) : { dmg: '', a: '', b: '' }, traits, traitPick, magicPick, skills, main, primary, secondary, why: why(d, race, main, primary, secondary) });
    }
    return builds;
  }
  // Why a build was suggested: the answers that led to its skills, and what its race brings.
  function why(d, race, main, primary, secondary) {
    const said = questions(d).map(q => q.options.find(o => o.id === d.answers[q.id])).filter(o => o && o.skills && (o.skills[primary] || o.skills[secondary]));
    const R = D.races[race], v = R.stats[STATS.indexOf(main)];
    const reason = R.choice ? `${race} choose their own bonuses, so one can go into ${STAT_NAMES[main]}`
      : v > 0 ? `${race} start with +${v} ${STAT_NAMES[main]}, the stat ${primary} uses` : `${race} start with ${R.hp} HP${R.armor ? ` and ${R.armor} natural armor` : ''}`;
    return { said: said.map(o => o.label), race: reason };
  }
  // Put a suggested build into the draft; every part can still be changed in the steps that follow.
  function applyBuild(d, i) {
    const b = suggest(d)[i];
    if (!b) return false;
    Object.assign(d, { build: i, race: b.race, trin: { ...b.trin }, traits: [...b.traits], traitPick: { ...b.traitPick }, magicPick: b.magicPick, skills: { ...b.skills } });
    return true;
  }

  root.PrimordiumCreation = {
    QUESTIONS: Q.questions, QUESTION_COUNT, TRAIT, TRAIT_POINTS, MAIN, blankDraft, shaped, steps, questions, blocker, unready, isMagic, damageStat,
    traitsOf, traitCost, traitsLeft, takeTrait, dropTrait, lockedBy, hasRacePoint, raceSkill, openPicks, freeSkills, tierOf, trained, budget, canRaise, step, skillNotes,
    wealthRow, gearRow, maxTier, suggestedGear, gearItem, build, settle, suggest, applyBuild
  };
})(typeof window !== 'undefined' ? window : globalThis);
