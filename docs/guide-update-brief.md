# Brief: bring the written guides up to date

> This update was carried out on 2026-12-28. Rules are now worked out in the Primordium project in Claude Code, not a separate claude.ai Project (D-039). Kept as a pattern for the next guide update.

For Claude in the owner's claude.ai Project. The job: update the four written guides so they are complete documents that match the current rules.

| Guide | What changes |
|---|---|
| Game Guide 2.0 | The most: damage, making checks, character creation, background traits, the magic focus, and soul vessels, falling, stack limits, and small lines elsewhere |
| Skill Guide 2.0 | 95 abilities and perks: new dice for some, one wording for damage bonuses in all, and new level limits |
| Game Master's Guide 2.0 | A new section of suggested target numbers, a new way to build encounters, and a few lines |
| NPC Guide 2.0 | The level of 139 creatures, two creatures' texts, and how humanoids deal damage |

## Which source wins

1. **`guide-changes.md`**: every changed text, old beside new. The "Now" lines are the rules as the owner approved them.
2. **`skills.md`, `races-and-traits.md`, `rules-text.md`, `items.md`, `npcs.md`, `gm-rules-and-scaling.md`**: the full current data, for checking.
3. **`decisions.md`** (D-019 to D-037): why each rule changed.
4. **The written guides**: right about everything the sources above do not mention. They hold prose, examples and lore the data does not.

## How to work

- **Do one guide at a time, in the table's order.** The Game Guide comes first because the others lean on its terms.
- **Start from the owner's current document.** If a guide is not in this project, ask for it. Never rebuild one from the data files: they leave out much of its text.
- **Keep everything that did not change**: headings, order, lore, flavor text, voice, names, and spelling of names.
- **Use the "Now" text exactly for abilities, perks, traits and tables.** The apps and their checks compare these word for word.
- **Write the rules sections out in full.** The "Now" lines for the Game Guide and the Game Master's Guide are short summaries. Turn them into proper guide text in the guide's own voice, with an example where it helps. Explain the rule; never add to it, limit it, or fill a gap by guessing.
- **When something is unclear or two sources disagree, ask the owner.** List the questions together instead of choosing.
- **Deliver each guide as a complete document**, not as a list of edits. If it is too long for one reply, deliver it in parts that join without gaps, and say which part comes next. After it, give a short list of what changed and anything that needs the owner's decision.

## The Damage section, in full

This is the biggest change. The section should cover these points in this order. The exact rules are in `guide-changes.md`, under Game Guide, Damage.

1. **What the Damage bonus is** and what adds up to it: damage stat, weapon or magic focus tier, path tier in that skill, and bonuses that always apply.
2. **The order of an attack:** roll every strike and choose its target; hand the bonus out among the strikes; take armor off every strike.
3. **Rarity:** Rare x1.5, Epic x2, Legendary x3, Mythic x4. Quick and Defensive abilities and strikes from perks get half. Round down once, at the end.
4. **Lasting abilities:** the multiplier counts in the first phase only.
5. **Temporary bonuses:** added once per attack after the multiplier, never multiplied or halved.
6. **Area attacks and critical hits.**

Say why strikes matter: each is one swing and can have its own target, and heavy armor is what stops many small hits.

These examples are worked out and safe to use:

- **Handing it out.** A character with Agility 3 and a Tier 1 dagger, with no path yet, has a Damage bonus of 4. A Basic Dagger Attack rolls 4, 3 and 2 against enemies with 2 armor. All 4 on the first strike: 8, 3 and 2, less 2 armor each, is 6 + 1 + 0 = 7 damage to one enemy. Split 2 and 2 between two enemies: 6 and 5, less armor, is 4 damage to one and 3 to the other. The third strike does nothing.
- **Rarity.** With a Damage bonus of 7: Basic to Uncommon 7, Rare 10, Epic 14, Legendary 21, Mythic 28. A Common Quick ability gets 3.
- **Temporary.** The same character with +2 temporary Damage bonus from an ally uses an Epic ability: 14 + 2 = 16, not 18.
- **Area.** A Damage bonus of 5 becomes 7 for Fireball, a Rare ability. It hits two enemies and the D10 shows 6. Sharing the bonus 4 and 3, they take 10 and 9 before armor.
- **Critical.** A Targeted Shot rolls 7 and the character puts a bonus of 4 on it. The critical hit doubles both: 22 before armor.
- **Lasting.** With a Damage bonus of 14, Beam of Incineration adds 56 in its first phase and 14 in each phase after.

## Character creation, in full

