// First Session, the rules behind the live examples: the example hero, sharing a Damage bonus, defending, stacks, the death
// clock, and the practice fight against a Wolf. No screen code, so tools/test-intro.js checks it with fixed dice.
// The combat rules come from ../shared/combat-rules.js, and every number from ../shared/ (the hero from the character rules, the Wolf from the NPC data, the cards from the deck).
(function (root) {
  "use strict";
  const Core = root.PrimordiumCore, Fight = root.PrimordiumCombat, C = root.PrimordiumCharacter, D = root.PRIMORDIUM_DATA, Deck = root.PrimordiumDeck;
  const sum = list => list.reduce((a, b) => a + b, 0);

  // The example hero: a level 1 Trin with a sword and a shield, made with the same choices a player has.
  const HERO = {
    level: 1, race: 'Trin', hpBase: D.races.Trin.hp, stats: Object.fromEntries(Core.STATS.map((s, i) => [s, D.races.Trin.stats[i]])),
    trin: { dmg: 'AGI', a: 'PER', b: 'SPD' }, traits: D.traits.filter(t => t.name === 'Nimble'),
    skills: { Sword: { base: 1 }, Shield: { base: 1 } },
    items: [
      { equipped: true, kind: 'weapon', wtype: 'Sword', tier: 0 }, { equipped: true, kind: 'armor', slot: 'Shield', tier: 0 },
      { equipped: true, kind: 'armor', slot: 'Body', armor: 1, tier: 0 }   // light armor, Tier 0
    ]
  };
  const totals = C.core(HERO);
  const hero = { hp: totals.maxhp, armor: totals.armor, stats: totals.st, bonus: C.damageBonus(HERO, 'Sword', C.damageStat('Sword')), move: Core.movement(totals.st.SPD) };
  const wolf = root.PRIMORDIUM_NPCS.find(n => n.name === 'Wolf');
  const ability = (skill, name) => Object.values(D.skills.find(s => s.name === skill).base).flat().find(i => i.name === name);
  const ABILITIES = { basic: ability('Sword', 'Basic Sword Attack'), guard: ability('Sword', 'Guarding Slash'), block: ability('Shield', 'Improved Block') };
  // Dodge is a Basic Defensive ability everyone has (Game Guide, Defense).
  const NEED = { basic: ABILITIES.basic.rarity, guard: ABILITIES.guard.rarity, block: ABILITIES.block.rarity, dodge: 'Basic' };

  /* ---------- small rules ---------- */
  // An attack's strikes, each a single die.
  const strikes = (n, sides, die) => Array.from({ length: n }, () => { const r = die(sides); return { r, sides, failed: Fight.strikeFails([r]), add: 0 }; });
  // What each strike deals: its roll and its share of the bonus, less armor. A failed strike deals nothing.
  const dealt = (list, armor) => Fight.damage({ strikes: list.map(s => s.failed ? 0 : s.r + s.add), armor }).perStrike;
  // Give one point of the bonus to a strike. False when none is left or the strike failed.
  function give(list, i, bonus) {
    if (!list[i] || list[i].failed || sum(list.map(s => s.add)) >= bonus) return false;
    list[i].add++; return true;
  }
  const left = (list, bonus) => list.every(s => s.failed) ? 0 : bonus - sum(list.map(s => s.add));
  // An enemy's attack on the hero. how: 'take', 'dodge' or 'block'. deflect: from Guarding Slash.
  function defend(how, roll, armor, stats, foe, die, deflect = 0) {
    const out = { how, roll, armor, deflect, mine: 0, theirs: 0, block: 0, dodged: false, failed: false };
    if (how === 'dodge') {
      out.mine = die(Fight.DODGE_DIE); out.theirs = die(Fight.DODGE_DIE);
      const d = Fight.dodge(out.mine, stats.AGI, out.theirs, foe.AGI);
      Object.assign(out, { myTotal: d.mine, theirTotal: d.theirs, dodged: d.dodged, failed: !d.dodged });
    }
    if (how === 'block') { out.block = die(12); out.failed = Fight.blockFails(out.block); }
    out.total = out.dodged ? 0 : Fight.damage({ strikes: [Fight.strikeFails([roll]) ? 0 : roll], armor, failedDodge: how === 'dodge', block: out.failed ? 0 : out.block, deflect }).total;
    return out;
  }

  /* ---------- the practice fight ---------- */
  const COLS = 11, ROWS = 5;
  const far = (a, b) => Fight.distance(a.x, a.y, b.x, b.y);
  const die0 = sides => 1 + Math.floor(Math.random() * sides);

  // stage: 'initiative', 'move', 'act', 'share', 'enemy', 'defend', 'end' (of a phase), 'won', 'down'.
  function newFight(die = die0) {
    const deck = Deck.build({ base: 0 });
    return { die, deck, cards: Deck.newState(deck), phase: 1, stage: 'initiative', order: [], turn: 0, init: null,
      hero: { x: 1, y: 2, hp: hero.hp, max: hero.hp, armor: hero.armor }, wolf: { x: 9, y: 2, hp: wolf.hp, max: wolf.hp, armor: wolf.armor },
      attack: null, deflect: 0, defended: false, last: null };
  }
  function rollInitiative(f) {
    const r = f.die(Fight.INITIATIVE_DIE), you = Fight.playerInitiative(r, hero.stats.PER), them = Fight.npcInitiative(wolf.stats.PER);
    f.init = { roll: r, you, them };
    f.order = Fight.byInitiative({ init: you, side: 'player' }, { init: them, side: 'enemy' }) < 0 ? ['hero', 'wolf'] : ['wolf', 'hero'];
    f.turn = 0; startTurn(f);
  }
  const startTurn = f => { f.stage = f.order[f.turn] === 'hero' ? 'move' : 'enemy'; };
  function nextTurn(f) { f.turn++; if (f.turn >= f.order.length) f.stage = 'end'; else startTurn(f); }
  const canReach = (f, x, y) => f.stage === 'move' && x >= 0 && y >= 0 && x < COLS && y < ROWS && !(x === f.wolf.x && y === f.wolf.y) && far(f.hero, { x, y }) <= hero.move;
  const inMelee = f => far(f.hero, f.wolf) <= 1;
  function hurtHero(f, n) { f.hero.hp -= n; if (f.hero.hp <= 0) { f.stage = 'down'; return true; } return false; }
  // Moving out of the Wolf's melee range lets it strike once with a D6 (D-054; the D6 alone until Q-035 is settled).
  function moveHero(f, x, y) {
    if (!canReach(f, x, y)) return null;
    const leaving = inMelee(f) && far({ x, y }, f.wolf) > 1, out = { leaving };
    if (leaving) { out.roll = f.die(Fight.LEAVING_DIE); out.total = Fight.damage({ strikes: [Fight.strikeFails([out.roll]) ? 0 : out.roll], armor: f.hero.armor }).total; }
    f.hero.x = x; f.hero.y = y; f.stage = 'act';
    if (leaving) hurtHero(f, out.total);
    return out;
  }
  // Pay for an ability with the chosen cards, or with the lowest single card that is enough when none is chosen.
  // Out of cards, Basic abilities are free. Returns { played, drawn } or { no: why not }.
  function pay(f, need) {
    const s = f.cards, b = f.deck, enough = r => r && Core.rarityIndex(r) >= Core.rarityIndex(need);
    if (!s.hand.length) return need === 'Basic' ? { played: null, drawn: [] } : { no: `You are out of cards, so only Basic abilities work.` };
    if (!s.sel.length) {
      const i = s.hand.map((id, k) => [Core.rarityIndex(Deck.value(b, id)), k]).filter(([v]) => v >= Core.rarityIndex(need)).sort((x, y) => x[0] - y[0])[0];
      if (!i) return { no: `No single card is enough. Choose two cards of the same rarity to play as a pair.` };
      s.sel = [i[1]];
    }
    const ids = s.sel.map(i => s.hand[i]), rar = ids.length === 1 ? Deck.value(b, ids[0]) : Deck.pairUp(b, ids);
    if (!rar) return { no: 'Those cards do not make a pair. A pair is two cards of the same rarity.' };
    if (!enough(rar)) return { no: `That pays for ${rar}. This ability needs ${need} or higher.` };
    return Deck.act(s, b, ids.length === 1 ? 'play' : 'pair');
  }
  function attack(f, which) {
    if (f.stage !== 'act') return { no: '' };
    if (!inMelee(f)) return { no: 'Your sword reaches 1M. Move next to the Wolf first.' };
    const paid = pay(f, NEED[which]);
    if (paid.no) return paid;
    f.attack = { which, strikes: strikes(2, which === 'basic' ? 6 : 4, f.die), bonus: Core.abilityBonus(hero.bonus.total, ABILITIES[which]), guard: null };
    if (which === 'guard') { f.attack.guard = [f.die(6), f.die(6), f.die(6)]; f.deflect = sum(f.attack.guard); }   // 3D6 with a shield
    f.stage = 'share';
    return paid;
  }
  function dealDamage(f) {
    const each = dealt(f.attack.strikes, f.wolf.armor), total = sum(each);
    f.wolf.hp = Math.max(0, f.wolf.hp - total); f.attack = null;
    if (!f.wolf.hp) f.stage = 'won'; else nextTurn(f);
    return { each, total };
  }
  function reEvaluate(f) {
    if (f.stage !== 'act') return { no: '' };
    if (!f.cards.sel.length) return { no: 'Choose 1 to 3 cards to discard first.' };
    const ev = Deck.act(f.cards, f.deck, 'reeval'); nextTurn(f); return ev;
  }
  const endTurn = f => { if (f.stage === 'act') { f.cards.sel = []; nextTurn(f); } };
  // The Wolf moves next to the hero (it never needs more than its own movement here) and is about to bite.
  function wolfMoves(f) {
    if (f.stage !== 'enemy') return;
    if (!inMelee(f)) {
      let best = null;
      for (let x = f.hero.x - 1; x <= f.hero.x + 1; x++) for (let y = f.hero.y - 1; y <= f.hero.y + 1; y++) {
        const p = { x, y };
        if (x < 0 || y < 0 || x >= COLS || y >= ROWS || !far(p, f.hero)) continue;
        const d = far(p, f.wolf) + (y === f.hero.y ? 0 : .5);
        if (!best || d < best.d) best = { x, y, d };
      }
      f.wolf.x = best.x; f.wolf.y = best.y;
    }
    f.stage = 'defend';
  }
  function bite(f, how) {
    if (f.stage !== 'defend') return { no: '' };
    let paid = { played: null, drawn: [] };
    if (how !== 'take') { paid = pay(f, NEED[how]); if (paid.no) return paid; }
    const res = defend(how, f.die(10), f.hero.armor, hero.stats, wolf.stats, f.die, f.deflect);
    f.deflect = 0; f.cards.sel = [];
    if (!hurtHero(f, res.total)) nextTurn(f);
    return { ...paid, res };
  }
  function nextPhase(f) { if (f.stage === 'end') { f.phase++; f.turn = 0; startTurn(f); } }

  /* ---------- stacks, and the death clock ---------- */
  const bleeding = () => ({ hp: hero.hp, n: 3, target: Fight.RECOVERY_START, log: '', dice: null });
  const addBleed = (s, n) => { s.n += n; s.target = Fight.RECOVERY_START; };
  function recover(s, die = die0) {
    const r = die(Fight.RECOVERY_DIE), { success: ok, lost } = Fight.recovery('Bleed', s.n, s.target, r);
    s.n -= lost; return { r, ok, lost, target: s.target };
  }
  function endPhase(s, die = die0) {
    const dice = Array.from({ length: s.n }, () => die(Fight.STACK_DIE));
    s.hp = Math.max(0, s.hp - sum(dice)); s.target = Fight.easierTarget(s.target);
    return { dice, total: sum(dice) };
  }

  root.PrimordiumIntro = { HERO, hero, wolf, ABILITIES, NEED, COLS, ROWS, sum, strikes, dealt, give, left, defend, die: die0, far,
    newFight, rollInitiative, canReach, inMelee, moveHero, pay, attack, dealDamage, reEvaluate, endTurn, wolfMoves, bite, nextPhase, bleeding, addBleed, recover, endPhase };
})(typeof window !== 'undefined' ? window : globalThis);
