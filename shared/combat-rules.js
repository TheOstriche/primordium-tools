// How a fight works in Primordium 2.0, once for every app: initiative, dodging, damage, stacks and recovery, and dying.
// The GM tool runs fights with it (gm/js/combat-engine.js), the sheet follows one character (sheet/js/rules.js), and First
// Session teaches it (intro/js/rules.js). Change a combat rule here and all three follow.
// Pure functions: dice results are passed in, so the apps roll in their own way and the tests use fixed dice.
// Perks that bend a rule for one character stay with the sheet. Rule tables (rarities, tactics, cooldowns) are in core.js.
// Sources: Game Guide 2.0 and the GM rulings in gm/docs/rules.md. Checked by tools/test-combat-rules.js.
(function (root) {
  /* ---------- initiative ---------- */
  const INITIATIVE_DIE = 10, ENEMY_INITIATIVE = 5;
  const playerInitiative = (roll, per) => roll + (Number(per) || 0);
  const npcInitiative = per => ENEMY_INITIATIVE + (Number(per) || 0);   // enemies and allies do not roll
  // For sorting into turn order. a, b: { init, side: 'player' | 'ally' | 'enemy', per }. Ties: players, then allies, then
  // enemies; between players, higher Perception. What is still tied keeps its order (0), and the players choose.
  const SIDES = ['player', 'ally', 'enemy'];
  const byInitiative = (a, b) => b.init - a.init || SIDES.indexOf(a.side) - SIDES.indexOf(b.side)
    || (a.side === 'player' ? (b.per || 0) - (a.per || 0) : 0);

  /* ---------- distance ---------- */
  // Squares between two squares; a diagonal step costs 1M like any other (GM ruling). 1 square = 1M.
  const distance = (ax, ay, bx, by) => Math.max(Math.abs(ax - bx), Math.abs(ay - by));
  // The strike someone may make when a target leaves their melee range (D-054).
  const LEAVING_DIE = 6;

  /* ---------- strikes and damage ---------- */
  // A strike fails only when every one of its dice shows a 1.
  const strikeFails = dice => dice.every(v => v === 1);
  // One attack's Damage bonus shared among its targets as evenly as it goes; the first ones get what is left over.
  const shareBonus = (bonus, targets) => Array.from({ length: targets }, (_, i) => Math.floor(bonus / targets) + (i < bonus % targets ? 1 : 0));
  const FAILED_DODGE = 1.5, MAX_RESIST = 75;
  // What one target takes from an attack. strikes: each strike's dice and its share of the Damage bonus, 0 for a failed one.
  // The order is a ruling: armor (less AP) from every strike, a failed dodge (rounded down), resistance in percent, a block,
  // and then what is deflected.
  function damage({ strikes, armor = 0, ap = 0, ignoreArmor = false, failedDodge = false, resist = 0, block = 0, deflect = 0 }) {
    const worth = ignoreArmor ? 0 : Math.max(0, armor - ap), perStrike = strikes.map(s => Math.max(0, s - worth));
    let total = perStrike.reduce((a, b) => a + b, 0);
    if (failedDodge) total = Math.floor(total * FAILED_DODGE);
    const percent = Math.min(MAX_RESIST, Math.max(0, resist));
    if (percent) total = Math.floor(total * (1 - percent / 100));
    return { armor: worth, perStrike, total: Math.max(0, Math.max(0, total - block) - deflect) };
  }

  /* ---------- defending ---------- */
  const DODGE_DIE = 10;
  // A dodge: both roll a D10 and add Agility. A tie goes to the attacker, and a 1 always fails.
  function dodge(roll, agility, attackerRoll, attackerAgility) {
    const mine = roll + agility, theirs = attackerRoll + attackerAgility;
    return { mine, theirs, dodged: roll !== 1 && mine > theirs };
  }
  const blockFails = roll => roll === 1;

  /* ---------- stacks and recovery ---------- */
  const STACKS = ['Bleed', 'Flame', 'Poison', 'Acid', 'Frozen', 'Static', 'Paralysis', 'Calm', 'Anger', 'Fear'];
  const DAMAGING_STACKS = ['Bleed', 'Flame', 'Poison', 'Acid'];   // 1D4 each at the end of the phase, past armor
  const STACK_DIE = 4;
  const STAT_LOSS = { Paralysis: ['STR', 'AGI'] };                // stats each stack lowers by 1
  // Stack limit (owner, 2026-12-27): level + 3, for players and creatures.
  const stackLimit = level => Math.max(1, Number(level) || 1) + 3;
  const CHILLED_AT = 3;                                           // whatever the level
  // What a number of stacks does to someone of this level, or null: { name, noActions } or, when a Knowledge check against
  // 1D10 + the stacks decides it, { name, check: true }. Each app says it in its own words.
  function stackState(type, count, level) {
    const limit = stackLimit(level), mind = { Calm: 'calmed', Anger: 'enraged', Fear: 'terrified' }[type];
    if (mind) return count > limit / 2 ? { name: mind, check: true } : null;
    if (type === 'Frozen') return count > limit ? { name: 'Frozen solid', noActions: true } : count >= CHILLED_AT ? { name: 'Chilled', noActions: false } : null;
    if (type === 'Paralysis') return count > limit ? { name: 'Paralyzed', noActions: true } : null;
    return null;
  }
  // Recovery: a D4 on your turn. It needs a 4 after a new stack and gets easier by 1, down to 2. The GM tool lowers it at the
  // end of each phase, the sheet after each roll (the owner accepted that difference).
  const RECOVERY_DIE = 4, RECOVERY_START = 4, RECOVERY_FLOOR = 2;
  const easierTarget = target => Math.max(RECOVERY_FLOOR, target - 1);
  // Stacks a successful recovery removes: damaging stacks lose 3 or half (whichever is more), others half. Halves round up (GM ruling).
  function recoveryLoss(type, count) {
    const half = Math.ceil(count / 2);
    return Math.min(count, DAMAGING_STACKS.includes(type) ? Math.max(3, half) : half);
  }
  // One recovery roll. A 1 never recovers. extra: stacks a perk removes on top.
  function recovery(type, count, target, roll, extra = 0) {
    const success = roll !== 1 && roll >= target;
    return { success, lost: success ? Math.min(count, recoveryLoss(type, count) + extra) : 0 };
  }

  /* ---------- dying ---------- */
  const DEATH_CLOCK = 3;   // phases a downed character has
  // The clock after a hit on someone downed: one phase less, or on someone stabilized it only starts again with the phases
  // that were left (D-063). And after a phase has passed: one less, unless stabilized.
  const downedHit = ({ clock, stable }) => stable ? { clock, stable: false } : { clock: clock - 1, stable: false };
  const downedPhase = ({ clock, stable }) => ({ clock: stable ? clock : clock - 1, stable });

  const Combat = {
    INITIATIVE_DIE, playerInitiative, npcInitiative, byInitiative, distance, LEAVING_DIE,
    strikeFails, shareBonus, damage, FAILED_DODGE, MAX_RESIST, DODGE_DIE, dodge, blockFails,
    STACKS, DAMAGING_STACKS, STACK_DIE, STAT_LOSS, stackLimit, CHILLED_AT, stackState,
    RECOVERY_DIE, RECOVERY_START, RECOVERY_FLOOR, easierTarget, recoveryLoss, recovery,
    DEATH_CLOCK, downedHit, downedPhase
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = Combat;
  root.PrimordiumCombat = Combat;
})(typeof window !== 'undefined' ? window : globalThis);
