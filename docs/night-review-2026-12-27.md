# Night review of 27 December 2026: status and full text

The review below is Claude's, read by the owner. This table says where each item stands on 2026-12-30; the text under it is unchanged. Nothing in the review is a rule until the owner decides it. When an item is settled, log the decision and update this table.

| Items | Status |
|---|---|
| B2, B3 | Closed: both are intended (D-034) |
| B4, B5, D5 | Settled (D-035, D-037) |
| D1 | Settled: the Skill Guide says calmed takes no offensive action, enraged attacks whatever is closest, terrified flees |
| D13 | Settled: Spear, Greatsword, Battle Axe and Warhammer reach 2M, everything else 1M (D-061) |
| D2 | Settled: ward first, then armor; one per caster; front wards can be gone around; they block magic, psychic included (D-052) |
| D3 | Settled: armor an enemy wears has Condition and breaks at 0 (D-053). Open: the Condition of enemy weapons and shields (Q-037) |
| D4 | Settled: everyone may use their reaction for one D6 strike when someone leaves their melee range (D-054). Open: what creatures add to it (Q-035) |
| D6 | Settled: cover costs ranged weapons 20% accuracy and gives +2 to dodge spells that need a clear line (D-055) |
| D7 | Settled: invisible works like hiding (D-056) |
| D9 | Settled: off-hand, two-weapon and main-hand bonuses, and which weapons need two hands (D-057) |
| D10 | Settled: a failed strike costs the weapon 1 Condition, a critical hit costs the armor 1 (D-058) |
| D11 | Settled: anything with a mind counts (D-059). Open: the list of mindless creatures (Q-036) |
| D12 | Settled: 5M or 10M for the 11 spells (D-060) |
| D14 | Settled: held, pinned and stunned (D-062) |
| D15, M8 | Settled: a potion once per fight, Deep Healing without limit, and what a hit does to a stabilized character (D-063) |
| Shared names | Settled: flame stack and bleed stack (D-064). Open: Iron Will's "50% damage bonus" and Sniper's Critical's "150% damage bonus" |
| M6 | Partly: Rage, Fury and Overcharge reset at the end of combat (Skill Guide). Open: a cap |
| M14 | Partly: one summon at a time, ordered freely (guides). Open: when it acts, cards, and how a companion levels up |
| T1 | Done (D-036) |
| T14 | Done in the app: descriptions taken from the NPC Guide (pull request 2) |
| B1 | Settled: path tiers open at character levels 5, 8, 11 and 14 (D-047). The encounter table and creature levels stay as they are (D-065) |
| B6 | Settled: no change, sneak and critical damage multiply the dice and the Damage bonus (D-048) |
| B7 | Settled: the multiplier always uses the rarity printed on the ability (D-049) |
| D8 | Settled: anyone can use a weapon's Tier 0 basic attack; an unarmed strike is one D6 strike with Strength (D-051) |
| Everything else | Open: M1 to M5, M7, M9 to M13, G1 to G10, T2 to T13, T15, T16 |

---

# The review

27 December 2026. Read-only: nothing in the game or the tools was changed. Every skill, creature, rule, item and trait was read in full. Numbers come from calculations on the live data.

Items are in order of importance inside each group. Reply with the codes (for example "B1 yes, B3 option 2").

---

## 1. Break points: fix before the next long campaign

### B1. Players reach the top of a skill by level 6 or 7. Enemies are built for level 16.
A focused character has a full path (all 8 tiers) at **level 7**, or level 6 with a previous job. The enemy budget workbook assumes that at **levels 15 to 16**.
- A level 7 specialist averages about 27 damage a turn. The budget expects about 22.
- The bigger problem is what comes with it: permanent flight, Slow Time, Master Assassin and Reanimated Revenant, all by level 7.
- A character who spreads points out falls behind the same budget, so one party can hold both.

**Options:** (1) limit tiers by level, for example Path Tier 1 from level 5, then one more every 3 levels; (2) make path tiers cost 2 points; (3) keep it and rebuild the enemy budget. *I suggest 1: it is the smallest change and leaves your workbook valid.*

### B2. Mythic abilities can almost never be played
There are 36, and most are a path's final reward. A Mythic needs a Mythic card, two Legendaries, or both Epics plus the joker in a hand of three.

