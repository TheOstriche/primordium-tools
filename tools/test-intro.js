// Checks First Session (intro/): the example hero, sharing the Damage bonus, defending, stacks, the practice fight, and that what it
// quotes still exists and gives nothing away that only the GM should know. Run: node tools/test-intro.js
const fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
global.window = globalThis;
for (const f of ['shared/core.js', 'shared/combat-rules.js', 'shared/primordium-data.js', 'shared/npc-data.js', 'shared/guide-data.js', 'shared/character-rules.js', 'shared/tactics-deck.js', 'intro/js/rules.js', 'intro/js/poem.js']) (0, eval)(read(f));
const R = PrimordiumIntro, Deck = PrimordiumDeck, Core = PrimordiumCore;
let fails = 0;
const check = (ok, msg) => { console.log((ok ? 'ok   ' : 'FAIL ') + msg); if (!ok) fails++; };
const fixed = (...rolls) => () => { if (!rolls.length) throw new Error('out of dice'); return rolls.shift(); };

/* ---------- the hero and the Wolf ---------- */
check(R.hero.hp === 40 && R.hero.armor === 1 && R.hero.bonus.total === 2 && R.hero.move === 6, 'the hero: 40 HP, 1 armor, Damage bonus 2, moves 6M');
check(PrimordiumCharacter.skillPoints(R.HERO).earned === Object.values(R.HERO.skills).reduce((a, s) => a + s.base, 0), 'the hero spends exactly the skill points of level 1');
check(R.HERO.traits.reduce((a, t) => a + t.cost, 0) === 2, 'the hero spends exactly 2 trait points');
// The dice written into rules.js must still be the ones in the guides.
check(R.ABILITIES.basic.usage === 'Strike twice with D6.' && /^Strike twice with D4\. Roll 3D4 \(3D6 with shield\)/.test(R.ABILITIES.guard.usage) && /^Block 1D12 /.test(R.ABILITIES.block.usage), 'the hero\'s abilities still use the dice the fight rolls');
const bite = R.wolf.abilities[0].attack;
check(R.wolf.abilities.length === 1 && bite.strikes === 1 && bite.dice === 1 && bite.sides === 10 && !bite.flat && R.wolf.tactics === 'Basic', 'the Wolf still has one bite, a D10');

/* ---------- damage and defending ---------- */
const st = R.strikes(2, 6, fixed(5, 1));
check(!R.give(st, 1, 2) && R.give(st, 0, 2) && R.give(st, 0, 2) && !R.give(st, 0, 2), 'a failed strike takes no bonus, and no more than the bonus is handed out');
check(String(R.dealt(st, 1)) === '6,0', 'armor comes off each strike, and a failed strike deals nothing');
const A = { AGI: 2 }, d = (how, roll, ...rolls) => R.defend(how, roll, 1, A, A, fixed(...rolls));
check(d('take', 8).total === 7 && d('take', 1).total === 0, 'taking a hit: the roll less armor; a 1 fails');
check(d('dodge', 8, 6, 5).total === 0, 'a dodge that wins takes nothing');
check(d('dodge', 8, 5, 5).total === 10, 'a tied dodge goes to the attacker: 7 × 1.5, rounded down');
check(d('dodge', 8, 1, 1).failed, 'a 1 fails a dodge');
check(d('block', 8, 4).total === 3 && d('block', 8, 1).total === 7 && d('block', 8, 12).total === 0, 'a block comes off after armor; a 1 fails');
check(R.defend('take', 10, 1, A, A, fixed(), 5).total === 4, 'Guarding Slash deflects from the next attack');

/* ---------- stacks ---------- */
const s = R.bleeding();
check(R.endPhase(s, fixed(1, 2, 3)).total === 6 && s.hp === 34 && s.target === 3, 'each Bleed stack deals 1D4, and recovery gets easier');
check(!R.recover(s, fixed(2)).ok && R.recover(s, fixed(3)).lost === 3 && s.n === 0, 'recovery removes 3 or half');

