// The Combat tab's left column: typing initiative before the fight, then the turn order, the end-of-phase report and the log.
(function () {
  const { h, fill } = UI, V = CombatScreen;

  // ---------- Left column ----------

  function drawLeft(cb) {
    if (cb.phase === 0) return fill(V.els.left, initiativeSetup(cb));
    fill(V.els.left,
      V.report ? h('div.card.report',
        h('div.card-head', h('h3', V.report.phase + ' resolved'), h('button.icon.ghost', { title: 'Dismiss', onclick: () => { V.report = null; V.refresh(); } }, '×')),
        V.report.lines.length ? h('ul.small', V.report.lines.map(l => h('li', l))) : h('p.muted.small', 'Nothing happened at the end of the phase.')) : null,
      h('div.card.turns',
        h('h3', 'Turn order'),
        cb.order.map((e, i) => turnRow(cb, e, i))),
      h('details.card.log',
        h('summary', 'Combat log'),
        h('ol.small', cb.log.slice(-60).reverse().map(l => h('li', h('span.muted', 'P' + l.phase + ' '), l.text)))));
  }

  function turnRow(cb, e, i) {
    const c = Combat.get(cb, e.cid);
    if (!c) return null;
    const isActive = i === cb.turn;
    const out = !Combat.canAct(cb, e);
    const stackCount = Object.values(c.stacks).reduce((t, s) => t + s.n, 0);
    const effects = c.conditions.length + c.effects.length;
    return h('div.turn-row', {
      class: [c.kind, isActive && 'active', c.id === V.selectedId && 'selected', out && 'out'].filter(Boolean).join(' '),
      onclick: () => { V.selectedId = c.id; V.refresh(); }
    },
      h('span.init', e.second ? '2nd' : String(Combat.initiativeOf(c))),
      h('span.turn-name', c.name,
        c.dead ? h('span.badge.bad', c.kind === 'player' ? 'dead' : 'defeated') : null,
        Combat.isDowned(c) && !c.dead ? h('span.badge.bad', c.stabilized ? 'stable' : 'downed ' + c.deathClock) : null,
        stackCount ? h('span.badge', PrimordiumCore.plural(stackCount, 'stack')) : null,
        effects ? h('span.badge', effects + (effects === 1 ? ' effect' : ' effects')) : null),
      hpMini(c),
      h('span.order-btns',
        h('button.icon.ghost.tiny', { title: 'Move up', onclick: ev => { ev.stopPropagation(); V.act(() => Combat.moveEntry(cb, i, -1)); } }, '▲'),
        h('button.icon.ghost.tiny', { title: 'Move down', onclick: ev => { ev.stopPropagation(); V.act(() => Combat.moveEntry(cb, i, 1)); } }, '▼')));
  }

  function hpMini(c) {
    if (c.hp == null) return h('span.hp-mini.muted', '—');
    const pct = c.maxHp ? Math.max(0, Math.min(1, c.hp / c.maxHp)) : 1;
    return h('span.hp-mini', { title: c.hp + ' / ' + c.maxHp + ' HP' },
      h('span.hp-mini-text', String(c.hp)),
      h('span.hp-mini-bar', h('span', { style: 'width:' + pct * 100 + '%', class: pct <= 0.25 ? 'low' : '' })));
  }

  function initiativeSetup(cb) {
    const players = cb.combatants.filter(c => c.kind === 'player');
    const npcs = cb.combatants.filter(c => c.kind !== 'player');
    return h('div.card',
      h('h3', 'Initiative'),
      h('p.muted.small', 'Type each player\'s D10 + Perception roll. NPCs have 5 + Perception.'),
      players.map(c => h('div.init-row',
        h('span', c.name),
        h('input', { type: 'number', value: c.init ?? '', placeholder: '—', 'aria-label': c.name + ' initiative',
          onchange: e => { c.init = e.target.value === '' ? null : parseInt(e.target.value, 10); Store.changed(); } }))),
      npcs.map(c => h('div.init-row', h('span', c.name, c.kind === 'ally' ? h('span.muted.small', ' ally') : null), h('strong', String(Combat.initiativeOf(c))))),
      h('label.field', 'Ambush',
        h('select', { onchange: e => { V.ambush = e.target.value; V.refresh(); } },
          h('option', { value: '', selected: V.ambush === '' }, 'No ambush'),
          h('option', { value: 'player', selected: V.ambush === 'player' }, 'Players and allies ambush'),
          h('option', { value: 'enemy', selected: V.ambush === 'enemy' }, 'Enemies ambush'))),
      V.ambush ? h('p.muted.small', 'The ambushers get a surprise phase first. Ambushed characters can not use Defensive or Quick abilities in it.') : null,
      h('p.muted.small', 'Drag tokens into position before you begin.'),
      h('button.primary', {
        onclick: () => {
          const missing = players.filter(c => c.init == null);
          if (missing.length && !confirm('No initiative for ' + missing.map(c => c.name).join(', ') + '. Count it as 0?')) return;
          V.act(() => {
            Combat.begin(cb, V.ambush || null);
            const a = V.activeCombatant(cb);
            if (a) V.selectedId = a.id;
          });
        }
      }, 'Begin combat'));
  }

  Object.assign(CombatScreen, { drawLeft });
})();
