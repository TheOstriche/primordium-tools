// Reads the rules out of the game text. The apps never do this: they use the fields stored beside each text in
// shared/primordium-data.js and shared/npc-data.js (docs/data-formats.md). Two things use these readers:
//   node tools/format-data.js --read   fills in the fields from the text, after abilities are added or changed
//   node tools/test-data.js            fails when a text and its fields say different things
// So a new wording can not change how an ability works without anyone noticing.

// Texts a person has compared with their fields, for wordings the readers below can not read: { name: the exact text }.
// The test accepts those, and --read leaves their fields alone.
const CONFIRMED = {};
const confirmed = i => Object.hasOwn(CONFIRMED, i.name) && CONFIRMED[i.name] === (i.usage ?? i.effect);

const COUNTS = { once: 1, twice: 2, thrice: 3, one: 1, a: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };

// "Strike twice with D6", "Strike once with 3D6 + 2", "one strike of D10", "1 strike 2D20 damage with 4AP" and similar.
// Null when the text has no strike dice.
function readStrikes(text) {
  const t = String(text || '');
  let m = t.match(/\bstrikes?\b[^.]{0,60}?\b(once|twice|thrice|(one|two|three|four|five|six|seven|eight|nine|ten|\d+)\s+times)\b[^.]{0,40}?\bwith\s+(\d*)\s*D(\d+)/i);
  let strikes, dice, sides;
  if (m) {
    strikes = m[2] ? (COUNTS[m[2].toLowerCase()] || +m[2]) : COUNTS[m[1].toLowerCase()];
    dice = +m[3] || 1; sides = +m[4];
  } else if ((m = t.match(/\b(one|a|two|three|\d+)\s+strikes?\s+(?:of\s+)?(\d*)\s*D(\d+)/i))) {
    strikes = COUNTS[m[1].toLowerCase()] || +m[1]; dice = +m[2] || 1; sides = +m[3];
  } else if ((m = t.match(/\b(one|a)\s+(\d*)\s*D(\d+)\s+strike/i))) {
    strikes = 1; dice = +m[2] || 1; sides = +m[3];
  } else return null;
  if (!strikes || !sides) return null;
  const flat = t.slice(m.index + m[0].length).match(/^\s*\+\s*(\d+)(?!\s*(?:per|for|D\d))/i);
  const ap = t.match(/(\d+)\s*AP\b/);
  const atk = { strikes, dice, sides, flat: flat ? +flat[1] : 0 };
  if (ap) atk.ap = +ap[1];
  if (/\bignor\w*\s+(?:all\s+)?armou?r/i.test(t) && !/metal armou?r/i.test(t)) atk.ignoreArmor = true;
  // Sentences about what happens after a hit (stacks applied, marks) do not make it an area attack.
  const hits = t.split(/(?<=\.)\s+/).filter(x => !/^(?:Apply one|All entities hit are|On dealing|Upon)/i.test(x)).join(' ');
  if (/\b(arc|arch|cone|radius|AOE|area attack)\b|\b(?:all|any|every|each|up to \d+) (?:hostile |other )?(?:entit|enem|target)|\bdamages all\b/i.test(hits)) atk.area = true;
  return atk;
}

// An ability or perk strikes with the Damage bonus. A perk does only when it grants a strike of its own, not when it
// improves another attack.
function readBonus(i) {
  const t = i.usage || '';
  if (/gains no Damage bonus/i.test(t)) return false;
  return i.kind === 'perk' ? /\bstrike\b[^.]*\b(?:once|twice)\b[^.]*(?:\b|\d)D\d/i.test(t) && !/^The user's Basic/.test(t)
    : /\bstrikes?\b[^.]*(?:\b|\d)D\d|(?:\b|\d)D\d+\b[^.]*\bstrike/i.test(t);
}
const readHand = i => /\bdual wielding\b|\boff-hand \w+ as well as main-hand\b/i.test(i.usage || '') ? 'both'
  : /\boff.hand\b/i.test(i.name || '') || /\busing off-hand\b/i.test(i.usage || '') ? 'off' : 'main';

// The `rules` field of an ability or perk. Undefined when its text has nothing the apps act on.
function readEntry(i) {
  const rules = {}, attack = i.kind === 'ability' && readStrikes(i.usage), hand = readHand(i);
  if (readBonus(i)) rules.bonus = true;
  if (attack) rules.attack = attack;
  if (hand !== 'main') rules.hand = hand;
  if (/multiplier counts in the first phase only/i.test(i.usage || '')) rules.firstPhaseOnly = true;
  if (/counts twice in the Damage bonus/i.test(i.usage || '')) rules.statTwice = true;
  return Object.keys(rules).length ? rules : undefined;
}

// A creature ability's `type`: Quick when its text says it is used as a Quick action, otherwise left out (Standard).
const readCreatureType = a => /\bQuick action\b/i.test(a.text || '') ? 'Quick' : undefined;

module.exports = { CONFIRMED, confirmed, readStrikes, readEntry, readCreatureType };
