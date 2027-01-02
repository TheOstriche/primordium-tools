// Character sheet screens: the character list, and a character's three tabs. Each view returns HTML;
// charView() puts the open tab on the page. Gameplay holds what is used during a session, in this order: HP, stats,
// warnings, dice, cards and card assignment, effects, abilities, rests, then belongings (equipped, marks, inventory) and notes.
"use strict";

/* ---------- the character list ---------- */
// Whether a character can be shown: brings it up to date and builds all of its tabs without putting them on the page.
// One that can not stays out of the way (and out of an import), so it never stops the others from opening.
function canOpen(c) {
  const was = current;
  try { current = upgrade(c); const T = totals(c); Object.values(views).forEach(v => v(T)); return true; }
  catch (e) { console.error(e); return false; }
  finally { current = was; }
}
function listView() {
  keepTyping();
  current = null; making = null;
  $('#tabs').hidden = true; $('#backBtn').hidden = true; $('#title').textContent = 'Primordium';
  const chars = Object.values(db).sort((a, b) => (a.name || '').localeCompare(b.name || ''));
  const row = c => `<div class="charline">
    ${editList ? `<button class="del" data-delchar="${c.id}" aria-label="Delete ${esc(c.name)}">Delete</button>` : ''}
    ${!canOpen(c) ? `<div class="charrow"><b>${esc(c.name || 'Unnamed')}</b><span>Damaged, so it can not be opened. It is still saved and included in your backups.</span></div>`
      : `<button class="charrow" data-open="${c.id}"><b>${esc(c.name || 'Unnamed')}</b><span>Level ${esc(c.level)} ${esc(c.race || '')}</span><span class="hp">${esc(c.hpCur)} / ${totals(c).maxhp} HP</span></button>`}
  </div>`;
  const draft = loadDraft();
  $('#view').innerHTML = `<section class="list">
    ${chars.length ? `<div class="listbar"><h2>Characters</h2><button class="link" data-act="editlist">${editList ? 'Done' : 'Edit'}</button></div>${chars.map(row).join('')}`
      : `<p class="empty">No characters yet. Create one to start tracking HP, stacks, gear, and skills at the table.</p>`}
    ${draft ? `<div class="rec draft"><div><b>${esc(draft.name || (draft.race ? `Unfinished ${draft.race}` : 'Unfinished character'))}</b><small>Not finished yet. Saved on this phone.</small></div>
      <button class="btn small" data-act="resumechar">Continue</button><button class="x" data-act="dropdraft" aria-label="Discard the unfinished character">×</button></div>` : ''}
    <button class="btn ${draft ? 'ghost' : ''}" data-act="newchar">Create a character</button>
  </section>`;
}

/* ---------- a character ---------- */
const TABS = [['gameplay', 'Gameplay'], ['sheet', 'Sheet'], ['abilities', 'Abilities']];
// What is typed in the "add an item" and "add a note" forms but not added yet (fields marked data-keep), for each
// character: a redraw, such as a change of HP, must not lose it. Cleared when the form is sent (app.js).
const typing = {};
function keepTyping() {
  if (current) document.querySelectorAll('#view [data-keep]').forEach(el => { (typing[current.id] ??= {})[el.id] = el.value; });
}

// Draw a character's tab, keeping the scroll position when it is the same tab being redrawn.
function charView(id, t = tab) {
  const y = current && current.id === id && t === tab ? window.scrollY : 0;
  keepTyping();
  current = upgrade(db[id]);
  tab = t;
  $('#backBtn').hidden = false;
  $('#tabs').hidden = false;
  $('#tabs').innerHTML = TABS.map(([k, l]) => `<button data-tab="${k}" class="${k === tab ? 'on' : ''}">${l}</button>`).join('');
  $('#view').innerHTML = views[tab](totals(current));
  for (const [k, v] of Object.entries(typing[id] || {})) { const el = document.getElementById(k); if (el) el.value = v; }
  $('#title').textContent = current.name || 'Unnamed';
  window.scrollTo(0, y);
}
const rerender = () => { save(); charView(current.id); };

