# Primordium 2.0: combat rules for the GM tool

The full rules are in the Game Guide 2.0 and NPC Guide 2.0. This is what the GM tool needs to apply.

## Phases, turns, and initiative
- A phase is one full round, about 6 to 10 seconds: every player and enemy takes a turn, then the phase resolves (stacks deal damage, durations tick, cooldowns count down).
- Initiative: players roll D10 + Perception (the GM types the result in). Enemies have 5 + their Perception (no roll).
- Ties: players act before enemies; between players, higher Perception first, then players choose.
- Bosses take two turns each phase (each rolls on its tactics table).
- Ambush: ambushers get a surprise phase first; ambushed characters can not use Defensive or Quick abilities in it.

## Movement and grid
- Standard movement: 5M + Speed (minimum 2M). Optional Speed roll instead: D10 + Speed, take the result, minimum 2M.
- Charge: at least 4M in a straight line toward a target, then attack it the same turn.
- Difficult terrain costs double movement.
- Grid: 1 square = 1M. Sizes: Tiny 4 per square, Small 2 per square, Average 1 square, Large 2 squares, Huge 4 squares (2x2), Massive 9 squares (3x3).
- Size modifiers: Tiny +2 dodge, -20% accuracy to target it; Small +1, -10%; Average none; Large -1, +10%; Huge -2, +20%; Massive -4, +40%.

## Enemy ability selection (D20 tactics)
Roll a D20 on the enemy's Tactics row to set the rarity of its Standard ability this turn:

| Tactics | Basic | Common | Uncommon | Rare | Epic | Legendary | Mythic |
|---|---|---|---|---|---|---|---|
| Basic | always | | | | | | |
| Fair | 1-10 | 11-16 | 17-20 | | | | |
| Good | 1-6 | 7-12 | 13-18 | 19-20 | | | |
| Great | 1-4 | 5-9 | 10-14 | 15-18 | 19-20 | | |
| Excellent | | 1-5 | 6-10 | 11-15 | 16-19 | 20 | |
| Mythic | | | 1-6 | 7-12 | 13-16 | 17-19 | 20 |

- Cooldowns after use: Rare 1 phase, Epic 2, Legendary 3, Mythic once per combat. Basic to Uncommon none.
- If every ability of the rolled rarity is on cooldown (or the enemy has none at that rarity), use another of the same rarity, otherwise drop one rarity at a time until one is usable.
- Quick and Defensive abilities are not rolled: one of each per phase.
- Disoriented enemies drop one rarity on the roll. A disoriented enemy with Basic tactics can not use abilities that turn (it may still move and dodge).

