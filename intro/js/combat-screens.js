// First Session, chapter 3 (how a fight works) and the optional extras. The practice fight itself is in fight.js.
// Screens have the same shape as in screens.js; the rules behind the examples are in rules.js.
"use strict";
const TOK = { hero: '<span class="tok hero">You</span>', wolf: '<span class="tok wolf">Wolf</span>', ally: '<span class="tok ally">Ally</span>' };
// A small grid, 1 square = 1M. cell(x, y) returns { cls, act, inside, label } for a square.
const grid = (cols, rows, cell) => `<div class="grid" style="--cols:${cols};--rows:${rows}">${Array.from({ length: rows * cols }, (_, i) => {
  const x = i % cols, y = Math.floor(i / cols), c = cell(x, y) || {};
  return c.act ? `<button type="button" class="${c.cls || ''}" data-do="${c.act}" data-v="${x},${y}" aria-label="${esc(c.label || `Move to column ${x + 1}, row ${y + 1}`)}">${c.inside || ''}</button>` : `<div class="${c.cls || ''}">${c.inside || ''}</div>`;
}).join('')}</div>`;

/* ---------- 3. fighting ---------- */
const CREW = [['You', 1], ['Ally', 0], ['Ally', 3]];
screen({
  id: 'phases', chapter: 2, title: 'Phases', state: () => ({ rolls: null }),
  view(s) {
    const wolf = Fight.npcInitiative(R.wolf.stats.PER);
    const all = CREW.map(([n, p], i) => ({ n, p, r: s.rolls ? s.rolls[i] : 0, t: s.rolls ? Fight.playerInitiative(s.rolls[i], p) : null, side: i ? 'ally' : 'hero' })).concat({ n: 'Wolf', side: 'wolf', t: wolf, foe: true });
    if (s.rolls) { const key = a => ({ init: a.t, side: a.foe ? 'enemy' : 'player', per: a.p }); all.sort((a, b) => Fight.byInitiative(key(a), key(b))); }
    return `${head('A fight is played in phases', 'In each phase everyone takes one turn, highest initiative first. A phase is about 6 to 10 seconds in the world.')}
      <div class="demo"><p class="ask">Initiative is a D10 plus your Perception. Enemies do not roll.</p>
        <div class="order">${all.map((a, i) => `<div class="${a.side}"><small>${s.rolls ? ['1st', '2nd', '3rd', '4th'][i] : ''}</small><b>${a.n}</b><span class="total">${a.t ?? '?'}</span><small>${a.foe ? 'no roll' : s.rolls ? `${a.r} ${a.p ? signed(a.p) : '+0'}` : `D10 ${a.p ? signed(a.p) : '+0'}`}</small></div>`).join('<i>›</i>')}</div>
        <div class="btns mid">${btn('roll', s.rolls ? 'Roll again' : 'Roll initiative')}</div><p class="note mid">Players win ties.</p></div>
      ${facts([['When everyone has had a turn', 'The phase ends. Burning, bleeding and the like deal their damage, and the next phase begins in the same order.'], ['Ambush', esc(rule('turns', 'Ambush'))]])}`;
  },
  do: { roll(s) { s.rolls = CREW.map(() => roll(Fight.INITIATIVE_DIE)); } }
});
const KINDS = { Move: ['On your turn', () => rule('actions', 'Movement')], Standard: ['On your turn', () => rule('actions', 'Standard')], Quick: ['At any time', () => rule('actions', 'Quick')], Defensive: ['When you are attacked', () => rule('actions', 'Defensive')] };
screen({
  id: 'turn', chapter: 2, title: 'What you can do', state: () => ({ pick: 'Standard' }),
  view: s => `${head('What you can do each phase', 'One move, and one of each kind of ability.')}
    <div class="kinds">${Object.entries(KINDS).map(([k, [when]]) => `<button type="button" data-do="pick" data-v="${k}" aria-pressed="${s.pick === k}"><small>${when}</small><b>${k}</b></button>`).join('')}</div>
    <div class="demo"><div class="timeline"><div class="lane you ${['Move', 'Standard'].includes(s.pick) ? 'lit' : ''}">Your turn</div><div class="lane foe ${s.pick === 'Defensive' ? 'lit' : ''}">An enemy's turn</div><div class="lane ally">An ally's turn</div><div class="lane any ${s.pick === 'Quick' ? 'lit' : ''}">Any moment in the phase</div></div>
      <h3>${s.pick}</h3><p>${esc(KINDS[s.pick][1]())}</p></div>`,
  do: { pick(s, v) { s.pick = v; } }
});
screen({
  id: 'move', chapter: 2, title: 'Moving', state: () => ({ x: 1, y: 2, note: 'You have Speed +1, so you can move 6M.' }),
  view: s => `${head('Moving', 'One square is 1M. You move 5M plus your Speed. Click a square to go there.')}
    <div class="demo">${grid(13, 5, (x, y) => {
      const at = { x, y }, foe = { x: 8, y: 2 };
      if (x === 8 && y === 2) return { inside: TOK.wolf };
      if (x === s.x && y === s.y) return { inside: TOK.hero };
      const cls = R.far(at, foe) <= 1 ? 'melee' : '';
      return R.far(at, s) <= R.hero.move ? { cls: cls + ' reach', act: 'go' } : { cls };
    })}<p class="note mid">${s.note}</p></div>
    ${facts([['Melee range', 'The red squares are next to the Wolf. From there your sword can hit it, and it can bite you.'], ['Walking away', 'Leave an enemy\'s melee range and it may strike you once with a D6. You may do the same to them.'], ['Charge', esc(rule('actions', 'Charge'))]])}`,
  do: { go(s, v) {
    const [x, y] = v.split(',').map(Number), foe = { x: 8, y: 2 }, was = R.far(s, foe) <= 1, now = R.far({ x, y }, foe) <= 1, far = R.far(s, { x, y });
    s.x = x; s.y = y;
    s.note = was && !now ? 'You left its melee range, so the Wolf may strike you once with a D6.' : now ? `You moved ${far}M. You are in melee range: you can hit it, and it can hit you.` : `You moved ${far}M.`;
  } }
});
screen({
  id: 'cards', chapter: 2, title: 'Your cards', state: () => { const b = Deck.build({ base: 0 }); return { b, d: Deck.newState(b) }; },
  view: s => `${head('Your cards', 'You pay for abilities with cards from your own deck. Stronger abilities need rarer cards.')}
    <div class="two deckside"><div class="demo deck">${Deck.render(s.d, s.b)}</div>
      <div><table class="rarities">${Core.RARITIES.slice(0, 6).map(r => `<tr><td>${card(r)}</td><td>${esc(s.b.mapping[r])}</td><td class="n">${s.b.counts[r]}</td></tr>`).join('')}</table>
        <ul class="plainlist"><li>${esc(rule('cards', 'Hand'))}</li><li><b>Pairs:</b> two cards of the same rarity play as one card a rarity higher. That is how you reach Mythic.</li><li><b>Re-Evaluate:</b> use your Standard action to swap 1 to 3 cards.</li><li>Out of cards? Basic abilities still work.</li></ul></div></div>`
});
screen({
  id: 'damage', chapter: 2, title: 'Dealing damage', state: () => ({ list: null, armor: 1 }),
  view(s) {
    const b = R.hero.bonus.total, l = s.list, left = l ? R.left(l, b) : b, out = l && R.dealt(l, s.armor);
    return `${head('Dealing damage', 'In melee there is no roll to hit. Roll the ability\'s dice, then hand out your <b>Damage bonus</b>.')}
      <div class="demo"><div class="sum small">${plus(signed(R.hero.stats.AGI), 'Agility')}<i>+</i>${plus('0', 'weapon tier')}<i>+</i>${plus('0', 'path tier')}<i>=</i>${plus(signed(b), 'Damage bonus')}</div>
        <p class="ask"><b>Basic Sword Attack:</b> ${esc(R.ABILITIES.basic.usage)}</p>
        <div class="strikes">${(l || [{}, {}]).map((x, i) => strikeHTML(x, i, l ? out[i] : null, s.armor, s.fresh, left)).join('')}</div>
                <p class="note mid" role="status">${!l ? 'Two strikes, so two dice.' : left ? `Click a strike to give it a point of your bonus. ${Core.plural(left, 'point')} left.` : `That deals <b>${R.sum(out)} damage</b>.`}</p>
        <div class="btns mid row">${btn('roll', l ? 'Roll again' : 'Roll the attack')}${choices('armor', [[0, 'No armor'], [1, '1 armor'], [2, '2 armor'], [3, '3 armor']], s.armor)}</div></div>
      ${facts([['Armor', 'Comes off every strike, so one big strike beats many small ones against heavy armor.'], ['A 1 on the die', 'That strike fails. It deals nothing and can not be given any bonus.'], ['Your bonus', 'Your stat, your weapon\'s tier and your path tier. Your phone adds it up for you.']])}`;
  },
  do: { roll(s) { s.list = R.strikes(2, 6, roll); s.fresh = true; }, give(s, v) { if (s.list) R.give(s.list, +v, R.hero.bonus.total); }, armor(s, v) { s.armor = +v; } }
});
// One strike: its die, the bonus given to it, the armor taken off, and what is left. Clicking it gives a point.
function strikeHTML(x, i, deals, armor, fresh, left) {
  return `<button type="button" class="strike ${x.failed ? 'failed' : ''}" data-do="give" data-v="${i}" ${x.r && !x.failed && left ? '' : 'disabled'} aria-label="Strike ${i + 1}${x.r ? `, rolled ${x.r}` : ''}">
    ${die(x.sides || 6, x.r, { fresh })}${x.r ? (x.failed ? '<span class="fail">Failed</span>' : `<i>+</i>${plus(String(x.add), 'bonus')}<i>−</i>${plus(String(armor), 'armor')}<i>=</i><span class="total">${deals}</span>`) : ''}</button>`;
}
screen({
  id: 'rarity', chapter: 2, title: 'Rarer hits harder', state: () => ({ r: 'Rare', half: false }),
  view(s) {
    const base = 6, m = Core.RARITY_BONUS[s.r], n = Core.abilityBonus(base, { kind: 'ability', rarity: s.r, type: s.half ? 'Quick' : 'Standard' });
    return `${head('Rarer abilities hit harder', 'The rarity of the ability multiplies your Damage bonus.')}
      <div class="demo"><p class="ask">Say your Damage bonus has grown to +${base}. Pick a rarity.</p>
        <div class="raritybar">${Core.RARITIES.map(r => `<button type="button" class="r-${r}" data-do="r" data-v="${r}" aria-pressed="${s.r === r}"><i style="height:${Core.RARITY_BONUS[r] * 25}%"></i><b>×${Core.RARITY_BONUS[r]}</b><small>${r}</small></button>`).join('')}</div>
        <div class="sum small">${plus('+' + base, 'Damage bonus')}<i>×</i>${plus(String(m), s.r)}${s.half ? `<i>×</i>${plus('½', 'Quick or Defensive')}` : ''}<i>=</i><span class="total">+${n}</span></div>
        <div class="btns mid">${btn('half', s.half ? 'Make it a Standard ability' : 'Make it Quick or Defensive', { ghost: true })}</div></div>
      <p class="note">It goes by the ability's own rarity. Paying with a rarer card than you need does not add damage.</p>`;
  },
  do: { r(s, v) { s.r = v; }, half(s) { s.half = !s.half; } }
});
const defendLine = r => r.how === 'dodge' ? (r.dodged ? `You rolled ${r.myTotal}, the Wolf ${r.theirTotal}. You dodge it completely.` : `You rolled ${r.myTotal}, the Wolf ${r.theirTotal}. The dodge fails, so it deals half again as much.`)
  : r.how === 'block' ? (r.failed ? 'You rolled a 1. The block fails.' : `Your shield blocks up to ${r.block}.`) : 'You take the hit.';