const views = {
  gameplay: T => [featureBar(), heroHTML(T), statsHTML(T), alertsHTML(T), folded.has('dice') ? '' : diceHTML(T),
    folded.has('cards') ? '' : cardsHTML(), assignmentHTML(), effectsHTML(), abilitiesHTML(), restActionsHTML(),
    equippedHTML(T), marksHTML(), packHTML(T), noteListHTML()].join(''),
  sheet: sheetTab,
  abilities: abilitiesTab
};

/* ---------- Gameplay: the switches at the top, HP, stats ---------- */
const switchHTML = (label, on, attrs, cls = '') => `<div class="switchline"><span>${label}</span>
  <button class="switch ${cls} ${on ? 'on' : ''}" ${attrs} role="switch" aria-checked="${on}" aria-label="${label}"><i></i></button></div>`;
// What this session uses. A feature switched off is not drawn at all (folded, in store.js).
const featureBar = () => `<div class="features">${[['dice', 'Dice'], ['cards', 'Cards']].map(([k, l]) => switchHTML(l, !folded.has(k), `data-fold="${k}"`)).join('')}</div>`;

// HP, temporary HP, the death clock, armor, movement, initiative.
function heroHTML(T) {
  const S = T.live, pct = Math.max(0, Math.min(100, Math.round(100 * n(current.hpCur) / Math.max(1, T.maxhp))));
  const hp = `<div class="hpline"><button class="big" data-hp="-1" aria-label="Lose 1 HP">−</button>
        <div class="hpnum"><input type="number" inputmode="numeric" data-p="hpCur" value="${esc(current.hpCur)}" aria-label="Current HP"><small>of ${T.maxhp} HP</small></div>
        <button class="big" data-hp="1" aria-label="Gain 1 HP">+</button></div>`;
  const clock = Array.from({ length: Fight.DEATH_CLOCK }, (_, i) => i + 1).map(i => `<button class="pip ${current.death >= i ? 'on' : ''}" data-death="${i}" aria-label="Death clock phase ${i}">${i}</button>`).join('');
  const tog = (key, label) => `<button class="tog ${current[key] ? 'on' : ''}" data-down="${key}" aria-pressed="${!!current[key]}">${label}</button>`;
  const down = n(current.hpCur) <= 0 ? `<div class="downed"><div class="row2">${tog('stable', 'Stabilized')}${tog('potionUsed', 'Potion used')}</div>
    <p class="note">You are downed and can not act. Mark a phase when each phase ends and for each hit. If you are hit while stabilized, turn Stabilized off: the clock goes on with the phases that were left. A potion from an adjacent ally can bring you back once per fight. Healing starts from 0 HP.</p></div>` : '';
  return `<section class="hero">${hp}
    <div class="bar"><i style="width:${pct}%"></i></div>
    <div class="row2">${field('Temporary HP', 'hpTemp', { num: 1 })}<div class="clockwrap"><span>Death clock</span><div class="clock">${clock}</div></div></div>${down}
    <div class="row3">${stat('Armor', T.armor)}${stat('Movement', Core.movement(S.SPD) + 'M')}${stat('Initiative', 'D10 ' + (S.PER >= 0 ? '+ ' : '- ') + Math.abs(S.PER))}</div>
  </section>`;
}

// The six stats, each with −/+ for a temporary change.
function statsHTML(T) {
  const S = T.live;
  const tile = s => {
    const cls = S[s] !== T.st[s] ? 'temp' : T.st[s] !== n(current.stats[s]) ? 'boosted' : '';
    return `<div class="stat ${cls}"><span>${STATN[s]}</span><b>${S[s]}</b>
      <div class="adj">
        <button data-tmp="${s}" data-by="-1" aria-label="Temporarily lower ${STATN[s]}">−</button><small>${S[s] !== T.st[s] ? 'temp' : ''}</small>
        <button data-tmp="${s}" data-by="1" aria-label="Temporarily raise ${STATN[s]}">+</button></div></div>`;
  };
  return `<section><h2>Stats</h2><div class="statgrid">${STATS.map(tile).join('')}</div>
    <p class="note">Changes here are temporary and clear when combat ends.</p></section>`;
}

