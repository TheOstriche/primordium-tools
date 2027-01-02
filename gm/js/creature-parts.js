// Finding a creature and showing it: the search, the filters, and the stat block. Used by the Encounter tab's picker and
// by the Reference tab, so both find the same creatures and say the same about them.
(function () {
  const { h, fmt } = UI;

  // f: { text, family, role, minLevel, maxLevel }; an empty one does not limit. By family, then level, then name.
  function search(f) {
    const t = (f.text || '').trim().toLowerCase();
    return GameData.all().filter(n =>
      (!f.family || n.family === f.family) && (!f.role || n.role === f.role) &&
      (!f.minLevel || n.level >= Number(f.minLevel)) && (!f.maxLevel || n.level <= Number(f.maxLevel)) &&
      (!t || [n.name, n.family, n.description, n.combatSkill, ...(n.abilities || []).map(a => a.name + ' ' + a.text)].join(' ').toLowerCase().includes(t)))
      .sort((a, b) => a.family.localeCompare(b.family) || a.level - b.level || a.name.localeCompare(b.name));
  }

  // The fields that fill in such a filter. changed() runs after each change.
  function filters(f, changed) {
    const set = key => e => { f[key] = e.target.value; changed(); };
    const choice = (key, label, all, values) => h('select', { onchange: set(key), 'aria-label': label },
      h('option', { value: '' }, all), values.map(v => h('option', { value: v, selected: f[key] === v }, v)));
    return {
      text: h('input.search', { type: 'search', placeholder: 'Search by name or ability…', value: f.text, oninput: set('text') }),
      family: choice('family', 'Family', 'All families', GameData.families()),
      role: choice('role', 'Role', 'All roles', GameData.ROLES),
      level: h('label.inline.small', 'Level ',
        h('input.lvl', { type: 'number', min: 1, placeholder: 'min', value: f.minLevel || '', oninput: set('minLevel') }),
        ' to ',
        h('input.lvl', { type: 'number', min: 1, placeholder: 'max', value: f.maxLevel || '', oninput: set('maxLevel') }))
    };
  }

  // A creature's stat block. brief: without what a line in a list already shows (name, HP, armor, XP) and the budget.
  function statBlock(n, brief) {
    const budget = Rules.budgetFor(n.role, Rules.builtFor(n));
    const est = Rules.estimateDamagePerTurn(n);
    return h('div.statblock' + (brief ? '.brief' : ''),
      brief ? null : [
        h('h1', n.name, n.custom ? h('span.tag', 'custom') : null),
        h('p.muted', [n.family, n.role, 'Level ' + n.level, n.size, n.alignment].filter(Boolean).join(' · ')),
        h('div.sb-grid',
          sbStat('HP', n.hp != null ? n.hp : '—'),
          sbStat('Armor', n.armor || 0),
          Combat.wornCondition(n) != null ? sbStat('Armor Condition', Combat.wornCondition(n)) : null,
          sbStat('Tactics', n.tactics),
          sbStat('XP', fmt(n.xp != null ? n.xp : Rules.xpFor(n.role, Rules.builtFor(n)), 2)),
          sbStat('Move', PrimordiumCore.movement(n.stats.SPD) + 'M'),
          sbStat('Initiative', PrimordiumCombat.npcInitiative(n.stats.PER)),
          n.turnsPerPhase > 1 ? sbStat('Turns', n.turnsPerPhase + ' per phase') : null)
      ],
      h('div.sb-stats', GameData.STATS.map(k => h('div', { title: GameData.STAT_NAMES[k] }, h('span.muted.small', k), h('strong', signed(n.stats[k]))))),
      n.specialHp ? h('p', h('strong', 'Special HP: '), n.specialHp) : null,
      n.attributes && n.attributes !== 'None' ? h('p', h('strong', 'Attributes: '), n.attributes) : null,
      n.humanoid
        ? h('div.sb-abilities', h('h3', 'Combat skill'), h('p', n.combatSkill))
        : h('div.sb-abilities', h('h3', 'Abilities'),
          (n.abilities || []).map(a => h('div.entry',
            h('div.entry-head', h('strong', a.name),
              h('span.rarity.rarity-' + a.rarity.toLowerCase(), a.rarity),
              a.type && a.type !== 'Standard' ? h('span.chip', a.type) : null,
              Combat.cooldownOf(a) ? h('span.chip', Combat.cooldownOf(a) === 'combat' ? 'once per combat' : 'cooldown ' + Combat.cooldownOf(a)) : null,
              a.attack ? h('span.muted.small', 'avg ' + fmt(Rules.attackAverage(a.attack), 1)) : null),
            h('p.small', a.text)))),
      n.description && n.description !== 'Standard' ? h('p.muted', n.description) : null,
      budget && !brief ? h('p.muted.small', 'Built for a party of level ' + Rules.builtFor(n) + '. Budget for that ' + n.role + ': ' + budget.hp + ' HP (no armor), ' +
        budget.damagePerTurn + ' damage per turn.' + (est != null ? ' This creature averages about ' + fmt(est, 1) + ' per turn.' : '')) : null);
  }
  const sbStat = (label, value) => h('div.sb-stat', h('span.muted.small', label), h('strong', String(value)));
  const signed = v => (v > 0 ? '+' : '') + (v || 0);

  window.CreatureParts = { search, filters, statBlock, signed };
})();
