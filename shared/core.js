// Primordium 2.0 game constants and small helpers shared by every app (and the Node tests).
// One copy of each rule table: change a number here and the Codex, the sheet, and the GM tool all follow.
// Pure data and functions, no screen code. Sources: Game Guide 2.0 and NPC Guide 2.0
// (transcribed in guide-data.js, codex/codex-data.js, and gm/docs/rules.md).
(function (root) {
  /* ---------- cards and rarity ---------- */
  const RARITIES = ['Basic', 'Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic'];
  const rarityIndex = r => RARITIES.indexOf(r);
  // One or more rarities higher (or lower with a negative step), kept within Basic..Mythic.
  const rarityStep = (r, by) => RARITIES[Math.max(0, Math.min(RARITIES.length - 1, rarityIndex(r) + by))];

  /* ---------- damage ---------- */
  // The Damage bonus (stat + item tier + path tier + bonuses that always apply) is multiplied by an ability's rarity.
  // Quick and Defensive abilities and strikes from perks get half. Rounded down once, at the end. Never below 0.
  // Temporary bonuses are not part of it: they are added once per attack, afterwards.
  // Always the rarity printed on the ability, even when an effect such as Disoriented changes it (owner, 2026-12-30).
  const RARITY_BONUS = { Basic: 1, Common: 1, Uncommon: 1, Rare: 1.5, Epic: 2, Legendary: 3, Mythic: 4 };
  const isHalfBonus = a => a.kind === 'perk' || a.type === 'Quick' || a.type === 'Defensive';
  const abilityBonus = (bonus, a) => Math.max(0, Math.floor((Number(bonus) || 0) * (RARITY_BONUS[a.rarity] || 1) * (isHalfBonus(a) ? 0.5 : 1)));
  // Whether an ability or perk of a weapon or magic skill strikes with the Damage bonus. A perk does only when it grants a
  // strike of its own, not when it improves another attack.
  function usesBonus(i) {
    const t = i.usage || '';
    if (/gains no Damage bonus/i.test(t)) return false;
    return i.kind === 'perk' ? /\bstrike\b[^.]*\b(?:once|twice)\b[^.]*(?:\b|\d)D\d/i.test(t) && !/^The user's Basic/.test(t) : /\bstrikes?\b[^.]*(?:\b|\d)D\d|(?:\b|\d)D\d+\b[^.]*\bstrike/i.test(t);
  }
  // Read from the ability's own text: it strikes again in later phases, or counts its stat twice.
  const firstPhaseOnly = i => /multiplier counts in the first phase only/i.test(i.usage || '');
  const statTwice = i => /counts twice in the Damage bonus/i.test(i.usage || '');
  // The rule for one ability in a few words, e.g. "Damage bonus ×2" ('' when it uses none).
  function bonusNote(i) {
    if (!usesBonus(i)) return '';
    const m = (RARITY_BONUS[i.rarity] || 1) * (isHalfBonus(i) ? 0.5 : 1);
    return `Damage bonus ${m === 0.5 ? 'halved' : '×' + m}${firstPhaseOnly(i) ? ' in the first phase, then ×1' : ''}`;
  }

  /* ---------- path tiers and fighting without training ---------- */
  // The lowest character level for each path tier (owner, 2026-12-30). It goes by the character's level, not by path, so
  // from level 14 only skill points limit a path. Base tiers have no minimum.
  const PATH_TIER_LEVELS = { 1: 5, 2: 8, 3: 11, 4: 14 };
  // The highest path tier a character of this level may have (0 below level 5).
  const maxPathTier = level => Object.values(PATH_TIER_LEVELS).filter(l => (Number(level) || 0) >= l).length;
  // What anyone can do with no weapon (owner, 2026-12-30). Its damage stat is Strength, and no weapon tier counts.
  const UNARMED = { kind: 'ability', name: 'Unarmed Strike', desc: 'An attack with no weapon.', usage: 'Strike once with D6.', type: 'Standard', rarity: 'Basic', skill: 'Unarmed', stat: 'STR' };

  /* ---------- two weapons (owner, 2026-12-30) ---------- */
  // Weapons that need both hands. Heavy Grip (Warhammer) lets that one be held in one hand.
  const TWO_HANDED = ['Greatsword', 'Battle Axe', 'Warhammer', 'Bow', 'Crossbow'];
  // Which hand's Damage bonus an ability uses, from its own text: 'off', 'both' (their average), or 'main'.
  const handOf = i => /\bdual wielding\b|\boff-hand \w+ as well as main-hand\b/i.test(i.usage || '') ? 'both'
    : /\boff.hand\b/i.test(i.name || '') || /\busing off-hand\b/i.test(i.usage || '') ? 'off' : 'main';

  /* ---------- stats ---------- */
  const STATS = ['STR', 'AGI', 'KNO', 'SPD', 'PER', 'SPE'];   // also the order of race stat arrays
  const STAT_NAMES = { STR: 'Strength', AGI: 'Agility', KNO: 'Knowledge', SPD: 'Speed', PER: 'Perception', SPE: 'Speech' };
  const STAT_KEYS = Object.fromEntries(Object.entries(STAT_NAMES).map(([k, v]) => [v, k]));   // 'Strength' -> 'STR'

  /* ---------- enemy tactics: the D20 table ---------- */
  const TACTICS = ['Basic', 'Fair', 'Good', 'Great', 'Excellent', 'Mythic'];
  // For each tactics level, the D20 range that picks each rarity: { rarity: [lowest, highest] }.
  const TACTICS_TABLE = {
    Basic:     { Basic: [1, 20] },
    Fair:      { Basic: [1, 10], Common: [11, 16], Uncommon: [17, 20] },
    Good:      { Basic: [1, 6], Common: [7, 12], Uncommon: [13, 18], Rare: [19, 20] },
    Great:     { Basic: [1, 4], Common: [5, 9], Uncommon: [10, 14], Rare: [15, 18], Epic: [19, 20] },
    Excellent: { Common: [1, 5], Uncommon: [6, 10], Rare: [11, 15], Epic: [16, 19], Legendary: [20, 20] },
    Mythic:    { Uncommon: [1, 6], Rare: [7, 12], Epic: [13, 16], Legendary: [17, 19], Mythic: [20, 20] }
  };
  function rarityForRoll(tactics, roll) {
    const row = TACTICS_TABLE[tactics] || TACTICS_TABLE.Basic;
    const hit = Object.entries(row).find(([, [lo, hi]]) => roll >= lo && roll <= hi);
    return hit ? hit[0] : 'Basic';
  }
  // The rarities a tactics level can roll, lowest first.
  const reachableRarities = tactics => Object.keys(TACTICS_TABLE[tactics] || TACTICS_TABLE.Basic);

  // Phases an ability waits after use, by rarity ('combat' = once per combat). Basic to Uncommon: none.
  const COOLDOWNS = { Rare: 1, Epic: 2, Legendary: 3, Mythic: 'combat' };
  const cooldownText = c => c == null || c === 0 ? '' : c === 'combat' ? 'once per combat' : c + (c === 1 ? ' phase' : ' phases');

  /* ---------- creatures and XP ---------- */
  const ROLES = ['Minion', 'Standard', 'Elite', 'Boss'];
  const ROLE_XP = { Minion: 0.25, Standard: 1, Elite: 3, Boss: 10 };   // matches gm/data/scaling.json
  // Enemy XP: role multiplier × (20 + 6 × the party level the creature was built for, not its own level), rounded with halves up (owner, 2026-10-17: 6.5 → 7).
  const roundHalfUp = x => Math.floor(x + 0.5);
  const xpFor = (role, partyLevel) => roundHalfUp((ROLE_XP[role] || 0) * (20 + 6 * (Number(partyLevel) || 0)));
  const xpToNextLevel = level => 100 + 25 * (Math.max(1, Number(level) || 1) - 1);
  const SIZES = ['Tiny', 'Small', 'Average', 'Large', 'Huge', 'Massive'];

  /* ---------- stacks and recovery ---------- */
  const STACKS = ['Bleed', 'Flame', 'Poison', 'Acid', 'Frozen', 'Static', 'Paralysis', 'Calm', 'Anger', 'Fear'];
  const DAMAGING_STACKS = ['Bleed', 'Flame', 'Poison', 'Acid'];   // 1D4 each at the end of the phase
  // Stack limit (owner, 2026-12-27): level + 3, for players and creatures. More Frozen or Paralysis than the
  // limit: no actions. More Calm, Anger or Fear than half of it: a check. Chilled at 3 Frozen, whatever the level.
  const stackLimit = level => Math.max(1, Number(level) || 1) + 3;
  const CHILLED_AT = 3;
  const RECOVERY_START = 4, RECOVERY_FLOOR = 2;                    // D4 target after a new stack, and its lowest
  // Stacks a successful recovery removes: damaging stacks lose 3 or half (whichever is more), others half.
  // Halves round up (GM ruling).
  function recoveryLoss(type, count) {
    const half = Math.ceil(count / 2);
    return Math.min(count, DAMAGING_STACKS.includes(type) ? Math.max(3, half) : half);
  }

  /* ---------- movement ---------- */
  const movement = speed => Math.max(2, 5 + (Number(speed) || 0));   // meters (1 square = 1M)

  /* ---------- text helpers ---------- */
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ESC[c]);           // safe inside HTML text and attributes
  const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');   // "Fire Magic" -> "fire-magic"
  const signed = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);           // +2, −1, 0
  const article = word => /^[aeiou]/i.test(String(word)) ? 'an' : 'a';         // "an Epic card", "a Rare card"
  const plural = (n, word) => n + ' ' + word + (n === 1 ? '' : 's');

  const Core = {
    RARITIES, rarityIndex, rarityStep, RARITY_BONUS, isHalfBonus, abilityBonus, usesBonus, firstPhaseOnly, statTwice, bonusNote,
    PATH_TIER_LEVELS, maxPathTier, UNARMED, TWO_HANDED, handOf, STATS, STAT_NAMES, STAT_KEYS,
    TACTICS, TACTICS_TABLE, rarityForRoll, reachableRarities, COOLDOWNS, cooldownText,
    ROLES, ROLE_XP, xpFor, xpToNextLevel, SIZES,
    STACKS, DAMAGING_STACKS, stackLimit, CHILLED_AT, RECOVERY_START, RECOVERY_FLOOR, recoveryLoss, movement,
    esc, slug, signed, article, plural
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = Core;
  root.PrimordiumCore = Core;
})(typeof window !== 'undefined' ? window : globalThis);