const alertsHTML = T => T.notes.length ? `<section class="alerts">${T.notes.map(x => `<p>${esc(x)}</p>`).join('')}</section>` : '';

// The heading of a section that folds away with a tap (folded, in store.js).
const foldHead = (name, title, note = '') => `<h2 class="foldhead"><button data-fold="${name}" aria-expanded="${!folded.has(name)}"><span>${title}</span>${note ? `<small>${note}</small>` : ''}</button></h2>`;

// The dice tray (same buttons as the Codex: ../shared/dice.js) and the quick rolls with this character's stats.
function diceHTML(T) {
  const S = T.live, sg = v => (v >= 0 ? '+ ' : '- ') + Math.abs(v), ex = DICE.poolExpr(tray.pool, tray.mod);
  return `<section class="dice"><h2>Dice</h2>
    <div class="tray compact">${DICE.FACES.map(f => DICE.trayButton(f, tray.pool.filter(x => x === f).length)).join('')}</div>
    <div class="pool"><code>${ex ? esc(ex) : 'Tap dice to build a roll'}</code>
      <div class="mini"><button data-mod="-1" aria-label="Minus one">−1</button><button data-mod="1" aria-label="Plus one">+1</button></div></div>
    <div class="row2"><button class="btn" data-act="trroll" ${ex ? '' : 'disabled'}>Roll${ex ? ' ' + esc(ex) : ''}</button><button class="btn ghost" data-act="trclear">Clear</button></div>
    <div class="quickrolls">
      <button class="tog" data-qroll="init">Initiative D10 ${sg(S.PER)}</button><button class="tog" data-qroll="speed">Speed roll D10 ${sg(S.SPD)}</button>
      <button class="tog" data-qroll="ooc">Out of combat D10</button></div>
    <p class="note">Contest: D10 + stat. Ties go to the defender.</p>
    <div class="contest">${STATS.map(k => `<button class="tog" data-qroll="stat" data-stat="${k}">${k} ${sg(S[k])}</button>`).join('')}</div>
    ${tray.rolls.length ? `<ol class="rolls">${tray.rolls.map(r => `<li><span><b>${esc(r.label)}</b><small>${esc(r.parts)}${r.extra ? ' · ' + esc(r.extra) : ''}</small></span><output>${r.total}</output></li>`).join('')}</ol>` : ''}
  </section>`;
}

