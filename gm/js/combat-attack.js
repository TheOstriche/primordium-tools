// An NPC's attack on the Combat tab: pick an ability (or roll tactics), aim, roll, confirm.
(function () {
  const { h, toast, fmt } = UI, V = CombatScreen, FX = window.PrimordiumFX || null;
  const DEFENSES = [['none', 'Hit'], ['failed', 'Failed dodge ×1.5'], ['block', 'Blocked'], ['dodged', 'Dodged']];

  // Enemies attack players and allies; allies attack enemies.
  const aiming = () => V.plan && (V.plan.manual != null || (V.plan.ability && V.plan.ability.attack));
  function isTarget(t) {
    const me = V.plan && Combat.get(V.combat(), V.plan.cid);
    return !!(t && me && t.id !== me.id && Combat.side(t) !== Combat.side(me) && !t.dead && t.hp != null);
  }

  function planFor(c) {
    if (!V.plan || V.plan.cid !== c.id) V.plan = { cid: c.id, ability: null, tactic: null, targets: {}, roll: null, manual: null, ap: 0 };
    return V.plan;
  }

  // A humanoid's skill setup is kept on its token, so two Soldiers can use different weapons.
  function skillSetup(c, npc) {
    if (!c.skill) c.skill = Skills.setupFor(npc);
    return c.skill;
  }

  function abilitiesOf(c, npc) {
    return npc.humanoid ? Skills.abilitiesFor(skillSetup(c, npc), npc.tactics) : (npc.abilities || []);
  }

  function toggleTarget(id) {
    const area = V.plan.manual == null && V.plan.ability.attack.area;
    if (V.plan.targets[id]) delete V.plan.targets[id];
    else {
      if (!area && V.plan.manual == null) V.plan.targets = {};
      V.plan.targets[id] = { def: 'none', block: 0 };
    }
    V.refresh();
  }

  // Humanoids: which skill (and path) they fight with, their damage stat and weapon tier.
  function skillPicker(c, npc) {
    const s = skillSetup(c, npc);
    const change = fn => V.act(() => { fn(); Skills.choosePath(s); V.plan = null; });
    const choices = s.options.includes(s.skill) || !s.skill ? s.options : s.options.concat(s.skill);
    const paths = s.pathTier ? Skills.pathsOf(s.skill) : [];
    const all = choices.length < Skills.combatSkills.length;
    return h('div.skill-setup',
      h('select.small', {
        'aria-label': 'Combat skill',
        onchange: e => change(() => {
          if (e.target.value === '*') s.options = Skills.combatSkills.slice();
          else s.skill = e.target.value;
        })
      },
        h('option', { value: '', selected: !s.skill, disabled: true }, 'Choose its skill…'),
        choices.map(n => h('option', { value: n, selected: s.skill === n }, n)),
        all ? h('option', { value: '*' }, 'Other skill…') : null),
      paths.length ? h('select.small', { 'aria-label': 'Path', onchange: e => change(() => { s.path = e.target.value; }) },
        paths.map(n => h('option', { value: n, selected: s.path === n }, n))) : null,
      h('span.muted.small', s.pathTier ? 'Path Tier ' + s.pathTier : 'Base Tier ' + s.baseTier),
      h('label.inline.small', { title: 'Damage stat: part of the Damage bonus' }, 'Stat',
        h('input.tiny-num', { type: 'number', min: 0, value: s.stat, onchange: e => change(() => { s.stat = Math.max(0, parseInt(e.target.value, 10) || 0); }) })),
      h('label.inline.small', { title: 'Weapon or focus tier: part of the Damage bonus' }, 'Weapon',
        h('input.tiny-num', { type: 'number', min: 0, value: s.weaponTier, onchange: e => change(() => { s.weaponTier = Math.max(0, parseInt(e.target.value, 10) || 0); }) })));
  }

  // Each strike that rolled every die at its highest face (a crit) or every die at 1 (a miss) gets its effect.
  function strikeFx(p) {
    if (!FX || !p.roll) return;
    const shown = document.querySelectorAll('.roll-line .strike'); let loud = false;
    p.roll.strikes.forEach((s, i) => {
      const kind = FX.roll({ dice: s.dice.map(r => ({ f: p.ability.attack.sides, r })) }, shown[i], { quiet: loud });
      if (kind) { loud = true; if (shown[i]) shown[i].classList.add(kind === 'crit' ? 'pfx-crit' : 'pfx-fumble', 'pfx-pop'); }
    });
  }

  function attackSection(cb, c, npc, isActive) {
    if (cb.phase === 0 || c.dead) return null;
    const p = planFor(c);
    const disabled = Combat.isDowned(c);
    const abilities = abilitiesOf(c, npc);
    const live = isActive || p.ability || p.manual != null;
    const parts = [h('div.card-head', h('h3', 'Attack'),
      abilities.length ? h('button' + (isActive && !p.ability && p.manual == null ? '.primary' : '') + '.small', {
        title: 'Roll a D20 on the tactics table to pick an ability',
        onclick: e => {
          const from = e.currentTarget.getBoundingClientRect();
          const ch = Combat.chooseAbility(cb, c, npc, null, abilities);
          Object.assign(p, { ability: ch.ability, tactic: ch, roll: null, manual: null, targets: {} });
          V.refresh();
          if (FX) FX.card(ch.ability ? ch.ability.rarity : ch.rolled, from);
        }
      }, 'Roll tactics') : null)];

    if (npc.humanoid) parts.push(skillPicker(c, npc));
    if (p.tactic) {
      parts.push(h('p.small', 'D20 ', h('strong', String(p.tactic.d20)), ' → ', p.tactic.rolled,
        p.tactic.notes.length ? h('span.muted', '. ' + p.tactic.notes.join(' ')) : null));
    }
    if (abilities.length) {
      parts.push(h('div.ability-list', abilities.map(a => {
        const ready = Combat.isReady(cb, c, a);
        const r = c.cooldowns[a.name];
        const on = p.ability && p.ability.name === a.name;
        return h('button.ability-btn' + (on ? '.on' : ''), {
          disabled: !ready,
          title: (a.tier ? a.tier + '. ' : '') + a.text,
          onclick: () => { Object.assign(p, { ability: on ? null : a, roll: null, manual: null, targets: {} }); if (!on) p.tactic = null; V.refresh(); }
        },
          h('span.rarity.rarity-' + a.rarity.toLowerCase(), a.rarity),
          h('span.ability-name', a.name, a.type && a.type !== 'Standard' ? h('span.type-tag', a.type) : null),
          h('span.muted.small', !ready ? (r === 'combat' ? 'used' : 'phase ' + r) : a.attack ? 'avg ' + fmt(Rules.attackAverage(a.attack), 1) : 'effect'));
      })));
    } else if (npc.humanoid) {
      parts.push(h('p.small.muted', skillSetup(c, npc).skill ? 'No abilities at this tier and its tactics\' rarities.' : 'Choose its skill to list its abilities.'));
    }
    if (abilities.some(a => !Combat.isReady(cb, c, a))) {
      parts.push(h('button.ghost.small', { onclick: () => V.act(() => { c.cooldowns = {}; }) }, 'Reset cooldowns'));
    }
    if (p.manual == null) {
      parts.push(h('button.ghost.small', {
        title: 'Type each strike\'s damage yourself',
        onclick: () => { Object.assign(p, { manual: '', roll: null, targets: {} }); V.refresh(); }
      }, 'Type damage instead'));
    }
    if (!p.ability && p.manual == null) return h('div.section.attack' + (live ? '.live' : ''), parts);

    if (p.ability) {
      parts.push(h('p.small.ability-text', p.ability.tier ? h('span.muted', p.ability.tier + ' · ' + (p.ability.type || 'Standard') + '. ') : null, p.ability.text,
        p.ability.later != null ? h('strong', ' Damage bonus in later phases: +' + p.ability.later + '.') : null));
    }
    if (p.ability && !p.ability.attack && p.manual == null) {
      parts.push(h('button.primary', {
        disabled,
        onclick: () => V.act(() => {
          Combat.markUsed(cb, c, p.ability);
          Combat.log(cb, c.name + ' uses ' + p.ability.name + '.');
          V.plan = null;
        })
      }, 'Use ' + p.ability.name));
      return h('div.section.attack.live', parts);
    }

    // Targets on the other side, nearest first. Clicking a token on the grid also aims.
    const foes = cb.combatants.filter(isTarget);
    const dist = t => (c.x != null && t.x != null) ? Combat.distance(c.x, c.y, t.x, t.y) : null;
    foes.sort((x, y) => (dist(x) ?? 999) - (dist(y) ?? 999));
    const manual = p.manual != null;
    const area = manual || p.ability.attack.area;
    parts.push(h('p.small.muted', area ? 'Choose everyone it hits (or click their tokens).' : 'Choose the target (or click its token).'));
    parts.push(h('div.chips', foes.map(t => h('button.toggle' + (p.targets[t.id] ? '.on' : ''), { onclick: () => toggleTarget(t.id) },
      t.name, dist(t) != null ? h('span.dist', ' ' + dist(t) + 'M') : null))));
    if (!foes.length) parts.push(h('p.small.muted', 'No one on the other side can be hit.'));

    const chosen = foes.filter(t => p.targets[t.id]);
    const previews = [];
    const strikesNow = () => manual
      ? String(p.manual).split(/[^0-9]+/).filter(Boolean).map(Number)
      : p.roll ? p.roll.strikes.map(s => s.value) : [];
    // Updates the damage shown per target without redrawing (keeps typing focus).
    const updatePreviews = () => previews.forEach(({ t, el }) => {
      el.textContent = strikesNow().length ? '−' + result(t) : '';
    });
    if (manual) {
      parts.push(h('div.row.small',
        h('input.amount', { placeholder: 'Strikes: 7, 5', value: p.manual, 'aria-label': 'Strike damage',
          oninput: e => { p.manual = e.target.value; updatePreviews(); } }),
        h('label.inline', 'AP', h('input.tiny-num', { type: 'number', min: 0, value: p.ap, oninput: e => { p.ap = +e.target.value || 0; updatePreviews(); } }))));
    } else {
      if (!p.roll) {
        parts.push(h('div.row',
          h('button.primary', {
            disabled: disabled || !chosen.length,
            onclick: () => { p.roll = Combat.rollAttack(p.ability.attack); V.refresh(); strikeFx(p); }
          }, chosen.length ? 'Roll ' + p.ability.name : 'Choose a target to roll'),
          h('button.ghost', { onclick: () => { V.plan = null; V.refresh(); } }, 'Cancel')));
        return h('div.section.attack.live', parts);
      }
      parts.push(h('div.roll-line',
        p.roll.strikes.map(s => h('span.strike' + (s.failed ? '.miss' : ''), { title: 'Dice: ' + s.dice.join(' + ') + (s.flat ? ' + ' + s.flat : '') },
          String(s.value))),
        h('span.muted.small', p.roll.ignoreArmor ? 'ignores armor' : p.roll.ap ? p.roll.ap + ' AP' : ''),
        p.roll.bonus ? h('span.muted.small', { title: 'Damage bonus: goes on the best strike, and is shared when there are several targets' }, '+' + p.roll.bonus + ' bonus' + (chosen.length > 1 ? ', shared' : '')) : null,
        h('button.ghost.small', { onclick: () => { p.roll = Combat.rollAttack(p.ability.attack); V.refresh(); strikeFx(p); } }, 'Reroll')));
    }

    // Each target's defense and the damage it takes. An attack's Damage bonus is shared among the targets.
    const shares = manual ? [] : Combat.shareBonus(p.roll.bonus, chosen.length);
    const opts = t => ({
      strikes: strikesNow(), bonus: shares[chosen.indexOf(t)] || 0, ap: manual ? p.ap : p.roll.ap, ignoreArmor: !manual && p.roll.ignoreArmor,
      failedDodge: p.targets[t.id].def === 'failed', block: p.targets[t.id].def === 'block' ? p.targets[t.id].block : 0
    });
    const result = t => p.targets[t.id].def === 'dodged' ? 0 : Combat.computeDamage(t, opts(t)).total;
    parts.push(h('div.targets', chosen.map(t => {
      const st = p.targets[t.id];
      return h('div.target-row',
        h('strong', t.name),
        h('select.small', { onchange: e => { st.def = e.target.value; V.refresh(); } },
          DEFENSES.map(([v, label]) => h('option', { value: v, selected: st.def === v }, label))),
        st.def === 'block' ? h('input.tiny-num', { type: 'number', min: 0, value: st.block, title: 'Block roll', oninput: e => { st.block = +e.target.value || 0; updatePreviews(); } }) : h('span'),
        (() => { const el = h('span.preview'); previews.push({ t, el }); return el; })());
    })));
    updatePreviews();
    parts.push(h('div.row',
      h('button.primary', {
        disabled: disabled || !chosen.length,
        onclick: () => {
          if (!strikesNow().length) return toast('Type the damage of each strike first.', 'bad');
          const name = p.ability ? c.name + "'s " + p.ability.name : c.name;
          const summary = chosen.map(t => t.name + ' −' + result(t)).join(', ');
          V.act(() => {
            for (const t of chosen) {
              if (p.targets[t.id].def === 'dodged') Combat.log(cb, t.name + ' dodges ' + name + '.');
              else Combat.applyAttack(cb, t, opts(t), name);
            }
            if (p.ability) Combat.markUsed(cb, c, p.ability);
            V.plan = null;
          });
          toast(summary);
        }
      }, 'Confirm hit'),
      h('button.ghost', { onclick: () => { V.plan = null; V.refresh(); } }, 'Cancel')));
    return h('div.section.attack.live', parts);
  }

  Object.assign(CombatScreen, { aiming, isTarget, toggleTarget, attackSection });
})();