## Damage
- Beasts and non-humanoids deal their listed damage exactly (no stats added).
- Humanoids use player skills: their stat block lists a combat skill, skill tier, damage stat, and weapon tier instead of fixed attacks. The GM resolves their attacks from the Skill Guide; the tool should allow typing in a damage total.
- **Damage bonus** (players and humanoids): damage stat + weapon or magic focus tier + path tier in that skill + bonuses that always apply. It replaces the old modifier per die.
- After rolling, the attacker hands the bonus out among the attack's strikes, all on one or split. Each strike can have its own target. A failed strike takes none. The tool puts an NPC's bonus on its best strike.
- The ability's rarity multiplies the bonus: Rare x1.5, Epic x2, Legendary x3, Mythic x4. Quick and Defensive abilities and strikes from perks get half. Round down once, at the end.
- An ability that strikes over several phases (or is kept up from phase to phase) gets its rarity multiplier in the first phase only; after that it uses the plain bonus.
- Temporary bonuses (an ally's help, an elixir, a stat raised in the fight, a perk with a condition) are added once per attack after the multiplier, and are never multiplied or halved.
- Area attacks: one roll for everyone hit, and the ability's one bonus is shared out among the targets.
- Critical hits: the extra damage also counts the bonus given to that strike.
- Spells hit automatically within their listed range unless the ability says otherwise; targets may still dodge or block.
- A strike with several dice only fails if every die rolls a 1.
- Armor is subtracted from each strike (minimum 0). AP ignores that much armor per strike. Some attacks ignore armor entirely.
- Percentage bonuses add together and apply once, after the Damage bonus. Resistances add together (cap 75%), applied after armor.
- Damage types: physical and elemental are reduced by armor unless stated (shock ignores worn metal armor); psychic ignores armor; radiant ignores physical armor against undead and unholy; soul ignores physical armor; stack damage ignores armor.

## Defense
- Dodge: Agility contest against the attacker; ties go to the attacker. A failed dodge takes 1.5x damage.
- Block: roll the block die (plus shield tier) and subtract it. A natural 1 fails a block or dodge.

## Stacks and recovery
- Damaging stacks (Bleed, Flame, Poison, Acid): 1D4 each at end of phase, no modifier, ignores armor.
- Stack limit: level + 3, for players and creatures.
- Frozen: 3+ stacks = Chilled (no Defensive; Quick only as Standard). More stacks than the stack limit = frozen solid (no actions).
- Paralysis: -1 Strength and Agility per stack; more stacks than the stack limit = paralyzed (no actions).
- Calm, Anger, Fear: more stacks than half the stack limit forces a Knowledge check against 1D10 + stacks (calmed: no offensive action; enraged: attacks whatever is closest; terrified: flees; for a phase).
- Recovery: D4 on the entity's turn. Needs 4 after a new stack, dropping by 1 each phase to a minimum of 2. A 1 never recovers. Damaging stacks lose 3 or half (whichever is more); other stacks lose half.

## Dying
- At 0 HP or below a character is downed: no actions, and a 3-phase death clock starts. Each hit while downed removes a phase.
- Stabilize: an adjacent ally's Standard action and a Knowledge check of 6+ stops the clock.
- When the clock runs out, the character dies.

## Suggested target numbers (GM only)
**These are suggestions, not rules.** Use them as a starting point and adjust for the situation, the character's approach, and the story. They are kept out of the Codex and the character sheet on purpose: players should not know what a roll needs.
- Checks (D10 plus a stat and bonuses), as a guide: Easy 4, Moderate 6, Hard 8, Very Hard 10, Heroic 12 or more.
- Natural rolls: a natural 1 usually fails. A natural 10 usually succeeds, on anything you have ruled possible.
- Climbing: around 6 for a rough surface, 9 for a sheer one.
- Tracking: around 5 for fresh tracks, 8 for a day old, and 3 more for rain or hard ground.
- Traps: around 6 Strength to break free of a snare. Spotting or disarming: around 6 plus the trapper's Roguery bonus.
- Abilities outside combat (D10): around 4 for Rare, 7 for Epic, 9 for Legendary.
- Persuasion: beating the difficulty by about 5 can move an attitude two steps; failing by about 5 moves it one step worse.

## Bosses
- Boss Resolve: at the start of each of its turns, a Boss may end one condition or control effect on itself (disoriented, silenced, immobilized, frozen solid, paralyzed, or a calm, anger or fear effect). Stacks remain; only the effect ends.

## Encounter building (Game Master's Guide 2.0)
- **A creature's level is its power.** It comes from HP, armor and damage together, on one scale for every role, so a level 5 Elite is as strong as a level 5 Standard. It is not the party level the creature suits; that is listed separately ("built for party level") and sets its XP.
- **To judge a fight, add up the enemies' levels** and compare the total with the table. A Boss fighting alone counts 1.5 times its level.
- For other party sizes, use the total per player: multiply it by the number of players.

| Party level | Standard from | Hard from | Deadly from | Per player |
|---|---|---|---|---|
| 1-4 | 4 | 7 | 8 | 1 / 1.75 / 2 |
| 5-8 | 7 | 12 | 14 | 1.75 / 3 / 3.5 |
| 9-14 | 11 | 17 | 21 | 2.75 / 4.25 / 5.25 |
| 15-20 | 15 | 21 | 30 | 3.75 / 5.25 / 7.5 |
| 21-24 | 17 | 24 | 31 | 4.25 / 6 / 7.75 |

The three middle columns are for four players. Below Standard is Easy.

- Example: four level 6 players against a Bear (level 5) and two Stone Boars (level 2 each) face 9 levels, a Standard fight. The Bandit Lord (level 12) alone counts as 18: Deadly.
- Avoid enemies built for a party more than 3 levels above yours unless the fight is meant to be survived by escape.
- The table and the share-of-party-HP difficulty bands are two views of the same thing; the tool shows both.

## The adventuring day (guideline)
- A Standard fight costs a party about a third of its total HP.
- About three Standard fights between full rests, with the breather after the second.
- A fight usually spends 5 to 8 cards per player.
- A party without Restoration: keep most fights Easy or Standard and include Healing Potions in early rewards.

## Rewards
- One Standard Encounter (SE) is the XP of one Standard enemy built for the party's level.
- Marks: about 10 x party level marks per player for each SE of a fight.
- Soul shards: a trapped soul gives one per level of the creature. A vessel holds 15.
- Gear tier by party level: 1-4 Tier 0 (rarely 1); 5-8 Tier 1 (rarely 2); 9-12 Tier 2-3; 13-16 Tier 3-4; 17-20 Tier 4-5; 21+ Tier 5-7.

## GM rulings for the tool (decided by the owner, 2026-10-08)
- Diagonal movement costs 1M (every square in any direction is 1M).
- A Boss's second turn comes at the end of the phase, after everyone else.
- Stack recovery: one D4 per stack type, each with its own target number.
- Halving stacks rounds up (5 stacks lose 3). A failed dodge's 1.5x damage rounds down.
- Until abilities are tagged Quick or Defensive, every enemy ability is treated as Standard.
- Enemies are defeated at 0 HP (no death clock); only players are downed.
- Stack damage at the end of a phase does not count as a hit on a downed character.
- Damage order: armor per strike (less AP), then a failed dodge x1.5, then resistance, then block.
- A cooldown of N phases means the ability is unavailable for the next N phases (used in phase P, ready in phase P + N + 1).
- A Boss's damage budget covers both of its turns in a phase, so each ability is budgeted at half.
- Race stat arrays are in the order Strength, Agility, Knowledge, Speed, Perception, Speech.
- (2026-10-17) XP rounds halves up (replaces halves-to-even).
- (2026-10-17) Boss Resolve: when a Boss's turn starts with a condition on it, the tool offers to end one (disoriented, silenced, immobilized, frozen solid, paralyzed, calmed, enraged, terrified). Stacks stay.
- (2026-12-27) Encounter difficulty is also shown as the enemies' levels added up, against the table in Encounter building (replaces the SE budgets).

## Difficulty and XP
- Enemy XP = role multiplier x (20 + 6 x the party level the creature was built for), rounded with halves up: Minion x0.25, Standard x1, Elite x3, Boss x10 (already computed in npc-data.js). The party splits XP evenly.
- Difficulty: estimate the share of party HP an encounter takes. Easy under 15%, Standard 15-35%, Hard 35-60%, Deadly over 60%. The budget assumes player HP of 35 + 25 per 5 levels, and player damage per turn rising with level (see the Enemy Budget workbook).