// The tactical deck, built from this character's Tactics (../shared/tactics-deck.js). The Combat switch brings out the
// hand; a Measured Breather also shows it, to choose the cards to keep.
function cardsHTML() {
  const combat = current.mode === 'combat', b = deckBuild(current);
  return `<section class="deck"><div class="listbar"><h2>Cards</h2>${switchHTML('Combat', combat, 'data-act="mode"', 'fight')}</div>
    ${combat || (current.deck && current.deck.pick) ? DK.render(deckState(current, b), b) : '<p class="note">Turn on Combat when a fight starts to draw your hand.</p>'}</section>`;
}
// Which cards pay for which rarity, and the choices Tactics gives. Also for players using real cards, so it does not
// depend on the Cards switch.
function assignmentHTML() {
  const head = foldHead('assignment', 'Card assignment', 'Tactics ' + esc(DK.levelLabel(tacLevel(current))));
  if (folded.has('assignment')) return `<section>${head}</section>`;
  const b = deckBuild(current);
  return `<section>${head}
    ${RAR.filter(r => b.counts[r]).map(r => `<div class="maprow r-${r}"><b>${b.counts[r]}</b><span>${r}</span><small>${esc(b.mapping[r])}</small></div>`).join('')}
    ${b.f.wild ? `<p class="note">Jokers are wild: each counts as any rarity up to ${b.f.wildCap}.</p>` : ''}
    ${b.steps.map(st => `<label class="field"><span>${esc(st.perk)}: ${esc(st.label)}</span><select data-promo="${esc(st.key)}">${st.options.map(o => `<option value="${esc(o.v)}" ${o.v === st.value ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}</select></label>`).join('')}
    ${b.needsSuit ? select('Suit Mastery suit', 'suit', ['Spades', 'Hearts', 'Diamonds', 'Clubs'], 'Choose a suit') : ''}
    <p class="note">Suit riders: ${esc(ridersText(current, b))}</p></section>`;
}

const CAT_NAMES = { stack: 'Stack', resource: 'Resource', condition: 'Condition', stat: 'Stat effect' };
const shardLine = (c, a) => {
  const room = shardRoom(c);
  return n(a.count) > room ? `Room for ${room}: ${n(a.count) - room} more than you can hold` : `Room for ${room}`;
};
function effectsHTML() {
  const counted = a => a.cat === 'stack' || a.cat === 'resource';
  const row = a => {
    const what = CAT_NAMES[a.cat] + (a.cat === 'stat' ? ` · ${n(a.amount) > 0 ? '+' : ''}${n(a.amount)} ${STATN[a.stat]}` : '')
      + (a.cat === 'condition' && a.stat ? ` · −${Math.abs(n(a.amount))} ${STATN[a.stat]}` : '') + (a.source ? ' · ' + a.source : '');
    const controls = (a.cat === 'stack' ? `<button class="btn small rec-btn" data-recover="${a.id}" aria-label="Recovery roll for ${esc(a.type)}">Recover</button>` : '')
        + (counted(a) ? `<div class="mini"><button data-aug="${a.id}" data-by="-1" aria-label="Lower ${esc(a.type)}">−</button><output>${n(a.count)}</output><button data-aug="${a.id}" data-by="1" aria-label="Raise ${esc(a.type)}">+</button></div>` : '')
        + `<button class="x" data-rmaug="${a.id}" aria-label="Remove ${esc(a.type)}">×</button>`;
    return `<div class="rec ${a.cat === 'stack' ? 'stackrec' : ''}"><div><b>${esc(a.type)}</b><small>${esc(what)}</small>
      ${a.cat === 'stack' ? `<small class="need">${stackLine(current, a)}</small>` : ''}${isShards(a) ? `<small class="need">${shardLine(current, a)}</small>` : ''}</div>${controls}</div>`;
  };
  return `<section><div class="listbar"><h2>Effects</h2><button class="btn small" data-act="addaug">+ Add</button></div>
    ${current.aug.length ? current.aug.map(row).join('') : '<p class="note">Stacks, resources, conditions, and temporary stat effects go here.</p>'}
  </section>`;
}

function abilitiesHTML() {
  const ab = usable(current).filter(i => i.kind === 'ability').sort((a, b) => RAR.indexOf(a.rarity) - RAR.indexOf(b.rarity) || a.name.localeCompare(b.name));
  const pk = granted(current).filter(i => i.kind === 'perk');
  const sel = ab.find(a => a.skill + '|' + a.name === current.abilityPick);
  const groups = RAR.map(r => { const l = ab.filter(a => a.rarity === r);
    return l.length ? `<optgroup label="${r}">${l.map(a => `<option value="${esc(a.skill + '|' + a.name)}" ${sel === a ? 'selected' : ''}>${esc(a.name)} · ${esc(a.rarity)}</option>`).join('')}</optgroup>` : ''; }).join('');
  return `<section><h2>Abilities</h2>
    <label class="field"><span>Choose an ability</span><select id="abilityPick"><option value="">Select to see its details</option>${groups}</select></label>
    ${sel ? `<div class="card"><b>${esc(sel.name)}</b><small>${esc(sel.skill)} · ${esc(sel.type)} · ${esc(sel.rarity)}</small><p><i>${esc(sel.desc)}</i></p><p>${esc(sel.usage)}</p>${bonusLine(sel)}</div>` : ''}
    <details class="perks" data-group="perks" ${openGroups.has('perks') ? 'open' : ''}><summary><h3>Perks (${pk.length})</h3></summary>${pk.map(detail).join('') || '<p class="note">No perks yet.</p>'}</details>
  </section>`;
}
const restActionsHTML = () => `<section class="actions">
  <button class="btn ghost" data-act="endcombat">End combat</button>
  <button class="btn ghost" data-act="breather" ${current.breather ? 'disabled' : ''}>${current.breather ? 'Breather used today' : 'Take a breather'}</button>
  <button class="btn" data-act="rest">Full rest</button>
  <p class="note">End combat clears resources, conditions, and temporary stat effects. A breather restores 25% of max HP and clears stacks once per day. A full rest restores everything.</p>
</section>`;

/* ---------- Gameplay: equipped, marks, inventory, notes ---------- */
// The Damage bonus with one weapon or magic, ready to hand out after a roll. off: the weapon in the off hand, which
// only off-hand (Quick) abilities use.
function bonusHTML(r, name = '', off = false) {
  const by = Object.entries(Core.RARITY_BONUS).filter(([, m]) => m !== 1), chip = (cls, label, v) => `<span class="${cls}">${label} <b>+${v}</b></span>`;
  const temp = r.temp ? `<small class="need">Right now: ${Core.signed(r.temp)} temporary, added once after the rest.</small>` : '';
  if (off) return `<div class="dmg"><div class="dmghead"><small>Damage bonus, off-hand abilities</small><strong>+${Core.abilityBonus(r.off, { type: 'Quick' })}</strong></div>${temp}</div>`;
  const parts = [r.statKey ? `${STATN[r.statKey]} ${r.stat}` : '', `Tier ${r.tier}`, r.path ? `path ${r.path}` : '', r.always ? `other ${r.always}` : ''].filter(Boolean).join(' + ');
  return `<div class="dmg"><div class="dmghead">${name ? `<b>${esc(name)}</b>` : `<small>Damage bonus: ${parts}</small>`}<strong>+${Core.abilityBonus(r.total, {})}</strong></div>
    ${name ? `<small>${parts}</small>` : ''}
    <div class="dmgrar">${by.map(([k]) => chip('r-' + k, k, Core.abilityBonus(r.total, { rarity: k }))).join('')}${chip('', 'Quick or perk', Core.abilityBonus(r.total, { kind: 'perk' }))}</div>${temp}</div>`;
}
const itemCard = (i, info, more = '') => `<div class="rec item ${i.equipped ? 'equipped' : ''}"><div><b>${esc(i.name)}${n(i.qty) > 1 ? ' ×' + n(i.qty) : ''}</b><small>${info}</small></div>
    <div class="itembtns"><button class="link" data-equip="${i.id}">${i.equipped ? 'Unequip' : 'Equip'}</button><button class="link" data-edititem="${i.id}">Edit</button>
      <button class="x" data-rmitem="${i.id}" aria-label="Remove ${esc(i.name)}">×</button></div>${more}</div>`;
// What is worn and held, each weapon with its Damage bonus. Magic is listed by skill, since one focus serves them all
// and magic needs none.
function equippedHTML(T) {
  const eq = current.items.filter(i => i.equipped), rows = damageRows(current, T);
  const info = i => (i.kind === 'weapon'
    ? [i.wtype || 'Weapon', i.hand === 'off' ? 'Off hand' : '', i.material, `Tier ${n(i.tier)}`, n(i.ap) ? `${n(i.ap)}AP` : '']
    : [i.slot || 'Armor', `${i.slot === 'Shield' ? '' : (i.weight || '') + ' '}${i.material || ''}`.trim(), `Tier ${n(i.tier)}${i.slot === 'Shield' ? ' (adds to blocks)' : ''}`, i.slot === 'Shield' ? '' : `${n(i.armor)} armor`])
    .concat(i.cond !== '' && i.cond != null ? `Condition ${i.cond}` : '', i.special || '').filter(Boolean).map(esc).join(' · ');
  const isMagic = r => SK[r.skill].group === 'Mental';
  const rowFor = i => rows.find(r => !isMagic(r) && (r.skill === 'Shield' ? i.slot === 'Shield' : i.kind === 'weapon' && i.wtype === r.skill));
  // Two weapons of one kind: the main hand's has the full bonus (the best one, if neither is marked), the off hand's its own.
  const card = i => {
    const r = rowFor(i), same = r ? eq.filter(x => rowFor(x) === r) : [], main = same.filter(x => x.hand !== 'off');
    const first = list => list.reduce((a, x) => n(x.tier) > n(a.tier) ? x : a);
    const off = main.length > 0 && i.hand === 'off';
    return itemCard(i, info(i), r && (off || first(main.length ? main : same) === i) ? bonusHTML(r, '', off) : '');
  };
  const magic = rows.filter(isMagic);
  return `<section><h2>Equipped</h2>${eq.length ? eq.map(card).join('') : '<p class="note">Nothing equipped. Equip an item from your inventory below.</p>'}
    ${magic.length ? `<h3>Magic Damage bonus</h3>${magic.some(r => !r.held) ? '<p class="note">Equip a Magic focus for its tier to count.</p>' : ''}${magic.map(r => bonusHTML(r, r.skill)).join('')}` : ''}
    ${magic.length || eq.some(rowFor) ? '<p class="note">Roll your strikes, then hand the Damage bonus out among them: all on one, or split. Armor comes off each strike. Add temporary bonuses once.</p>' : ''}</section>`;
}
const marksHTML = () => `<section>${field('Marks', 'marks', { num: 1 })}</section>`;
function packHTML(T) {
  const pack = current.items.filter(i => !i.equipped);
  return `<section><div class="listbar"><h2>Inventory</h2><span class="${T.carried > T.liveCarry ? 'warn' : 'note'}">${T.carried} of ${T.liveCarry} items</span></div>
    ${pack.length ? pack.map(i => itemCard(i, esc(i.desc || ''))).join('') : '<p class="note">Your pack is empty.</p>'}
    <form id="itemForm" class="additem"><input id="itemName" data-keep placeholder="Item name" aria-label="Item name" required><input id="itemDesc" data-keep placeholder="Description (optional)" aria-label="Description">
      <div class="row2"><input id="itemQty" data-keep type="number" inputmode="numeric" min="1" value="1" aria-label="Quantity"><button class="btn">Add item</button></div></form>
    <p class="note">Carrying more than your limit applies −2 Speed automatically.</p></section>`;
}
// Notes: a list of titles that open to show their text.
function noteListHTML() {
  const row = x => `<details class="item jot" data-group="note:${x.id}" ${openGroups.has('note:' + x.id) ? 'open' : ''}><summary><b>${esc(x.title)}</b></summary>
    ${x.text ? `<p>${esc(x.text)}</p>` : '<p class="note">No text yet.</p>'}
    <div class="itembtns"><button class="link" data-editnote="${x.id}">Edit</button><button class="link" data-rmnote="${x.id}" aria-label="Remove ${esc(x.title)}">Remove</button></div></details>`;
  return `<section><h2>Notes</h2>${current.noteList.map(row).join('') || '<p class="note">No notes yet.</p>'}
    <form id="noteForm" class="additem"><input id="noteTitle" data-keep placeholder="Note title" aria-label="Note title" required><textarea id="noteText" data-keep rows="3" placeholder="What to remember (optional)" aria-label="Note text"></textarea>
      <button class="btn">Add note</button></form></section>`;
}

/* ---------- Sheet tab ---------- */
const GUIDE_TRAITS = window.PRIMORDIUM_GUIDE.traitSections;   // ../shared/guide-data.js
// The race: how its people look and where they come from (the guide's words, ../shared/guide-data.js), then its attributes.
function raceHTML(race) {
  const L = window.PRIMORDIUM_GUIDE.raceLore[current.race] || {};
  const facts = [...Object.entries(L.appearance || {}), ['Home', L.country], ['Known as', L.roles], ['Deity', L.deity]].filter(([, v]) => v);
  return `<div class="racebox"><b>${esc(current.race)}</b>${L.common ? ` <small>${esc(L.common)}</small>` : ''}
    ${L.desc ? `<p>${esc(L.desc)}</p>` : ''}
    <dl class="facts">${facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
    <h3>Special attributes</h3><ul>${race.traits.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
}
function sheetTab(T) {
  const race = D.races[current.race];
  const traitCost = current.traits.reduce((a, t) => a + n(t.cost), 0);
  const trinBonus = [['SPD', 'Speed'], ['PER', 'Perception'], ['SPE', 'Speech'], ['HP', '+5 HP']];
  const baseStat = s => `<div class="stat ${T.st[s] !== n(current.stats[s]) ? 'boosted' : ''}"><span>${STATN[s]}</span><b>${T.st[s]}</b>
    <div class="adj"><button data-s="stats.${s}" data-by="-1" aria-label="Lower base ${STATN[s]}">−</button><small>base ${n(current.stats[s])}</small><button data-s="stats.${s}" data-by="1" aria-label="Raise base ${STATN[s]}">+</button></div></div>`;
  return `
  <section><h2>Character</h2>
    <div class="row2">${field('Name', 'name')}${select('Race', 'race', Object.keys(D.races), 'Choose a race')}</div>
    <div class="row3">${field('Level', 'level', { num: 1 })}${field('XP', 'xp', { num: 1 })}${stat('XP for next level', Core.xpToNextLevel(current.level))}</div>
    ${race ? raceHTML(race) : ''}
    ${current.race === 'Trin' ? `<div class="row3">${select('+1 to', 'trin.dmg', [['STR', 'Strength'], ['AGI', 'Agility'], ['KNO', 'Knowledge']], 'Choose')}${select('+1 to', 'trin.a', trinBonus, 'Choose')}${select('+1 to', 'trin.b', trinBonus, 'Choose')}</div>` : ''}
  </section>
  <section><h2>Base stats</h2><div class="statgrid">${STATS.map(baseStat).join('')}</div>
    <p class="note">Large numbers include race choices, traits, and skills.</p></section>
  <section><h2>Health and armor</h2>
    <div class="row3">${field('Base HP (race)', 'hpBase', { num: 1 })}${stat('Skills and traits', '+' + T.hpSkill)}${field('Other HP', 'hpOther', { num: 1 })}</div>
    <div class="row3">${stat('Natural armor', T.natural)}${stat('Worn armor', T.worn)}${field('Other armor', 'armorOther', { num: 1 })}</div>
    <div class="row2">${stat('Max HP', T.maxhp, '25 more every 5th level')}${stat('Total armor', T.armor, 'all three together')}</div>
    ${field('Other Damage bonus (always on, such as an enchantment)', 'dmgOther', { num: 1 })}</section>
  <section><h2>Resistances</h2>${(race?.resist || []).map(r => `<p class="note">${esc(r)} (racial)</p>`).join('')}<textarea data-p="resist" rows="2">${esc(current.resist)}</textarea></section>
  ${sheetSkillsHTML(T)}
  <section><h2>Background traits</h2><p class="note">Chosen at creation and never changed. Total cost: <b class="${traitCost > 2 ? 'warn' : ''}">${traitCost}</b> of 2.</p>
    ${current.traits.map((t, i) => `<div class="rec"><div><b>${esc(t.name)}</b><small>Cost ${esc(t.cost)} · ${esc(t.effect)}</small></div><button class="x" data-del="traits.${i}" aria-label="Remove ${esc(t.name)}">×</button></div>`).join('')}
    ${PrimordiumCharacter.traitProblems(current.traits).map(x => `<p class="note warn">${esc(x)}</p>`).join('')}
    <label class="field"><span>Add a trait</span><select id="traitPick"><option value="">Choose a trait</option>
      ${GUIDE_TRAITS.flatMap(s => s.groups).map(g => `<optgroup label="${g}">${D.traits.filter(t => t.group === g).map(t => `<option value="${esc(t.name)}">${esc(t.name)} (${t.cost})</option>`).join('')}</optgroup>`).join('')}
    </select></label></section>
  <section><button class="btn danger" data-act="delete">Delete this character</button></section>`;
}

/* ---------- Sheet tab: skills ---------- */
function sheetSkillsHTML(T) {
  const left = T.earned - T.spent;
  const stepper = (name, kind, label, value) => `<div class="step"><span>${label}</span>
    <button data-sk="${esc(name)}" data-kind="${kind}" data-by="-1" aria-label="Lower ${esc(label)}">−</button><output>${value}</output>
    <button data-sk="${esc(name)}" data-kind="${kind}" data-by="1" aria-label="Raise ${esc(label)}">+</button></div>`;
  // When the next path tier opens, while the character's level still holds it back.
  const opens = t => t < 4 && t >= Core.maxPathTier(current.level) ? `<p class="note">Path Tier ${t + 1} opens at level ${Core.PATH_TIER_LEVELS[t + 1]}.</p>` : '';
  const skill = d => {
    const s = current.skills[d.name] || {}, total = n(s.base) + n(s.ptier);
    return `<div class="skill"><div class="skhead"><b>${esc(d.name)}</b><small>${total ? `${total} of 8 tiers` : ''}</small></div>
      ${stepper(d.name, 'base', 'Base tier', n(s.base))}
      ${n(s.base) >= 4 ? select('Path', 'skills.' + d.name + '.path', Object.keys(d.paths), 'Choose a path') + (s.path ? stepper(d.name, 'path', s.path + ' tier', n(s.ptier)) + opens(n(s.ptier)) : '') : ''}
    </div>`;
  };
  const group = g => {
    const list = D.skills.filter(s => s.group === g);
    const tiers = list.reduce((a, d) => a + n(current.skills[d.name]?.base) + n(current.skills[d.name]?.ptier), 0);
    return `<details class="group" data-group="${g}" ${openGroups.has(g) ? 'open' : ''}>
      <summary><h3>${g} skills</h3><span>${tiers ? Core.plural(tiers, 'tier') : list.length + ' skills'}</span></summary>${list.map(skill).join('')}</details>`;
  };
  return `<section><h2>Skills</h2><div class="row3">${stat('Points earned', T.earned)}${stat('Spent', T.spent)}<div class="calc"><span>Remaining</span><b class="${left < 0 ? 'warn' : ''}">${left}</b></div></div>
    <p class="note">${T.points.start} at level 1, +1 each level, +1 bonus at every 5th level${T.points.magic ? `, +1 ${esc(current.race)} magic point` : ''}${T.points.fromTraits ? `, +${T.points.fromTraits} from background traits` : ''}.</p>
    ${PrimordiumCharacter.pathProblems(current).map(x => `<p class="note warn">${esc(x)}</p>`).join('')}
    ${['Physical', 'Mental', 'Attribute', 'Other'].map(group).join('')}</section>`;
}

/* ---------- Abilities tab ---------- */
function abilitiesTab() {
  const g = granted(current), ab = g.filter(i => i.kind === 'ability'), pk = g.filter(i => i.kind === 'perk');
  const bySkill = list => { const m = {}; list.forEach(i => (m[i.skill] ??= []).push(i)); return Object.entries(m).map(([k, l]) => `<h3>${esc(k)}</h3>${l.map(detail).join('')}`).join(''); };
  return `
  <section><h2>Abilities from skills</h2>${ab.length ? bySkill(ab) : '<p class="empty">Train a skill on the Sheet tab and its abilities appear here.</p>'}</section>
  <section><h2>Without training</h2><p class="note">Anyone can do these. A weapon you have not trained appears here once it is equipped.</p>${bySkill(PrimordiumCharacter.untrained(current))}</section>
  <section><h2>Perks from skills</h2>${pk.length ? bySkill(pk) : '<p class="empty">Perks from your skills appear here.</p>'}</section>
  <section><h2>Other abilities and perks</h2><p class="note">For anything not from a skill: items, enchantments, or GM rewards.</p>
    ${current.abilities.map((a, i) => `<div class="gear">${field('Name', `abilities.${i}.name`)}${field('Effect', `abilities.${i}.skill`)}<button class="link" data-del="abilities.${i}">Remove</button></div>`).join('')}
    <button class="btn ghost" data-act="addother">Add an entry</button></section>
  <section><h2>Want to know more?</h2><p class="note">This tab lists only what your character can do now. The Codex is the full rules reference: every skill and path with what each tier gives, conditions, items, and how combat works. It opens in a new tab, and your character stays here.</p>
    <a class="btn ghost codexlink" href="../codex/" target="_blank" rel="noopener">Open the Codex</a></section>`;
}