- **Order:** race, then skills and background traits together (either first), then starting wealth, then starting equipment with the GM.
- **Skills:** 2 points, each in a different skill. A previous job, or the Avichai's own point, can add to that, so a skill can start at Tier 2 at most.
- **Background traits:** use the sections and limits in `guide-changes.md`: one per stat, one age, one previous job, one gameplay changing, 6 in total. Normal rules out every other trait and all starting skill points.
- **Starting wealth** and **starting equipment** are two separate D4 rolls. The second is made with the GM, who decides what it includes after hearing about the character.

## Creature levels, in full

A creature's level used to be the party level it suited, so a level 6 Boss was far stronger than a level 6 Standard. A level is now a creature's power, on one scale for every role. The points to cover:

1. **NPC Guide:** change only the Level line of each creature in the table in `guide-changes.md`. HP, armor, damage and XP stay exactly as printed. Explain in the introduction what a level means.
2. **Game Master's Guide:** building a fight is adding up the enemies' levels and comparing them with the table. Write the examples out.
3. **XP** depends on the party level a creature was built for (its old level), which is why the printed numbers do not change.
4. **Everything that names a creature's level** was rebalanced: soul trapping, summoning, reanimating, and two Warhammer perks. Soul shards are now one per level.
5. **Players' levels did not change.** Only creatures moved.

## What players should not see

The Game Guide and Skill Guide do not tell players what number a check needs, or that a natural 1 or 10 on a check always fails or succeeds. Use examples of easier and harder tasks instead. The numbers live only in the Game Master's Guide, clearly marked as suggestions.

This is about checks. Fixed rules stay as they are: a natural 1 failing a block or dodge, weapon accuracy, stack recovery, damage thresholds in abilities, crafting and enchanting thresholds.

## Old wording to hunt for

The change list was made from the apps' copy of the rules, so the guides may repeat an old rule in places it does not list: introductions, examples, sidebars, tables, summaries. Search each guide for these and bring every hit in line:

| Look for | Now |
|---|---|
| "damage modifier", "modifier" for damage, "+½ per D4 or D6", "+1 per D8", "+2 per D20" | The Damage bonus; nothing depends on the die any more |
| "attack bonus" | "Damage bonus" if it always applies, "temporary Damage bonus" if it has a condition or a time limit |
| "bonus damage" | "temporary Damage bonus", or "extra damage" when it is not one |
| "adds its tier to one strike" | The tier is part of the Damage bonus |
| "Easy 4", "check of 6+", "always succeeds", "always fails" in player text | Removed, or an example instead |
| "One D4 roll sets both" | Two separate rolls |
| "2 skill points to spend in any skills" | Each in a different skill |
| Sonic, Perfectly Attuned, Politician, Disdain for Magic, Disdain for Barbarism, Night Stalker, Bound Spirit | Removed traits |
| "Staff or Focus" as a weapon type | Magic focus |
| "more stacks than its level", "half its level", "stacks equal to its level" | The stack limit: level + 3, for players and creatures |
| "half the creature's level" for soul shards; vessels that hold 10 | One shard per level; a vessel holds 15 and costs about 100 marks empty |
| "SE per player" for judging a fight | Total enemy levels. SE stays only as a measure of XP and rewards |

"Sneak attack bonuses" is a different thing and stays. So does "attack" on its own.

## Confirm with the owner before starting

These are written into the rules now, but the owner has not confirmed them one by one. Ask once, at the start:

1. Defensive abilities count as reactions, so they get half the Damage bonus.
2. A failed strike (every die a 1) can not be given any of the bonus.
3. Damage from speed rolls (Charging Impalement, Piercing Lance, Heaven's Fall), Momentum, Ambusher, and Executioner's Chop is a temporary Damage bonus, so rarity never multiplies it.
4. Sundering Hammerfall counts Strength twice inside the Damage bonus, so its x3 applies to both.
5. "Rolls of 18+ are doubled" and similar lines double only the dice, not the bonus.

Bound Spirit is removed for now. The owner plans to come back to it, so do not redesign it.

## Before calling a guide done

- Every entry for that guide in `guide-changes.md` is in it, word for word where that is asked for.
- Nothing from the "Old wording" table is left.
- Every rule is stated once, and other places point to it or agree with it.
- Nothing new was added that the sources do not say.
- Tables and headings are intact, so the document can go straight back into Google Docs.

When the Skill Guide or NPC Guide is finished, the owner exports it as Markdown and gives it to Claude Code, which compares it with the apps' data entry by entry and reports any difference.