| Tactics training | Days with at least one Mythic, saving cards all day |
|---|---|
| None | 2% |
| Base Tier 4 | 11% |
| Commander 4 | 24% |
| Gambler 4 | 29% |
| Strategist 4 | 60% |

So most capstones need eight more points in Tactics. **Options:** (1) once per full rest, play one Mythic you know without a card; (2) let a character bank one card between fights toward a Mythic; (3) lower some capstones to Legendary. *I suggest 1.*

### B3. One skill point gives unlimited healing between fights
Outside combat there are no cards, and Basic to Uncommon abilities need no roll. Minor Healing (Restoration Tier 1) is Basic, so anyone with it heals the party fully after every fight. Imperios heal themselves fully in about 9 phases for free. This cancels the breather, potions, and the rule that a Standard fight costs a third of the party's HP.
**Option:** outside combat, healing abilities restore a limited amount per rest, or each cast spends a card.

### B4. Bosses can be summoned
Summon Grand Familiar (Path Tier 2, a Rare, possible at level 5) summons "a single level 6 or lower creature". That includes the **Bandit Lord (300 HP)** and the **Scarecrow of the Dark Harvest (320 HP)**, who take two turns a phase and stay until killed. Summoning Rift reaches 6 Bosses. Reanimated Revenant can raise a Boss at full HP. Elites are limited; Bosses are not mentioned.
**Fix:** add "not a Boss" to all three.

### B5. Gravity Shift can kill almost anything with one Rare
It pulls a target at 10M per second squared for "1 phase", with no contest, and **no rule says how long a phase lasts**. At 6 seconds that is a 180M fall, or 72D6. At 3 seconds it is still 18D6.
**Fix:** give it a distance in meters and a contest. Punishing Gravity needs the same.

### B6. Sneak and critical damage multiply the whole Damage bonus
Yesterday's Damage bonus made this sharper. One attack at level 16, where a budget Elite has 200 HP and published Bosses have 490:

