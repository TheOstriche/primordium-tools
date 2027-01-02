// Skill abilities for humanoid NPCs. A humanoid's stat block names a combat skill, skill tier,
// damage stat, and weapon tier; this turns that into a list of abilities from the Skill Guide
// data (shared/primordium-data.js), with the strike dice stored beside each ability's text.
// No screen code here, so tools/test-combat.js can check it.
// Sources: docs/rules.md (Damage), and the humanoid "Combat skill" text in npc-data.js.
(function (root) {
  // Shared game constants (rarities, the tactics table, stacks): ../shared/core.js.
  const Core = root.PrimordiumCore || require('../../shared/core.js');
  const RARITIES = Core.RARITIES;
  // Short names the stat blocks use for skills.
  const ALIASES = { Fire: 'Fire Magic', Frost: 'Frost Magic', Shock: 'Shock Magic', Restoration: 'Restoration Magic',
    Alteration: 'Alteration Magic', Sensory: 'Sensory Magic', 'Soul Rifting': 'Soul Rifting Magic' };

  function make(Data, Rules) {
    const skills = (Data && Data.skills) || [];
    const byName = Object.fromEntries(skills.map(s => [s.name, s]));
    const weapons = skills.filter(s => s.group === 'Physical').map(s => s.name);
    const magic = skills.filter(s => s.group === 'Mental').map(s => s.name);
    // Attribute skills (Strength, Agility, ...) are not combat skills; "a Strength weapon" names a weapon.
    const combatSkills = weapons.concat(magic, skills.filter(s => s.name === 'Tactics').map(s => s.name));

    // Skills a stat block's text allows, e.g. "Battle Axe or One Handed Axe" or
    // "A weapon or magic school of the GM's choice".
    function optionsFromText(text) {
      let rest = String(text || '').replace(/^Combat skill:\s*/i, '').split(/Skill tier:/i)[0];
      const found = [];
      const names = combatSkills.concat(Object.keys(ALIASES)).sort((a, b) => b.length - a.length);
      for (const name of names) {
        const re = new RegExp('\\b' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
        if (re.test(rest)) {
          found.push(ALIASES[name] || name);
          rest = rest.replace(re, ' ');
        }
      }
      const open = /GM's choice|\bany\b/i.test(rest) || !found.length;
      if (open && /weapon/i.test(rest)) found.push('weapons');
      if (open && /magic school|magic/i.test(rest)) found.push('magic');
      const list = [...new Set(found)];
      return list.length ? list : ['weapons', 'magic', 'Tactics'];
    }

    // The same as the `combatRules` stored with a built-in humanoid, from a "Combat skill" text typed in the creature
    // builder (tools/format-data.js also uses it to fill in the stored ones). options may hold 'weapons' and 'magic'.
    function readCombatSkill(text) {
      text = String(text || '');
      const tier = text.match(/Skill tier:\s*(Base|Path)\s+Tier\s+(\d+)/i);
      const stat = text.match(/Damage stat:\s*(\d+)/i);
      const wt = text.match(/Weapon tier:\s*(\d+)/i);
      const isPath = tier && /path/i.test(tier[1]);
      const named = text.match(/\(([A-Z][\w ]*?)(?:'s)? Path\)/);   // "Battle Axe (Executioner's Path)"
      const r = {
        options: optionsFromText(text),
        baseTier: tier ? (isPath ? 4 : +tier[2]) : 1,
        pathTier: isPath ? +tier[2] : 0,
        stat: stat ? +stat[1] : 2,
        weaponTier: wt ? +wt[1] : 0
      };
      if (named) r.wantPath = named[1];   // the path the stat block names, used once its skill is chosen
      return r;
    }

    const allOf = options => [...new Set(options.flatMap(o => o === 'weapons' ? weapons : o === 'magic' ? magic : o))];

    // The starting setup for a humanoid: { skill, path, baseTier, pathTier, stat, weaponTier, options }.
    // A custom NPC type may store its own defaults in npc.skillSetup.
    function setupFor(npc) {
      const r = npc.combatRules && Array.isArray(npc.combatRules.options) ? npc.combatRules : readCombatSkill(npc.combatSkill);
      const s = { skill: '', path: '', baseTier: r.baseTier, pathTier: r.pathTier, stat: r.stat, weaponTier: r.weaponTier, wantPath: r.wantPath || '', options: allOf(r.options) };
      Object.assign(s, JSON.parse(JSON.stringify(npc.skillSetup || {})));
      if (!s.options || !s.options.length) s.options = combatSkills.slice();
      if (!s.skill && s.options.length === 1) s.skill = s.options[0];
      return choosePath(s);
    }

    // Path skills need a path; default to the skill's first one.
    function choosePath(s) {
      const d = byName[s.skill];
      const paths = d ? Object.keys(d.paths || {}) : [];
      if (!s.pathTier) s.path = '';
      else if (!paths.includes(s.path)) s.path = paths.includes(s.wantPath) ? s.wantPath : paths[0] || '';
      return s;
    }

    const pathsOf = name => Object.keys((byName[name] || {}).paths || {});

    const maxRarityIndex = tactics => Math.max(...Core.reachableRarities(tactics).map(r => RARITIES.indexOf(r)));

    // The abilities a humanoid can use: its skill's abilities up to its tier, of rarity up to
    // the best its tactics can roll. On a path, the path's basic attack replaces Tier 0's.
    function abilitiesFor(setup, tactics) {
      const d = byName[setup.skill];
      if (!d) return [];
      const top = maxRarityIndex(tactics);
      const out = [];
      const add = (list, label) => (list || []).forEach(i => {
        if (i.kind !== 'ability' || RARITIES.indexOf(i.rarity) > top) return;
        const a = { name: i.name, rarity: i.rarity, type: i.type || 'Standard', text: i.usage || i.desc || '', desc: i.desc || '', tier: label };
        if (i.rules && i.rules.attack) {
          a.attack = { ...i.rules.attack };
          if (Core.usesBonus(i)) {
            const bonus = bonusOf(setup) + (Core.statTwice(i) ? setup.stat || 0 : 0);
            a.attack.bonus = Core.abilityBonus(bonus, a);
            if (Core.firstPhaseOnly(i)) a.later = Core.abilityBonus(bonus, {});   // it strikes again in later phases, with this much
          }
        }
        out.push(a);
      });
      for (let t = 0; t <= Math.min(4, setup.baseTier); t++) add(d.base[t], t === 0 ? 'Tier 0' : 'Base Tier ' + t);
      const p = setup.pathTier && d.paths && d.paths[setup.path];
      if (p) {
        for (let t = 1; t <= setup.pathTier; t++) add(p[t], setup.path + ' Tier ' + t);
        const pathBasic = out.some(a => a.tier === setup.path + ' Tier 1' && a.rarity === 'Basic' && a.type === 'Standard');
        if (pathBasic) return out.filter(a => !(a.tier === 'Tier 0' && a.rarity === 'Basic' && a.type === 'Standard' && a.attack));
      }
      return out;
    }

    // The Damage bonus (rules.md): damage stat + weapon or focus tier + path tier. An ability's share of it depends on its
    // rarity and type (Core.abilityBonus); combat-engine.js hands it to the strikes.
    const bonusOf = setup => (setup.stat || 0) + (setup.weaponTier || 0) + (setup.pathTier || 0);

    return { combatSkills, weapons, magic, readCombatSkill, setupFor, choosePath, pathsOf, abilitiesFor, bonusOf };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = make;
  else root.Skills = make(root.PRIMORDIUM_DATA, root.Rules);
})(typeof window !== 'undefined' ? window : globalThis);