screen({
  id: 'defend', chapter: 2, title: 'Defending', state: () => ({ res: null }),
  view(s) {
    const r = s.res;
    return `${head('When you are attacked', 'Once per phase you can use a Defensive ability. Say so when you are told you are the target, before anything is rolled.')}
      <div class="demo"><p class="ask">The Wolf is going to bite you, for a <b>D10</b>. You have ${R.hero.armor} armor. What do you do?</p>
        <div class="btns mid">${btn('go', 'Dodge', { v: 'dodge' })}${btn('go', 'Block with a shield', { v: 'block' })}${btn('go', 'Take the hit', { v: 'take', ghost: true })}</div>
        <div class="sum">${r ? `${die(10, r.roll, { fresh: s.fresh, cls: 'foe' })}<i>−</i>${plus(String(r.armor), 'armor')}${r.how === 'block' ? `<i>−</i>${die(12, r.block, { fresh: s.fresh })}` : ''}${r.how === 'dodge' ? `<i>×</i>${r.dodged ? plus('0', 'dodged') : plus('1.5', 'failed dodge')}` : ''}<i>=</i><span class="total">${r.total}</span>` : '<span class="wait">Choose one to see what happens.</span>'}</div>
        <p class="note mid" role="status">${r ? `${defendLine(r)} You take <b>${r.total} damage</b>.` : '&nbsp;'}</p></div>
      ${facts([['Dodge', 'You and the attacker each roll a D10 plus Agility. Beat them and nothing hits you. Fail and it hurts more.'], ['Block', 'With training in Shield, roll your block and take it off the damage.'], ['Armor', 'Comes off the damage by itself. You do not have to do anything.']])}`;
  },
  do: { go(s, v) { s.res = R.defend(v, roll(10), R.hero.armor, R.hero.stats, R.wolf.stats, roll); s.fresh = true; } }
});
screen({
  id: 'stacks', chapter: 2, title: 'Stacks', state: () => ({ ...R.bleeding(), step: 0, msg: 'You have 3 Bleed stacks.', turn: 'phase' }),
  view: s => `${head('Stacks', 'Some attacks leave stacks on you that keep working after the hit.')}
    <div class="demo"><div class="pips" aria-label="${s.n} Bleed stacks">${Array.from({ length: s.n }, (_, i) => `<span>${s.dice ? `<b>${s.dice[i] ?? ''}</b>` : ''}</span>`).join('') || '<em>No stacks left</em>'}</div>
      ${hpBar('You', s.hp, R.hero.hp, 'hero')}
      <p class="ask" role="status">${s.msg}</p>
      <div class="btns mid">${btn('phase', 'End the phase', { on: s.n > 0 && s.turn === 'phase' })}${btn('recover', `Your turn: recovery roll (needs ${s.target})`, { on: s.n > 0 && s.turn === 'recover' })}${btn('more', s.n ? 'Bleed again (+2)' : 'Start over', { ghost: true })}</div></div>
    ${facts([['Bleed, Flame, Poison, Acid', '1D4 damage for each stack when the phase ends. Armor does not help.'], ['Recovery', 'Roll a D4 on your turn. It takes a 4 at first, and gets easier each phase.'], ['Others', 'Frozen slows you, then stops you. Paralysis weakens you, then stops you. Calm, Anger and Fear cloud your mind.']])}`,
  do: {
    phase(s) { const r = R.endPhase(s); s.dice = r.dice; s.msg = `The phase ends. ${s.n}D4 bleed damage: <b>${r.total}</b>.`; s.turn = 'recover'; s.hit = r.total; },
    recover(s) { const r = R.recover(s); s.dice = null; s.msg = r.ok ? `You rolled a ${r.r}. You recover from ${r.lost}.` : `You rolled a ${r.r}. Not this time.`; s.turn = 'phase'; },
    more(s) { if (s.n) { R.addBleed(s, 2); s.dice = null; s.msg = 'Two more stacks, and recovery needs a 4 again.'; } else Object.assign(s, R.bleeding(), { msg: 'You have 3 Bleed stacks.', turn: 'phase' }); }
  }
});
screen({
  id: 'downed', chapter: 2, title: 'Being downed', state: () => ({ clock: Fight.DEATH_CLOCK, how: 'down', msg: 'You are at 0 HP. You are downed, and can not act.' }),
  view: s => `${head('At 0 HP you are downed', 'You are not dead yet. Your friends have three phases to help you.')}
    <div class="demo"><div class="clock ${s.how}" role="img" aria-label="${s.clock} phases left">${Array.from({ length: Fight.DEATH_CLOCK }, (_, i) => i + 1).map(i => `<span class="${i <= s.clock ? 'on' : ''}"></span>`).join('')}</div>
      <p class="ask" role="status">${s.msg}</p>
      <div class="btns mid">${btn('phase', 'A phase passes', { on: s.how === 'down' })}${btn('hit', 'An enemy hits you', { on: ['down', 'stable'].includes(s.how) })}${btn('stable', 'A friend stabilizes you', { on: s.how === 'down' })}${btn('potion', 'A friend uses a potion', { on: ['down', 'stable'].includes(s.how) })}${btn('reset', 'Start over', { ghost: true })}</div></div>
    ${facts([['Stabilize', 'A friend next to you uses their Standard action and makes a Knowledge check. The clock stops, and you stay down.'], ['Healing potion', 'A friend next to you can bring you back with a potion, once in each fight.'], ['When the clock runs out', 'Your character dies. So look after each other.']])}`,
  do: {
    phase(s) { s.clock = Fight.downedPhase({ clock: s.clock, stable: s.how === 'stable' }).clock; tick(s, 'A phase passes.'); },
    hit(s) { const was = s.how; s.clock = Fight.downedHit({ clock: s.clock, stable: was === 'stable' }).clock; if (was === 'stable') { s.how = 'down'; s.msg = `The clock starts again, with ${Core.plural(s.clock, 'phase')} left.`; } else { tick(s, 'Each hit takes a phase away.'); } },
    stable(s) { s.how = 'stable'; s.msg = 'The clock has stopped. You stay down until you are healed or rested.'; },
    potion(s) { s.how = 'up'; s.msg = 'You are back in the fight.'; },
    reset(s) { Object.assign(s, { clock: Fight.DEATH_CLOCK, how: 'down', msg: 'You are at 0 HP. You are downed, and can not act.' }); }
  }
});
function tick(s, why) { if (s.clock > 0) s.msg = `${why} ${Core.plural(s.clock, 'phase')} left.`; else { s.how = 'dead'; s.msg = `${why} The clock has run out.`; } }

