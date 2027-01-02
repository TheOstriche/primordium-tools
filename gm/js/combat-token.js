// The Combat tab's right column, the selected token: HP and armor, its numbers, stacks, Boss Resolve, conditions and effects.
(function () {
  const { h, fill, toast } = UI, V = CombatScreen;

  function drawRight(cb) {
    if (V.ending) return fill(V.els.right, V.endScreen(cb));
    const c = Combat.get(cb, V.selectedId);
    if (!c) return fill(V.els.right, h('p.muted', 'Select a token.'));
    const npc = c.kind !== 'player' ? GameData.find(c.refId) : null;
    const isActive = V.activeCombatant(cb) === c;
    fill(V.els.right,
      h('div.detail-head',
        h('div', h('h2', c.name),
          h('div.muted.small', c.kind === 'player'
            ? 'Player · Level ' + c.level + ' · Armor ' + (c.armor || 0) + ' · Move ' + Combat.movement(c) + 'M'
            : (c.kind === 'ally' ? 'Ally · ' : '') + c.role + ' · Level ' + c.level + ' · ' + c.tactics + ' tactics' + (c.turnsPerPhase > 1 ? ' · 2 turns per phase' : ''))),
        isActive ? h('span.tag.big', 'Their turn') : null),
      hpBlock(cb, c, npc),
      npc ? [
        resolveSection(cb, c),
        V.attackSection(cb, c, npc, isActive),
        npcStats(c, npc),
        stacksSection(cb, c, isActive),
        effectsSection(cb, c)
      ] : null,
      h('div.row.panel-foot',
        Combat.FOOTPRINT[c.size] && Combat.FOOTPRINT[c.size][0] !== Combat.FOOTPRINT[c.size][1]
          ? h('button.ghost.small', { onclick: () => V.act(() => { c.rotated = !c.rotated; V.keepOnGrid(cb, V.mapOf(cb)); }) }, 'Turn sideways') : null,
        h('button.ghost.danger.small', {
          onclick: () => {
            if (!confirm('Remove ' + c.name + ' from this combat?')) return;
            V.act(() => removeCombatant(cb, c));
          }
        }, 'Remove from combat')));
  }

  function removeCombatant(cb, c) {
    const active = Combat.activeEntry(cb);
    cb.combatants = cb.combatants.filter(x => x !== c);
    cb.order = cb.order.filter(e => e.cid !== c.id);
    if (active && active.cid !== c.id) cb.turn = cb.order.indexOf(active);
    else if (cb.phase > 0) { cb.turn--; Combat.nextTurn(cb); }
    V.selectedId = null;
    V.plan = null;
  }

  // ---- HP: players take damage as told; NPCs take strikes after armor ----

  function hpBlock(cb, c, npc) {
    if (c.hp == null) {
      return h('div.section.hp-block',
        h('div.hp-big', 'No HP'),
        npc && npc.specialHp ? h('p.small', npc.specialHp) : null,
        h('label.check', h('input', { type: 'checkbox', checked: c.dead, onchange: e => V.act(() => {
          c.dead = e.target.checked;
          Combat.log(cb, c.name + (c.dead ? ' is defeated.' : ' is back in the fight.'));
        }) }), 'Defeated'));
    }
    const pct = c.maxHp ? Math.max(0, Math.min(1, c.hp / c.maxHp)) : 1;
    const enemy = c.kind !== 'player';
    const amount = h('input.amount', { placeholder: enemy ? 'Strikes: 7, 5' : 'Amount', 'aria-label': 'Amount' });
    const ap = h('input.tiny-num', { type: 'number', min: 0, value: 0, title: 'AP' });
    const noArmor = h('input', { type: 'checkbox' });
    const dodge = h('input', { type: 'checkbox' });
    const preview = h('span.preview');
    const numbers = () => amount.value.split(/[^0-9]+/).filter(Boolean).map(Number);
    const opts = () => ({ strikes: numbers(), ap: +ap.value || 0, ignoreArmor: noArmor.checked, failedDodge: dodge.checked });
    const options = enemy ? h('div.row.small', { hidden: true },
      h('label.inline', 'AP', ap),
      h('label.check', noArmor, 'Ignores armor'),
      h('label.check', dodge, 'Failed dodge'),
      preview) : null;
    // The armor options only appear once damage is being typed.
    const update = () => {
      if (!enemy) return;
      const o = opts();
      options.hidden = !amount.value.trim();
      preview.textContent = o.strikes.length ? '→ ' + Combat.computeDamage(c, o).total + ' after armor' : '';
    };
    [amount, ap, noArmor, dodge].forEach(el => el.addEventListener('input', update));
    const hit = () => {
      const o = opts();
      if (!o.strikes.length) return;
      if (enemy) V.act(() => Combat.applyAttack(cb, c, o));
      else V.act(() => {
        const total = o.strikes.reduce((a, b) => a + b, 0);
        Combat.hurt(cb, c, total, true);
        Combat.log(cb, c.name + ' takes ' + total + '.');
      });
    };
    const heal = how => {
      const total = numbers().reduce((a, b) => a + b, 0);
      if (!total) { if (how) toast('Type the amount healed first.'); return; }
      V.act(() => { if (Combat.heal(cb, c, total, how)) Combat.log(cb, c.name + ' heals ' + total + (how === 'potion' ? ' from a potion.' : '.')); });
    };
    const downed = Combat.isDowned(c) && !c.dead;
    amount.addEventListener('keydown', e => { if (e.key === 'Enter') hit(); });

    let status = null;
    if (c.dead) {
      status = h('div.status', c.kind === 'player' ? 'Dead.' : 'Defeated.',
        h('button.ghost.small', { onclick: () => V.act(() => {
          c.dead = false;
          if (c.hp <= 0) {
            if (c.kind === 'player') { c.deathClock = Combat.DEATH_CLOCK; c.stabilized = false; } else c.hp = 1;
          }
          Combat.log(cb, c.name + ' is back (GM).');
        }) }, 'Undo'));
    } else if (downed) {
      status = h('div.status',
        h('strong', c.stabilized ? 'Downed, stabilized.' : 'Downed. Death clock: ' + c.deathClock + ' phase' + (c.deathClock === 1 ? '' : 's') + '.'),
        h('p.small.muted', c.stabilized ? 'A hit starts the clock again with the ' + c.deathClock + ' left. To bring them back, type the amount healed, then:'
          : 'Each hit removes a phase. An adjacent ally stabilizes with a Standard action and a Knowledge check of 6+. To bring them back, type the amount healed, then:'),
        h('div.row',
          h('button.small', { disabled: !!c.potionUsed, title: 'From an adjacent ally, once per fight for each character', onclick: () => heal('potion') }, c.potionUsed ? 'Potion used' : 'Potion'),
          h('button.small', { title: 'Restoration Base Tier 4, or a perk that brings them back', onclick: () => heal('deep') }, 'Deep Healing or perk'),
          !c.stabilized ? h('button.small', { onclick: () => V.act(() => Combat.stabilize(cb, c)) }, 'Stabilized') : null));
    }
    return h('div.section.hp-block',
      h('div.hp-big', String(c.hp), h('span.muted', ' / ' + c.maxHp + ' HP')),
      h('div.hp-bar', h('span', { style: 'width:' + pct * 100 + '%', class: pct <= 0.25 ? 'low' : '' })),
      h('div.row', amount,
        h('button', { onclick: hit }, enemy ? 'Hit' : 'Damage'),
        downed ? null : h('button.ghost', { onclick: () => heal() }, 'Heal')),
      options,
      c.armorCond != null ? h('label.inline.small', { title: 'At 0 its armor breaks and counts for nothing. A critical hit costs it 1.' }, 'Worn armor Condition',
        h('input.tiny-num', { type: 'number', min: 0, value: c.armorCond, onchange: e => V.act(() => {
          c.armorCond = Math.max(0, parseInt(e.target.value, 10) || 0);
          Combat.log(cb, c.name + (c.armorCond ? "'s armor is at " + c.armorCond + ' Condition.' : "'s armor breaks."));
        }) }), h('span.muted', '/ ' + c.armorCondMax + (c.armorCond ? '' : ' · broken'))) : null,
      status);
  }

  // ---- NPC details ----

  function npcStats(c, npc) {
    // What stacks take off a stat (Paralysis).
    const lost = k => Object.entries(PrimordiumCombat.STAT_LOSS).reduce((t, [type, stats]) => t + (stats.includes(k) && c.stacks[type] ? c.stacks[type].n : 0), 0);
    return h('div.section',
      h('div.stat-chips',
        h('span.chip', 'Armor ', h('strong', String(Combat.armorOf(c)))),
        h('span.chip', 'Move ', h('strong', Combat.movement(c) + 'M')),
        GameData.STATS.map(k => {
          return h('span.chip', { title: GameData.STAT_NAMES[k] }, k + ' ', h('strong' + (lost(k) ? '.bad' : ''), String((c.stats[k] || 0) - lost(k))));
        })),
      npc.attributes && npc.attributes !== 'None' ? h('p.small.muted', npc.attributes) : null,
      npc.humanoid ? h('p.small.muted', npc.combatSkill) : null);
  }

  function stacksSection(cb, c, isActive) {
    const types = Object.keys(c.stacks);
    const effects = Combat.stackEffects(c, cb);
    const pick = h('select.small', { 'aria-label': 'Stack type' }, Combat.STACK_TYPES.map(t => h('option', { value: t }, t)));
    return h('div.section',
      h('div.card-head', h('h3', 'Stacks'),
        h('div.row.tight', pick, h('button.small', { onclick: () => V.act(() => Combat.addStacks(c, pick.value, 1)) }, '+ Add'))),
      isActive && types.length ? h('p.reminder', 'Start of turn: roll recovery for each stack.') : null,
      types.map(type => {
        const s = c.stacks[type];
        return h('div.stack-row',
          h('span' + (Combat.DAMAGING_STACKS.includes(type) ? '.dmg' : ''), type),
          h('button.icon.tiny', { title: 'One fewer', onclick: () => V.act(() => Combat.addStacks(c, type, -1)) }, '−'),
          h('strong', String(s.n)),
          h('button.icon.tiny', { title: 'One more', onclick: () => V.act(() => Combat.addStacks(c, type, 1)) }, '+'),
          h('button.ghost.small', {
            title: 'Roll a D4; a 1 never recovers',
            onclick: () => V.act(() => {
              const r = Combat.recover(c, type);
              const text = c.name + ' ' + type + ': rolled ' + r.roll + ' (needs ' + r.target + '+), ' +
                (r.success ? 'loses ' + r.lost + (r.left ? ', ' + r.left + ' left' : ', cleared') : 'no recovery') + '.';
              Combat.log(cb, text);
              toast(text, r.success ? 'good' : '');
            })
          }, 'Recover (' + s.target + '+)'));
      }),
      effects.map(e => h('p.small' + (e.severe ? '.bad' : ''), e.text,
        e.check ? h('button.ghost.small', {
          onclick: () => {
            const n = c.stacks[e.check].n;
            const d = Combat.die(10);
            toast(c.name + ': Knowledge check needs ' + (d + n) + '+ (D10 ' + d + ' + ' + n + ').');
          }
        }, 'Roll target') : null)));
  }

  // Boss Resolve: on the Boss's turn, end one condition, or act despite being frozen solid or paralyzed.
  function resolveSection(cb, c) {
    const options = Combat.resolveOptions(cb, c);
    if (!options.length) return null;
    return h('div.section.resolve',
      h('h3', 'Boss Resolve'),
      h('p.small.muted', 'At the start of its turn a Boss may end one condition or control effect on itself. Stacks stay.'),
      h('div.chips', options.map(o => h('button.toggle', {
        onclick: () => V.act(() => Combat.useResolve(cb, c, o))
      }, 'End ' + o.name.toLowerCase()))));
  }

  function effectsSection(cb, c) {
    const text = h('input', { placeholder: 'Other effect', 'aria-label': 'Effect' });
    const phases = h('input.tiny-num', { type: 'number', min: 1, placeholder: '∞', title: 'Phases (blank = until removed)' });
    const add = () => text.value.trim() && V.act(() => {
      c.effects.push({ text: text.value.trim(), phases: phases.value ? Math.max(1, parseInt(phases.value, 10)) : null });
    });
    text.addEventListener('keydown', e => { if (e.key === 'Enter') add(); });
    return h('div.section',
      h('h3', 'Conditions and effects'),
      h('div.chips',
        Combat.CONDITIONS.map(name => {
          const on = c.conditions.includes(name);
          return h('button.toggle' + (on ? '.on' : ''), {
            onclick: () => V.act(() => { c.conditions = on ? c.conditions.filter(x => x !== name) : c.conditions.concat(name); })
          }, name);
        }),
        c.effects.map((e, i) => h('span.toggle.on.effect',
          e.text + (e.phases == null ? '' : ' (' + e.phases + ')'),
          h('button.icon.ghost.tiny', { title: 'Remove', onclick: () => V.act(() => { c.effects.splice(i, 1); }) }, '×')))),
      h('div.row.tight', text, phases, h('button.small', { onclick: add }, 'Add')),
      c.conditions.includes('Disoriented') ? h('p.small.muted', 'Disoriented: the tactics roll drops one rarity; with Basic tactics it can not use abilities.') : null,
      c.conditions.includes('Held') ? h('p.small.muted', 'Held: can fight, but can not move, dodge, block, or use channeled abilities. One Strength contest each phase to break free, at no action.') : null,
      c.conditions.includes('Stunned') ? h('p.small.muted', 'Stunned: can not act.') : null);
  }

  Object.assign(CombatScreen, { drawRight });
})();
