// Checks shared/combat-rules.js: the one copy of how a fight works, used by the GM tool, the sheet and First Session.
// Run: node tools/test-combat-rules.js   (or node tools/test.js for every test)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), F = require(path.join(root, 'shared', 'combat-rules.js'));
let fails = 0;
const check = (ok, msg) => { console.log((ok ? 'ok   ' : 'FAIL ') + msg); if (!ok) fails++; };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ---------- initiative ---------- */
check(F.playerInitiative(7, 2) === 9 && F.npcInitiative(3) === 8 && F.npcInitiative(undefined) === 5, 'initiative: a roll + Perception for players, 5 + Perception for everyone else');
const order = [['enemy', 9, 4], ['ally', 9, 1], ['player', 9, 1], ['player', 9, 3], ['enemy', 12, 0]].map(([side, init, per]) => ({ side, init, per })).sort(F.byInitiative);
check(same(order.map(o => [o.side, o.init, o.per]), [['enemy', 12, 0], ['player', 9, 3], ['player', 9, 1], ['ally', 9, 1], ['enemy', 9, 4]]), 'ties: players (higher Perception first), then allies, then enemies');

/* ---------- damage ---------- */
const total = o => F.damage(o).total;
check(F.strikeFails([1, 1]) && !F.strikeFails([1, 2]), 'a strike fails only when every die shows a 1');
check(same(F.damage({ strikes: [7, 2, 0], armor: 4, ap: 1 }), { armor: 3, perStrike: [4, 0, 0], total: 4 }), 'armor, less AP, comes off every strike, never below 0');
check(total({ strikes: [5], armor: 9, ignoreArmor: true }) === 5 && total({ strikes: [5], armor: 2, ap: 6 }) === 5, 'an attack can ignore armor, and AP beyond the armor adds nothing');
check(total({ strikes: [5], failedDodge: true }) === 7, 'a failed dodge takes 1.5 times the damage, rounded down');
check(total({ strikes: [100], resist: 90 }) === 25 && total({ strikes: [100], resist: -20 }) === 100, 'resistance stops at 75%');
// 21 - 2 armor = 19; x1.5 = 28; less 50% = 14; less the block = 9; less what is deflected = 6.
check(total({ strikes: [21], armor: 2, failedDodge: true, resist: 50, block: 5, deflect: 3 }) === 6, 'the order: armor, failed dodge, resistance, block, deflected');
check(total({ strikes: [4], block: 9, deflect: 9 }) === 0, 'damage is never below 0');
check(same(F.shareBonus(7, 3), [3, 2, 2]) && same(F.shareBonus(1, 2), [1, 0]), 'an area attack shares its Damage bonus evenly, the first targets getting what is left over');

/* ---------- defending and distance ---------- */
check(F.dodge(6, 2, 5, 2).dodged && !F.dodge(5, 2, 5, 2).dodged && !F.dodge(1, 20, 2, 0).dodged, 'a dodge has to beat the attacker: a tie fails, and so does a 1');
check(F.blockFails(1) && !F.blockFails(2), 'a block fails on a 1');
check(F.distance(0, 0, 3, 2) === 3, 'a diagonal step costs 1M');

/* ---------- stacks ---------- */
const name = (...a) => (F.stackState(...a) || {}).name || null;
check(F.stackLimit(1) === 4 && F.stackLimit(12) === 15 && F.stackLimit('') === 4, 'the stack limit is level + 3');
check(same([2, 3, 4, 5].map(n => name('Frozen', n, 1)), [null, 'Chilled', 'Chilled', 'Frozen solid']) && name('Frozen', 3, 20) === 'Chilled', 'Frozen: Chilled from 3 stacks at any level, frozen solid above the limit');
check(name('Paralysis', 4, 1) === null && F.stackState('Paralysis', 5, 1).noActions && same(F.STAT_LOSS.Paralysis, ['STR', 'AGI']), 'Paralysis: lowers Strength and Agility, and stops all actions above the limit');
check(name('Calm', 2, 1) === null && name('Calm', 3, 1) === 'calmed' && name('Anger', 3, 1) === 'enraged' && F.stackState('Fear', 3, 1).check && name('Bleed', 50, 1) === null, 'Calm, Anger and Fear: a check above half the limit');
check(F.STACKS.includes('Static') && F.DAMAGING_STACKS.every(s => F.STACKS.includes(s)), 'stack list includes Static and every damaging stack');
check(F.recoveryLoss('Bleed', 2) === 2 && F.recoveryLoss('Bleed', 5) === 3 && F.recoveryLoss('Bleed', 9) === 5, 'damaging stacks: 3 or half, whichever is more');
check(F.recoveryLoss('Frozen', 5) === 3 && F.recoveryLoss('Fear', 1) === 1, 'other stacks: half, rounded up');
check(same(F.recovery('Bleed', 9, 3, 3), { success: true, lost: 5 }) && !F.recovery('Bleed', 9, 3, 2).success && !F.recovery('Bleed', 9, 1, 1).success, 'a recovery roll has to reach its target, and a 1 never does');
check(F.recovery('Bleed', 9, 2, 4, 1).lost === 6 && F.recovery('Bleed', 3, 2, 4, 1).lost === 3, 'a perk can remove more, but never more than there is');
check(same([4, 3, 2].map(F.easierTarget), [3, 2, 2]), 'recovery gets easier down to 2');

/* ---------- dying ---------- */
check(same(F.downedHit({ clock: 3, stable: false }), { clock: 2, stable: false }) && same(F.downedHit({ clock: 2, stable: true }), { clock: 2, stable: false }), 'a hit takes a phase off the death clock, or starts a stopped one again with what was left');
check(F.downedPhase({ clock: 3, stable: false }).clock === 2 && F.downedPhase({ clock: 3, stable: true }).clock === 3, 'a phase counts the clock down unless the character is stabilized');

/* ---------- one copy ---------- */
// The apps must not work these out for themselves again: a ruling would reach one and miss another.
const files = ['gm/js', 'sheet/js', 'intro/js', 'codex/js'].flatMap(d => fs.readdirSync(path.join(root, d)).filter(f => f.endsWith('.js') && f !== 'map-art.js').map(f => d + '/' + f));
const COPIES = { 'initiative or movement (5 + a stat)': /\b5 \+ \(*[\w.]*(stats|PER|SPD)\b/, 'a failed dodge (× 1.5)': /\* ?1\.5\b/, 'the stack limit (level + 3)': /level\)? \+ 3\b/,
  'the XP formula': /20 \+ 6 \*/, 'the least movement': /Math\.max\(2, (r\.total|5)/, 'a 1 on the die': /\broll !== 1\b|\br === 1\b/ };
for (const [what, re] of Object.entries(COPIES)) {
  const found = files.filter(f => re.test(fs.readFileSync(path.join(root, f), 'utf8')));
  check(!found.length, `no app has its own copy of ${what}` + (found.length ? ': ' + found.join(', ') : ''));
}

console.log(fails ? `\n${fails} check(s) failed` : '\nAll combat rule checks passed');
process.exit(fails ? 1 : 0);