/* ---------- the conclusion, then the optional extras (app.js sorts by chapter, so these come after fight.js's screen) ---------- */
// The way out: the front page, where the GM goes on to the GM tool. Shown before the extras and again after them.
const exitBtn = () => btn('exit', 'Exit');
const leave = s => { if (/^http/.test(location.protocol) && navigator.onLine === false) s.note = 'The front page needs a connection. You can close this page instead.'; else PrimordiumTools.home(); };
const exitNote = s => `<p class="note" role="status">${s.note || ''}</p>`;
screen({
  id: 'ready', chapter: 3, order: 1, title: 'Ready to play', optionalNext: true,
  view: s => `<div class="title-page end"><p class="eyebrow">The end of the walkthrough</p><h2>Ready to play</h2>
    <p class="lead">You have a character, and you know how to play one.</p>
    ${facts([['Out of a fight', 'Say what your character tries. Roll a D10 and add the stat your GM names.'], ['In a fight', 'Move, use your abilities, and pay for them with your cards.'], ['If you get stuck', 'Your phone keeps your HP, cards, dice and abilities. For anything else, just ask.']])}
    <div class="btns mid exit">${exitBtn()}</div>${exitNote(s)}
    <p class="ask">Or stay for three short extras:</p>
    <div class="btns mid">${btn('goto', 'Sneaking', { v: 'sneaking', ghost: true })}${btn('goto', 'Resting', { v: 'resting', ghost: true })}${btn('goto', 'Leveling up', { v: 'leveling', ghost: true })}</div></div>`,
  do: { goto(s, v, ctx) { ctx.go(v); }, exit: leave }
});
screen({
  id: 'sneaking', chapter: 4, title: 'Sneaking', state: () => ({ a: 0, b: 0 }),
  view(s) {
    const me = s.a + R.hero.stats.AGI, it = s.b + R.wolf.stats.PER;
    return `${head('Sneaking', 'A contest: your sneaking against the Perception of each one who might notice you.')}
      <div class="demo"><div class="versus"><div>${die(10, s.a, { fresh: s.fresh })}<i>+</i>${plus(signed(R.hero.stats.AGI), 'Agility')}<span class="total">${s.a ? me : '?'}</span></div><b>against</b><div>${die(10, s.b, { fresh: s.fresh, cls: 'foe' })}<i>+</i>${plus(signed(R.wolf.stats.PER), 'Perception')}<span class="total">${s.b ? it : '?'}</span></div></div>
        <div class="btns mid">${btn('roll', s.a ? 'Try again' : 'Sneak past the Wolf')}</div><p class="note mid" role="status">${!s.a ? '&nbsp;' : me > it ? 'It does not notice you.' : me === it ? 'A tie goes to the Wolf. It notices you.' : 'It notices you.'}</p></div>
      ${facts([['Sneak attack', esc(rule('stealth', 'Sneak attack'))], ['Hiding in a fight', 'You need cover, and training in Roguery.']])}`;
  },
  do: { roll(s) { s.a = roll(10); s.b = roll(10); s.fresh = true; } }
});
screen({
  id: 'resting', chapter: 4, title: 'Resting',
  view: () => `${head('Resting', 'Your cards and HP have to last between rests.')}
    <div class="two"><div class="demo"><p class="eyebrow">About 10 minutes</p><h3>Breather</h3><ul class="plainlist"><li>8 cards back from your discard</li><li>25% of your maximum HP</li><li>All stacks cleared</li><li>Once per day</li></ul></div>
      <div class="demo"><p class="eyebrow">6 to 8 hours</p><h3>Full rest</h3><ul class="plainlist"><li>Your whole deck, reshuffled</li><li>All of your HP</li><li>All stacks cleared</li><li>Abilities you can use once per day or rest are ready again</li><li>Once per day</li></ul></div></div>`
});
screen({
  id: 'leveling', chapter: 4, title: 'Leveling up', state: () => ({ level: 2 }),
  view(s) {
    const L = s.level, points = PrimordiumCharacter.skillPoints({ level: L, traits: [] }).earned, mile = Math.floor(L / 5), path = Core.maxPathTier(L);
    return `${head('Leveling up', 'You earn XP from fights and good roleplay. The whole party shares it.')}
      <div class="demo"><p class="ask">Pick a level.</p><div class="levels">${Array.from({ length: 15 }, (_, i) => i + 1).map(n => `<button type="button" data-do="level" data-v="${n}" aria-pressed="${n === L}" class="${n % 5 ? '' : 'mile'}">${n}</button>`).join('')}</div>
        <div class="sum small">${plus(String(points), 'skill points in all')}${plus(mile ? '+' + 25 * mile : '0', 'extra HP')}${plus(path ? 'Tier ' + path : 'None', 'highest path tier')}</div></div>
      ${facts([['Every level', '1 more skill point.'], ['Every 5th level', '25 more HP, and a second skill point.'], ['Paths', 'After Tier 4 in a skill, choose a path. Its tiers open at levels 5, 8, 11 and 14.']])}`;
  },
  do: { level(s, v) { s.level = +v; } }
});
screen({
  id: 'end', chapter: 4, title: 'The end',
  view: s => `<div class="title-page end"><p class="eyebrow">That is everything</p><h2>Now go and play</h2>
    <p class="lead">Your GM will set the scene. What do you do?</p>
    <div class="btns mid exit">${exitBtn()}</div>${exitNote(s)}</div>`,
  do: { exit: leave }
});