/* ---------- the practice fight ---------- */
let f = R.newFight(fixed(7));
R.rollInitiative(f);
check(f.init.you === 8 && f.init.them === 8 && f.order[0] === 'hero', 'a tied initiative goes to the player');
check(R.canReach(f, 7, 2) && !R.canReach(f, 8, 2), 'the hero reaches 6 squares and no farther');
R.moveHero(f, 7, 2);
check(!!R.attack(f, 'basic').no && f.stage === 'act', 'no attack from out of reach, and no card is lost');
f = R.newFight(fixed(10, 6, 6)); R.rollInitiative(f); f.wolf.x = 2; R.moveHero(f, 1, 2);
f.cards.hand = ['2♠', '3♠', '8♣']; f.cards.draw = f.cards.draw.filter(id => !f.cards.hand.includes(id));
let p = R.attack(f, 'basic');
check(p.played.rarity === 'Basic' && f.cards.hand.length === 3, 'with no card chosen the lowest that is enough is played, and replaced');
R.give(f.attack.strikes, 0, 2); R.give(f.attack.strikes, 1, 2); const dealt = R.dealDamage(f);
check(dealt.total === 14 && f.stage === 'won', 'two sixes and the bonus deal 14 and beat the Wolf');
f = R.newFight(fixed(10, 2, 2, 1, 1, 1)); R.rollInitiative(f); f.wolf.x = 2; R.moveHero(f, 1, 2);
f.cards.hand = ['2♠', '3♠', '4♠']; f.cards.sel = [0];
check(/needs Common/.test(R.attack(f, 'guard').no) && f.cards.hand.length === 3, 'a card that is too low is refused and kept');
f.cards.sel = [0, 1];
check(R.attack(f, 'guard').played.rarity === 'Common' && f.deflect === 3, 'a pair of Basics pays for a Common ability');
f = R.newFight(fixed(10, 4)); R.rollInitiative(f); f.wolf.x = 2;
const step = R.moveHero(f, 0, 0);
check(step.leaving && step.total === 3 && f.hero.hp === 37, 'leaving the Wolf\'s melee range costs a D6 strike');
f = R.newFight(fixed(10)); R.rollInitiative(f); f.wolf.x = 2; R.moveHero(f, 1, 2); f.cards.hand = [];
check(R.pay(f, 'Basic').played === null && !!R.pay(f, 'Common').no, 'out of cards: Basic abilities are free, others can not be used');
// Whole fights with real dice: each one ends, HP never goes up, and 53 cards stay 53.
let won = 0, longest = 0, ok = true; const N = 2000, pick = list => list[Math.floor(Math.random() * list.length)];
for (let i = 0; i < N; i++) {
  f = R.newFight();
  for (let n = 0; !['won', 'down'].includes(f.stage) && n < 1000; n++) {
    const hp = f.hero.hp, whp = f.wolf.hp;
    if (f.stage === 'initiative') R.rollInitiative(f);
    else if (f.stage === 'move') { const spots = []; for (let x = 0; x < R.COLS; x++) for (let y = 0; y < R.ROWS; y++) if (R.canReach(f, x, y)) spots.push([x, y]); const near = spots.filter(([x, y]) => R.far({ x, y }, f.wolf) <= 1); R.moveHero(f, ...pick(near.length && Math.random() < .9 ? near : spots)); }
    else if (f.stage === 'act') { if (!R.inMelee(f) || R.attack(f, pick(['basic', 'guard'])).no) R.endTurn(f); }
    else if (f.stage === 'share') { while (R.left(f.attack.strikes, f.attack.bonus) && [0, 1].some(k => R.give(f.attack.strikes, k, f.attack.bonus))); R.dealDamage(f); }
    else if (f.stage === 'enemy') { R.wolfMoves(f); if (!R.inMelee(f) || (f.wolf.x === f.hero.x && f.wolf.y === f.hero.y)) ok = false; }
    else if (f.stage === 'defend') R.bite(f, pick(['take', 'dodge', 'block']));
    else if (f.stage === 'end') R.nextPhase(f);
    if (f.hero.hp > hp || f.wolf.hp > whp || f.cards.draw.length + f.cards.hand.length + f.cards.discard.length !== 53) ok = false;
  }
  if (!['won', 'down'].includes(f.stage)) ok = false;
  if (f.stage === 'won') won++; longest = Math.max(longest, f.phase);
}
check(ok, `${N} whole fights end properly (longest: ${longest} phases)`);
check(won / N > .9, `the player nearly always wins the practice fight (${Math.round(won / N * 100)}%)`);

/* ---------- the way out: before the extras, and after them ---------- */
const cs = read('intro/js/combat-screens.js'), ids = [...cs.matchAll(/id: '([\w-]+)', chapter: (\d)/g)];
const has = id => { const a = cs.indexOf(`id: '${id}'`), b = cs.indexOf('\nscreen({', a); return /exitBtn\(\)/.test(cs.slice(a, b < 0 ? undefined : b)); };
check(has('ready') && ids.filter(m => m[2] === '4').pop()[1] === 'end' && has('end'), 'an Exit button before the extras, and on the last screen after them');

/* ---------- the words on screen ---------- */
const verses = t => t.split('\n').slice(1).map(l => l.trim()).filter(Boolean);
check(verses(read('lore/creation-poem.md')).join('|') === INTRO_POEM.flat().join('|'), 'the poem is word for word the one in lore/');
const text = ['screens', 'combat-screens', 'fight'].map(n => read(`intro/js/${n}.js`)).join('\n').replace(/^\s*\/\/.*$/gm, '');
const quoted = [...text.matchAll(/rule\('(\w+)', '([^']+)'\)/g)].map(m => [m[1], m[2]]);
const missing = quoted.filter(([s, t]) => !(PRIMORDIUM_GUIDE.rules.find(x => x.id === s) || { entries: [] }).entries.some(e => e[0] === t));
check(quoted.length > 8 && !missing.length, `every rule it quotes is in the guide text (${quoted.length})${missing.length ? ': ' + missing.join('; ') : ''}`);
check(!/target number|difficulty (?:of )?\d|natural 1\b|natural 10\b/i.test(text), 'no target numbers or sure results (D-020, D-025)');
check(!/#[0-9a-f]{3,8}\b(?![^\n]*QR|[^\n]*code)/i.test(read('intro/css/style.css').replace(/#(?:screen|stage|chapters)[\w-]*/g, '').replace(/background:#fff/, '')), 'colors come from the theme');

console.log(fails ? `\n${fails} check(s) failed` : '\nAll checks passed');
process.exit(fails ? 1 : 0);