| Attack | Average damage |
|---|---|
| A normal Mythic (Vidrikai's Wind Razor, Hammer of the Chosen) | 87 |
| Dahn Shard Execution with Sniper's Critical | 192 |
| Avranahn's Shadow Strike with Master Assassin | 230 |
| The same, plus Pristine Canvas and the Assassin trait | 307 |

**Options:** (1) sneak and critical damage multiply the dice only, not the bonus; (2) cap total extra damage at +100%. *I suggest 1. It reverses your ruling that criticals include the bonus, so it is your call.*

### B7. Does Disoriented make you hit harder?
Disoriented raises every ability's rarity by one, and rarity now multiplies damage. Read literally, a disoriented character's Rare becomes an Epic and gets x2. Clarity of Mind and Mechanical Savant do the reverse and would weaken the ally they help. This came in with the Damage bonus.
**Fix, one line:** "The multiplier always uses the rarity printed on the ability."

---

## 2. Missing definitions

Used in play, never defined in the rules.

| # | Term | Used by | What is missing |
|---|---|---|---|
| **D1** | **Calmed, enraged, terrified** | 17 ability entries, 16 creatures, the whole Emotion Smith and Intimidator paths | The rules say how you become one, never **what it does**. These builds have no effect to point to. |
| **D2** | **Ward** | 18 entries, the Warder path | Does armor apply first? Do several wards stack? Can one be dodged around, or hit by psychic damage? |
| **D3** | **Enemy equipment Condition** | 17 entries; most of the Gladiator path and Warhammer perks | Enemies have an armor value but no Condition, so "roll 1D4 against the target's armor" has nothing to hit. |
| **D4** | **Movement reactions** | 12 abilities and creatures avoid "triggering" them | No rule says anyone gets one for leaving melee. |
| **D5** | **How long a phase lasts** | Gravity, breath, spell durations | See B5. |
| **D6** | **Cover and concealment** | Hiding, archers | Only needed to hide. No effect on being hit. |
| **D7** | **Invisible** | 3 abilities, one of them permanent (Personal Cloak) | No effect on attacks for or against. |
| **D8** | **Fighting without training or a weapon** | Everyone | No unarmed strike, and nothing on using a weapon you never trained. A crafter or diplomat has no attack at all. |
| **D9** | **Two weapons, two hands** | Off-hand attacks, shields, Heavy Grip | Which weapons need two hands, and which tier counts when the two differ. |
| **D10** | **Your own gear wearing out** | Repairs, Condition values | Only 3 creatures damage gear, so Condition almost never drops. |
| **D11** | **"Entity with knowledge"** | 7 Sensory spells | 112 of 165 creatures have negative Knowledge. Do wolves count? |
| **D12** | **Range of the basic spells** | 11 spells, including Flames, Frost, Spark, Lightning Bolt | No range or area given. |
| **D13** | **Reach and melee range** | 22 abilities | Only given in skill summaries for two weapons. |
| **D14** | **Stunned, pinned, held** | Soul Tear, several creatures | No shared rule. |
| **D15** | **Healing someone at exactly 0 HP** | Potions, Restoration | "Downed" is 0 or below; Deep Healing covers "below 0". Can a potion bring back someone at 0? |

**Same thing, two names:** fire stack and flame stack; bleeding, bleed and blood stack. Iron Will's "50% damage bonus" and Sniper's Critical's "150% damage bonus" now read like the new Damage bonus.

---

## 3. Mechanical gaps

- **M1. Soul Caster Path Tier 2 is empty.** A point spent there gives no ability or perk. It is the only empty tier in the game.
- **M2. Strength fighters have no good defense.** Dodging uses Agility, and blocking needs a shield. With 0 Agility a dodge works 22 to 39% of the time, and it must work a third of the time just to break even, because a failure costs 1.5x damage. The One Handed Axe, Battle Axe and Warhammer have no Defensive ability. *Idea: a Strength-based Parry anyone can use.*
- **M3. Agility does too much.** It powers 6 of 10 weapons, dodging, and sneaking. High-level Bosses average below 0 Agility, so an Agility build dodges their attacks 82 to 87% of the time.
- **M4. Perfect Parry (Duelist Path Tier 1)** cancels all damage from one physical attack of Rare or lower, every phase, for free. With a dodge, a duelist can ignore most of what a physical Boss does.
- **M5. Untouchable (+10 to dodge at full health)** fails only on a natural 1, and Dance of Defiance removes the one-dodge limit.
- **M6. Rage and Fury have no cap.** Unspent Fury passes 40 by phase 7 when attacked twice a phase, and each point can become +1 armor. Nothing says whether either carries between fights.
- **M7. Free wards and healing add up.** Personal Warding, the shield ward and Self Mending together absorb about 25 a phase. A level 16 Standard enemy deals about 22 after armor.
- **M8. No one can be brought back mid-fight before Restoration Base Tier 4.** Until then a downed player sits out the rest of the combat.
- **M9. Flight at will from Path Tier 1 (Nature Breaker).** 48 of 113 non-humanoid creatures have no obvious way to reach a flyer, including every bear and crocodile.
- **M10. Starting HP is wide:** Aquilan 20, Kled 55. A Standard enemy deals about 7 after armor, so an Aquilan falls in 3 hits and a Kled in 8.
- **M11. Crafting prints money.** Materials cost 40% of an item's value and it sells for 50%, or 60% with Haggler. One PriSteel armor set turns 6,960 marks into up to 10,440.
- **M12. "Practiced" perks (Base Tier 3) stop mattering** at Path Tier 1, when the path's basic attack replaces the one they improve.
- **M13. Soul Barrage, a Basic attack, costs 2 soul shards**, worth 50 marks at a shop, every time.
- **M14. Summoned creatures have no turn rules:** when they act, who picks their ability, and whether they use cards. Summoner's Companion can "level up" with no rate given.

---

## 4. Opportunities for more interesting play

- **G1. Give emotions real effects (goes with D1).** For example: calmed can not attack first, enraged must attack the nearest, terrified must move away. This turns three paths and 16 creatures into a full control style at once.
- **G2. Break enemy armor.** Give armored enemies a Condition number, and drop their armor at 0. The Mace and Warhammer become the party's can openers, and heavy enemies become a puzzle.
- **G3. Reward teamwork with cards.** Two players paying with the same suit, or finishing a pair together, could trigger a small bonus. The deck is your most original system and players mostly use it alone. Only Commander and Side Bet touch it.
- **G4. Elemental reactions.** Stacks rarely interact. Flame on a frozen target, or shock on a wet one, would reward mixed parties.
- **G5. Boss stages.** Bosses act twice but fight the same way from full HP to zero. The Heart of the Scar already changes at half HP, and it is the most memorable one to read. Give every Boss one change.
- **G6. Something for Speech and Perception in a fight.** Outside their own skills, Perception only sets initiative and Speech does almost nothing.
- **G7. Spend Condition for power.** Let any player take 1D4 Condition on their weapon to reroll or add AP, as Overcranked Shot does. Repairs and crafting would start to matter (D10).
- **G8. Material personality.** Silv-Steel hurts shapeshifters and dwarven metals last longer. Most of the other materials are only a tier. One small trait each would make loot exciting without raising numbers.
- **G9. Use the world.** The map has 236 places and the creatures have homelands in their descriptions. Regional encounter tables would connect them.
- **G10. Milestones after the first path.** Once a path is full, later points only widen a character. A capstone at levels 10, 15 and 20 would keep the long game exciting.

---

## 5. Tools

### Fix soon
- **T1. The sheet deletes Soul Shards.** End combat and Full rest both clear them, because the sheet treats them like Rage. I tested it: 17 shards became 0. They are money. *Until it is fixed, players should track shards as a pack item.*
- **T2. The old sheet link still serves the October version.** Players on the `Primordium-Player-Sheets` link have the old traits and damage rules. The redirect files are ready in `tools/old-sheet-redirect`.
- **T3. Alter Self's skill point is not counted**, so those characters look over budget.
- **T4. Some always-on perks are not added up:** Passive Alteration Armor, Oath of Steel, Juggernaut's Endurance, Quick Start on initiative, and the resistances from Master of Fire, Unbothered and Grounded.

### Biggest improvements
- **T5. Guided level-up.** Creation is guided, but levelling is typing a number: no prompt for the new skill point, no preview, and current HP does not rise with the maximum. The Skills tab does not say what a tier gives until you buy it. *The creation screens can be reused for this.*
- **T6. A glossary in the Codex.** Tap any term (ward, chilled, AP, reach) for its meaning. It needs section 2 settled first.
- **T7. Send a character to the GM by QR code.** Shops already travel this way, but characters still need a file moved by hand.
- **T8. Let the GM tool use what creature texts already say.** It does not apply their resistances, immunities, weaknesses, or healing each phase.
- **T9. Split an enemy's strikes between targets in the GM tool.** Separate targets are central to your strikes, but an attack that is not an area can only pick one.
- **T10. Track once-per-combat, once-per-day and lasting effects on the sheet**, with wards as their own bar.
- **T11. Create characters above level 1** for new players joining a running campaign.

### Smaller
- **T12.** The sheet does not count arrows, a loaded crossbow, or weapon Condition during a fight.
- **T13.** "Basic Dagger Attack" still says three strikes after a perk makes it four. All Practiced perks do this.
- **T14.** Eight creature families have no description: Boars, Insectoids, Slimes, Mimics, Eldren, Oglenesh, Military, Citizens.
- **T15.** In light mode, the Legendary, Common and warning colors are hard to read on the page background.
- **T16.** Deleting a character can not be undone, and nothing reminds players to back up.

---

## What held up well

- **Weapon balance is close.** At the top of a path, most weapon and destruction magic paths average 24 to 30 damage a turn. Only the Battle Axe trails, at 21. The Warhammer is much the best against heavy armor, which is its job.
- **The new Damage bonus works** at every tier.
- **The economy fits.** Fight earnings cover a sword and heavy armor of the expected tier through level 20.
- **Levelling pace is steady** at about four Standard fights a level.
- **The tools are healthy.** All tests pass, and the published site's files I compared match your latest version.

## Suggested order

1. **One-line rulings:** B4, B7, B5, and the shared names under section 2.
2. **The big decision:** B1. It sets how powerful everyone is, so settle it before B2 and B6.
3. **Definitions:** D1, D2, D3, D4, D8.
4. **Quick tool fixes:** T1 to T4.
5. **Then build:** T5 and T6.

The guides are being rewritten right now, so answers to steps 1 and 3 are worth giving to Claude there before it finishes the Combat sections.

## Limits of this review

- Fights were calculated, not played. The dodge, flight and sustain points deserve a table test.
- The Mythic odds assume three fights of six turns with one breather, and one card a turn. Help from allies and Quick abilities are not counted.
- "No obvious way to reach a flyer" was judged from ability texts, so a few creatures may be miscounted.
- I did not test on a real phone.
