// The Combat tab: setting up from the current encounter, the top bar, drawing the parts (combat-state.js lists them), and
// ending the fight.
(function () {
  const { h, fill, toast, fmt } = UI, V = CombatScreen;
  const S = () => Store.state;
  let root = null, grid = null;
  let ruler = false;
  let addSide = 'enemy';  // side for NPCs added mid-fight
  let xpAll = false;      // award XP for enemies that were not defeated too

  // ---------- Top level ----------

  function render(r) {
    root = r;
    const cb = V.combat();
    if (!cb) return renderPrepare();
    V.els = { bar: h('div.combat-bar'), left: h('div.combat-left'), center: h('div.combat-center'), right: h('div.combat-right') };
    fill(root, V.els.bar, h('div.combat-layout', V.els.left, V.els.center, V.els.right));
    grid = Grid.create(V.els.center, {
      onSelect: id => {
        // While an NPC's attack is being aimed, clicking a target's token aims at it.
        if (V.aiming() && V.isTarget(Combat.get(V.combat(), id))) return V.toggleTarget(id);
        V.selectedId = id;
        refresh();
      },
      onMove: (id, x, y) => V.act(() => {
        const c = Combat.get(V.combat(), id);
        c.x = x; c.y = y;
      })
    });
    refresh();
  }

  function refresh() {
    const cb = V.combat();
    if (!cb || !V.els.bar || !root.contains(V.els.bar)) return render(root);
    // A combat saved earlier may hold a condition that is no longer on the list (Entrapped was removed).
    for (const c of cb.combatants) c.conditions = c.conditions.filter(x => Combat.CONDITIONS.includes(x));
    if (!V.selectedId || !Combat.get(cb, V.selectedId)) {
      const a = V.activeCombatant(cb);
      V.selectedId = a ? a.id : (cb.combatants[0] || {}).id;
    }
    if (V.plan && V.plan.cid !== V.selectedId) V.plan = null;
    drawBar(cb);
    V.drawLeft(cb);
    V.drawRight(cb);
    drawGrid(cb);
  }

  function drawGrid(cb) {
    grid.update({
      map: V.mapOf(cb), combatants: cb.combatants, selectedId: V.selectedId,
      activeId: (V.activeCombatant(cb) || {}).id, ruler,
      targetIds: V.aiming() ? Object.keys(V.plan.targets) : []
    });
  }

  // ---------- Setting up ----------

  function renderPrepare() {
    const s = S();
    const enc = s.encounters.find(e => e.id === s.settings.currentEncounterId) || s.encounters[0];
    let body;
    if (!enc) {
      body = h('p.muted', 'Create an encounter on the Encounter tab first.');
    } else {
      const players = s.players.filter(p => enc.partyIds.includes(p.id)).length;
      const enemies = enc.enemies.reduce((t, e) => t + e.count, 0);
      const allies = (enc.allies || []).reduce((t, e) => t + e.count, 0);
      body = [
        h('p', 'Set up combat for ', h('strong', enc.name), '.'),
        h('p.muted', players + (players === 1 ? ' player, ' : ' players, ') + (allies ? allies + (allies === 1 ? ' ally, ' : ' allies, ') : '') +
          enemies + (enemies === 1 ? ' enemy' : ' enemies') + '. Change these on the Encounter tab.'),
        V.prepareMap(enc),
        h('button.primary', { disabled: !players && !enemies && !allies, onclick: () => start(enc) }, 'Set up combat')
      ];
    }
    fill(root, h('div.page-narrow', h('h1', 'Combat'), body));
  }

  function start(enc) {
    const cb = Combat.fromEncounter(enc, S().players);
    V.autoPlace(cb, V.mapOf(cb));
    S().combat = cb;
    V.selectedId = null; V.plan = null; V.report = null; V.ending = false; V.ambush = ''; V.openMenu = null; V.clearUndo();
    Store.changed();
    render(root);
    V.fitToScreen();
  }

  // ---------- Top bar ----------

  function drawBar(cb) {
    const active = V.activeCombatant(cb);
    const phaseLabel = cb.phase === 0 ? 'Setting up' : Combat.inSurprise(cb) ? 'Surprise phase' : 'Phase ' + cb.phase;
    const atEnd = cb.phase > 0 && !active;
    fill(V.els.bar,
      h('div.phase',
        h('span.phase-label', phaseLabel),
        active ? h('span.muted', ' · ' + active.name + "'s turn") : null,
        atEnd ? h('span.muted', ' · everyone has acted') : null),
      cb.phase > 0 && !atEnd ? h('button.primary', { onclick: nextTurn }, 'Next turn') : null,
      cb.phase > 0 ? h(atEnd ? 'button.primary' : 'button.ghost', { onclick: endPhase }, 'End phase') : null,
      h('span.spacer'),
      h('button.ghost', { onclick: V.undo, disabled: !V.canUndo(), title: 'Take back the last change (Ctrl+Z)' }, 'Undo'),
      h('button' + (ruler ? '.on' : ''), { onclick: () => { ruler = !ruler; refresh(); }, title: 'Press and drag on the grid to measure' }, 'Ruler'),
      V.mapSettings(cb),
      addNpcControl(cb),
      h('button.ghost.danger', { onclick: () => { V.ending = true; V.plan = null; refresh(); } }, 'End combat'));
  }

  function nextTurn() {
    const cb = V.combat();
    V.plan = null;
    V.act(() => {
      Combat.nextTurn(cb);
      const a = V.activeCombatant(cb);
      if (a) V.selectedId = a.id;
    });
  }

  function endPhase() {
    const cb = V.combat();
    if (V.activeCombatant(cb) && !confirm('Not everyone has acted yet. End the phase anyway?')) return;
    V.plan = null;
    V.act(() => {
      V.report = { phase: Combat.inSurprise(cb) ? 'Surprise phase' : 'Phase ' + cb.phase, lines: Combat.endPhase(cb) };
      const next = V.activeCombatant(cb);
      if (next) V.selectedId = next.id;
    });
  }

  function menu(id, label, body) {
    return h('details.menu', {
      open: V.openMenu === id,
      ontoggle: e => {
        if (e.target.open) { V.openMenu = id; V.els.bar.querySelectorAll('details.menu').forEach(d => { if (d !== e.target) d.open = false; }); }
        else if (V.openMenu === id) V.openMenu = null;
      }
    }, h('summary', label), h('div.menu-body', body));
  }

  function addNpcControl(cb) {
    const select = h('select', { 'aria-label': 'NPC type' },
      GameData.all().slice().sort((a, b) => a.name.localeCompare(b.name))
        .map(n => h('option', { value: n.name }, n.name + ' (' + n.role + ', Lv ' + n.level + ')')));
    return menu('add', 'Add NPC', [
      h('p.muted.small', 'Reinforcements and summons join the turn order at their initiative.'),
      select,
      h('div.seg',
        [['enemy', 'Enemy'], ['ally', 'Ally']].map(([v, label]) => h('button.small' + (addSide === v ? '.on' : ''), {
          onclick: e => { addSide = v; e.target.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === e.target)); }
        }, label))),
      h('button.primary', {
        onclick: () => V.act(() => {
          const c = Combat.addNpc(cb, GameData.find(select.value), addSide);
          V.autoPlace(cb, V.mapOf(cb));
          V.selectedId = c.id;
          Combat.log(cb, c.name + ' joins the fight' + (addSide === 'ally' ? ' as an ally.' : '.'));
        })
      }, 'Add')
    ]);
  }

  // ---------- Ending combat ----------

  function endScreen(cb) {
    const s = Combat.xpSummary(cb);
    const xp = xpAll ? s.total : s.earned;
    const share = s.players.length ? xp / s.players.length : 0;
    return h('div.section',
      h('h2', 'End combat'),
      h('p', 'Defeated enemies are worth ', h('strong', fmt(s.earned, 2) + ' XP'), ' of ', fmt(s.total, 2), ' in this fight.'),
      h('label.check', h('input', { type: 'checkbox', checked: xpAll, onchange: e => { xpAll = e.target.checked; refresh(); } }),
        'Count every enemy (for example, if the rest fled)'),
      s.players.length ? h('ul', s.players.map(p => h('li', p.name + ': ', h('strong', '+' + fmt(share, 2) + ' XP')))) : h('p.muted', 'No players in this combat.'),
      h('div.row',
        h('button.primary', {
          onclick: () => {
            for (const pc of s.players) {
              const p = S().players.find(x => x.id === pc.refId);
              if (p) p.xp = Math.round(((p.xp || 0) + share) * 100) / 100;
            }
            finishCombat(s.players.length ? 'Combat ended. Each player gains ' + fmt(share, 2) + ' XP.' : 'Combat ended.');
          }
        }, 'Award XP and end'),
        h('button.ghost', { onclick: () => confirm('End combat without giving any XP?') && finishCombat('Combat ended without XP.') }, 'End without XP'),
        h('button.ghost', { onclick: () => { V.ending = false; refresh(); } }, 'Back to the fight')));
  }

  function finishCombat(message) {
    S().combat = null;
    V.ending = false; V.plan = null; V.report = null; V.selectedId = null; V.clearUndo();
    Store.changed();
    toast(message, 'good');
    render(root);
  }

  App.register('combat', render);
  Object.assign(CombatScreen, { refresh, drawGrid, menu, endScreen });
})();
