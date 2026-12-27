# Changes to bring into the written guides

The apps and the project's data hold the new rules. The written Game Guide, Skill Guide, NPC Guide and Game Master's Guide still hold the old text. This page lists every difference, old beside new, in each guide's order. The "Now" lines are exactly what the apps show. Once a guide is updated, its section here is done.

Compared with the texts as they stood on 2026-11-13 (commit 345fd22). For the reasons, see decisions D-019 to D-031 in `context/decisions.md`.

## Game Guide

### Stats

**Strength**
- Was: Physical power. Damage modifier for the One Handed Axe, Mace, Battle Axe, and Warhammer.
- Now: Physical power. Damage stat for the One Handed Axe, Mace, Battle Axe, and Warhammer.

**Agility**
- Was: Precision movement, dodging, catching. Damage modifier for the Dagger, Sword, Spear, Greatsword, Bow, and Crossbow.
- Now: Precision movement, dodging, catching. Damage stat for the Dagger, Sword, Spear, Greatsword, Bow, and Crossbow.

**Knowledge**
- Was: Critical thinking and understanding. Damage modifier for magic.
- Now: Critical thinking and understanding. Damage stat for magic.

### Making Checks

**Difficulty**
- Was: Easy 4, Moderate 6, Hard 8, Very Hard 10, Heroic 12+.
- Now: The harder the task, the higher you need to roll. The GM decides how hard it is: fresh tracks are easier to follow than day-old ones, and a rough wall is easier to climb than a sheer one.

**Natural rolls**
- Was: A natural 1 always fails. A natural 10 always succeeds on anything the GM has ruled possible.
- **Remove it.**

### Character Creation

**Skills**
- Was: 2 skill points to spend in any skills.
- Now: 2 skill points, each in a different skill.

**Starting wealth**
- Was: One D4 roll sets both starting marks and equipment condition.
- Now: Roll a D4 for your starting marks.

**Starting equipment**
- *New*
- Now: A separate D4 roll, made with your GM, sets the condition of your equipment. Your GM decides what it includes once they know your character.

### The Tactical Deck

**Outside combat**
- Was: No cards. Basic to Uncommon usually need no roll. Rare and above need a D10: about 4 for Rare, 7 for Epic, 9 for Legendary. On a failure, wait an encounter and try again.
- Now: No cards. Basic to Uncommon usually need no roll. Rare and above need a D10 roll, and the rarer the ability, the higher it must be. On a failure, wait an encounter and try again.

### Damage

**Damage bonus**
- *New*
- Now: One number for each weapon or magic you use: your damage stat, plus the tier of the weapon or magic focus in your hand, plus your path tier in that skill, plus bonuses that always apply. Shield strikes use the shield's tier. There is no roll to hit in melee.

**Using your bonus**
- *New*
- Now: After you roll an attack, hand your Damage bonus out among its strikes: all on one, or split however you like. Each strike can have its own target. Then armor comes off every strike. A failed strike can not be given any.

**Bonus by rarity**
- *New*
- Now: The rarity of the ability multiplies your Damage bonus: Rare x1.5, Epic x2, Legendary x3, Mythic x4. Quick and Defensive abilities, and strikes from perks, get half. Work it out once and round down at the end. When an ability strikes over several phases, the multiplier counts in the first phase only; after that it uses your bonus as it is.

**Temporary bonuses**
- *New*
- Now: A temporary Damage bonus comes and goes: help from an ally, an elixir, a stat raised during the fight, or a perk with a condition. Add it once per attack, after the multiplier. It is never multiplied or halved.

**Area attacks**
- *New*
- Now: Roll once for everyone in the area. You have one Damage bonus for the whole ability, shared out among everyone it hits as you choose, not given in full to each.

**Critical hits**
- *New*
- Now: The extra damage of a critical hit also counts the Damage bonus given to that strike.

**Percentages**
- Was: Percentage bonuses add together and apply once, after all flat modifiers.
- Now: Percentage bonuses add together and apply once, after the Damage bonus.

**Stack damage**
- Was: Bleed, flame, poison, and acid. Ignores armor and takes no damage modifier.
- Now: Bleed, flame, poison, and acid. Ignores armor and gets no Damage bonus.

**Damage modifier**
- Was: Strength, Agility, or Knowledge added to every die: +½ per D4 or D6, +1 per D8 to D12, +2 per D20. Add the half-modifiers for every D4 and D6 in a strike together, then round down. An attack bonus is a damage modifier: there is no roll to hit in melee, and an attack bonus adds damage.
- **Remove it.**

**Weapon tier**
- Was: A weapon adds its tier to one strike per attack. Shield strikes add the shield's tier the same way.
- **Remove it.**

### Sneak Attacks

**Sneak attack**
- Was: An attack against an unaware target. It can not be dodged or blocked, and it reveals the attacker. Bonus damage comes only from perks.
- Now: An attack against an unaware target. It can not be dodged or blocked, and it reveals the attacker. Extra damage comes only from perks.

### Dying and Death

**Stabilize**
- Was: Adjacent ally, Standard action, Knowledge check of 6+. Stops the clock; stays downed at 0 HP until healed outside combat or rested.
- Now: Adjacent ally, Standard action, Knowledge check. Stops the clock; stays downed at 0 HP until healed outside combat or rested.

### Exploration

**Climbing**
- Was: Half speed. Agility or Strength check of 6+ (rough) or 9+ (sheer); failure means a fall.
- Now: Half speed. Agility or Strength check, harder on a sheer surface than a rough one; failure means a fall.

**Traps**
- Was: Snare: Agility contest or be held until Strength 6+. Spike: D10 ignoring armor. Spot or disarm: Perception or Agility 6 + the trapper's Roguery bonus.
- Now: Snare: Agility contest or be held until a Strength check frees you. Spike: D10 ignoring armor. Spot or disarm: Perception or Agility check, harder the better the trapper is at Roguery.

**Tracking**
- Was: Perception 5+ for fresh tracks, 8+ for a day old, +3 for rain or hard ground.
- Now: Perception check. Fresh tracks are easiest to follow; age, rain, and hard ground make it harder.

**NPC attitudes**
- Was: Hostile, Unfriendly, Neutral, Friendly, Allied. A successful persuasion moves one step (two if it beats the difficulty by 5); failing by 5+ moves one step worse.
- Now: Hostile, Unfriendly, Neutral, Friendly, Allied. A successful persuasion moves one step, and a great one can move two; a bad failure moves one step worse.

### Starting wealth and equipment (tables)

Two separate D4 rolls now. The marks and the equipment texts did not change; only the shared roll did.

| D4 | Marks |
|---|---|
| 1 | 0 |
| 2 | 35 |
| 3 | 70 |
| 4 | 100 |

| D4, rolled with the GM | Equipment |
|---|---|
| 1 | Damaged: basic Tier 0 gear at half Condition. |
| 2 | Worn: basic Tier 0 gear at three quarters Condition. |
| 3 | Functional: basic Tier 0 gear in good condition. |
| 4 | Functional low-level gear (Tier 0 to 1) that supports the character's build. |

### Background traits

**Introduction**
- Was: Every character begins with 2 Background Trait points. Traits never change once selected. Some have negative costs, which grant points. Traits can raise any one stat by at most 2.
- Now: Every character begins with 2 Background Trait points and can have up to 6 traits. Traits never change once selected. Some have negative costs, which grant points. You can take one trait for each stat, one for age, one previous job, and one gameplay changing trait.

The whole list, in its new sections. **Bold** marks a new cost or text.

#### Stats

One trait for each stat, whether it raises or lowers it.

| Trait | Cost | Effect |
|---|---|---|
| Strong | 2 | +1 Strength |
| Herculean | 4 | +2 Strength |
| Weak | -1 | -1 Strength |
| Feeble | -2 | -2 Strength |
| Nimble | 2 | +1 Agility |
| Dexterous | 4 | +2 Agility |
| Dulled Reaction | -1 | -1 Agility |
| Graceless | -2 | -2 Agility |
| Knowledgable | 2 | +1 Knowledge |
| Scholarly | 4 | +2 Knowledge |
| Ignorant | -1 | -1 Knowledge |
| Quick | 1 | +1 Speed |
| Fast | 2 | +2 Speed |
| Slow | -1 | -1 Speed |
| Keen | 1 | +1 Perception |
| Razor-Sharp | 2 | +2 Perception |
| Impaired | -1 | -1 Perception |
| Smooth Talker | 1 | +1 Speech |
| Salesman | 2 | +2 Speech |
| Nervous Talker | -1 | -1 Speech |

#### Age

One at most.

| Trait | Cost | Effect |
|---|---|---|
| Young | **2** (was 1) | +10 HP |
| Old | -1 | -10 HP |
| Ancient | -2 | -20 HP |

#### Previous job

What you did before. It starts you in a skill. One at most.

| Trait | Cost | Effect |
|---|---|---|
| Soldier | 2 | **Start with Base Tier 1 in one weapon skill.** (was: +1 attack bonus with one chosen weapon.) |
| Alteration Mage | **2** (was 1) | Start with Base Tier 1 in Alteration. |
| Healer | **2** (was 1) | Start with Base Tier 1 in Restoration. |
| Illusionist | **2** (was 1) | Start with Base Tier 1 in Sensory. |
| Mage of Destruction | **2** (was 1) | Start with Base Tier 1 in Fire, Frost, or Shock. |
| Conjurer | **2** (was 1) | Start with Base Tier 1 in Soul Rifting. |

#### Other

As many as your points allow.

| Trait | Cost | Effect |
|---|---|---|
| Attractive | 1 | +2 to persuasion with characters meeting you for the first time. |
| Gladiator | **2** (was 3) | **+1 Damage bonus with all physical weapons.** (was: +1 attack bonus with all physical weapons.) |
| Fire Attuned | **1** (was 2) | **+1 Damage bonus with fire spells.** (was: +1 attack bonus with fire spells.) |
| Frost Attuned | **1** (was 2) | **+1 Damage bonus with frost spells.** (was: +1 attack bonus with frost spells.) |
| Shock Attuned | **1** (was 2) | **+1 Damage bonus with shock spells.** (was: +1 attack bonus with shock spells.) |
| Tactician | 1 | Once per combat, look at the top 3 cards of your deck and return them in any order. |
| Team Oriented | 1 | +3 to any group roll |
| Light Footed | 1 | +2 to Sneak Agility rolls |
| Marksman | 2 | +20% base accuracy (not over 90%) |
| Assassin | 2 | +50% damage on physical attacks while sneaking |
| Executioner | 1 | **Targets under 25% health take 50% more physical damage from you** (was: Targets under 10% health take 50% more physical damage from you) |
| Rage of Revenge | 1 | +50% damage to any entity that downed or killed a player character |
| Juggernaut | **2** (was 3) | +20% damage to entities with less armor than the player |
| Dualist | **1** (was 3) | **+1 temporary Damage bonus when fighting a single opponent.** (was: +1 attack bonus when fighting a single opponent.) |
| Dark Magic | 1 | +10% magic damage vs living targets |
| Faithful | 1 | +30% damage vs undead |
| Glass Cannon | 2 | Deal 25% more physical damage, and take 50% more damage from all sources. |
| Spell Sword | **3** (was 4) | You may use any Basic ability as a Quick ability by paying a Common card. |
| Wall of Steel | 1 | Heavy armor has no reduction to your movement |
| Liar | 1 | +1 to Speech while lying |
| Altered | 2 | Gain 1 stat point; it may be moved to a different stat when resting. |
| Ensign of Healing | 4 | Passively heal all allies within 10M 1D4 per phase. |

#### Gameplay changing

These change how you play, so talk to your GM first. One at most.

| Trait | Cost | Effect |
|---|---|---|
| Normal | 0 | **Player starts with the build of a standard villager with no skill points and no other background traits.** (was: Player starts with the build of a standard villager with no skill points.) |
| Void | 2 | Player can not use magic and is immune to magic. This includes healing besides potions. |
| Chaos Cursed | **1** (was 2) | Roll 1D10 as a positive modifier and 1D10 as a negative modifier for every stat. |
| Patron | **2** (was 3) | Player is devoted to a patron that provides power determined by player and GM |
| Blood for Blood | 4 | Remove combat deck. Abilities cost a share of maximum HP instead of cards: Basic 2%, Common 4%, Uncommon 8%, Rare 12%, Epic 16%, Legendary 30%, Mythic 50%. |
| Shifter | **2** (was 4) | -1 to all stats and -10 HP. Once per phase, may reduce any stat by up to 3 to add up to 3 to another. The change is visible. |
| Lycan | **4** (was 5) | Once per combat, as a Standard action, transform into the Werewolf form of the highest level at or below your own (see the Werewolves in the NPC Guide). Gain the form's HP as temporary HP and use its stats and abilities with your own deck; you can not use weapons, spells, or items. Revert as a Quick action, or when the temporary HP is gone. |

**Removed:** Sonic, Perfectly Attuned, Politician, Night Stalker, Disdain for Magic, Disdain for Barbarism, Bound Spirit.

### Races

**Avichai, special attribute**
- Was: Start with a skill point in a magic skill.
- Now: Start with one extra skill point in a magic skill. It is separate from your 2 starting points, and can not go to a skill you spent one of them on.

### Items

**Magic focus** (new). Anything held that magic can flow through: a wand, staff, orb, or instrument. It is made of the same materials as weapons, has a weapon's Condition, and its tier counts toward the Damage bonus of every magic. Prices, Tier 0 to 7: 50, 100, 200, 420, 850, 1,750, 3,600, 7,250 marks. Sold by Mage merchants.

## Skill Guide

### Sword

**Shoulder to Shoulder (Soldier Tier 1, perk)**
- Was: If within 2M of a friendly entity, the user and that entity gain +1 attack bonus and +2 armor. Only one ally may benefit at a time.
- Now: If within 2M of a friendly entity, the user and that entity gain +1 temporary Damage bonus and +2 armor. Only one ally may benefit at a time.

### Dagger

**Night Dagger (Base Tier 1, perk)**
- Was: Sneak Attacks with daggers deal 50% more damage after other modifiers (weapon bonuses, stat bonuses, etc).
- Now: Sneak Attacks with daggers deal 50% more damage after the Damage bonus.

**Unexpected Blade (Blade Dancer Tier 2, Uncommon)**
- Was: Strike twice with D8 using off-hand dagger.
- Now: Strike twice with D8+3 using off-hand dagger.

**Primordial Bladestorm (Blade Dancer Tier 4, Mythic)**
- Was: For 3 phases strike three times with D8 to all targets within melee range of your path. During this time only AOE damage can harm the user. On the second and third phases additional abilities may be used.
- Now: For 3 phases strike three times with D8 to all targets within melee range of your path. During this time only AOE damage can harm the user. On the second and third phases additional abilities may be used. The rarity multiplier counts in the first phase only.

**Shroud of Darkness (Assassin Tier 1, perk)**
- Was: Sneak Attacks with daggers now deal 100% more damage after other modifiers (weapon bonuses, stat bonuses, etc). This replaces the 50% boost from the Night Dagger perk.
- Now: Sneak Attacks with daggers now deal 100% more damage after the Damage bonus. This replaces the 50% boost from the Night Dagger perk.

**Master Assassin (Assassin Tier 4, perk)**
- Was: Sneak Attacks with daggers now deal 200% more damage after other modifiers (weapon bonuses, stat bonuses, etc). This replaces the 100% boost from the Shroud of Darkness perk.
- Now: Sneak Attacks with daggers now deal 200% more damage after the Damage bonus. This replaces the 100% boost from the Shroud of Darkness perk.

### One Handed Axe

**Butcher Strike (Base Tier 3, Rare)**
- Was: Strike once with D12. Apply one bleeding stack and an additional bleeding stack per 5 damage dealt to the target.
- Now: Strike once with D12. Apply one bleeding stack and an additional bleeding stack per 8 damage dealt to the target.

**Tang of Blood (Bloodletter Tier 1, perk)**
- Was: Gain a +1 attack bonus per bleeding stack an entity has.
- Now: Gain a +1 temporary Damage bonus per bleeding stack an entity has.

**Blood Reckoning (Bloodletter Tier 2, Rare)**
- Was: Strike twice with D12 to all entities within melee range. Apply one bleeding stack per 8 damage dealt.
- Now: Strike twice with D12+2 to all entities within melee range. Apply one bleeding stack per 8 damage dealt.

**World Cleaver (Berserker Tier 4, Rare)**
- Was: Expend 15 rage. Strike once with 2D20+20. Strike once with D20+10 to all entities in a 90 degree 5M long arc from initial target.
- Now: Expend 15 rage. Strike once with 2D20+20. Strike once with D20+20 to all entities in a 90 degree 5M long arc from initial target.

### Mace

**Permanent Silence (Inquisitor Tier 1, perk)**
- Was: Gain a +2 attack bonus to weakened, silenced or disoriented entities.
- Now: Gain a +2 temporary Damage bonus to weakened, silenced or disoriented entities.

**Arena Champion (Gladiator Tier 4, perk)**
- Was: All friendly player entities within sight of the user, including the user, gain +15 HP, +1 to attack, and +2 to armor. Additionally, the user gains +5 HP and +1 to armor for every friendly entity gaining inspiration from the user.
- Now: All friendly player entities within sight of the user, including the user, gain +15 HP, +1 temporary Damage bonus, and +2 to armor. Additionally, the user gains +5 HP and +1 to armor for every friendly entity gaining inspiration from the user.

### Spear

**Strike True (Base Tier 3, perk)**
- Was: Attacks with the spear gain +2 attack bonus to targets that are weakened, disoriented, frozen, fleeing, paralyzed, or enraged.
- Now: Attacks with the spear gain +2 temporary Damage bonus to targets that are weakened, disoriented, frozen, fleeing, paralyzed, or enraged.

**Battlefield Sweep (Base Tier 4, Epic)**
- Was: Strike three times with D8. Damage up to 3 targets within reach.
- Now: Strike three times with D8+2. Damage up to 3 targets within reach.

**Charging Impalement (Dragoon Tier 2, Uncommon)**
- Was: Strike once with D20. Attack gains bonus AP and damage equal to one speed roll (if player speed = 5 and they roll an 8, the attack would gain 5+8 AP and Damage).
- Now: Strike once with D20. Attack gains AP and a temporary Damage bonus equal to one speed roll (if player speed = 5 and they roll an 8, the attack would gain 5+8 to both).

**Piercing Lance (Dragoon Tier 3, Epic)**
- Was: Strike once with D20+5. Attack gains AP and damage equal to one speed roll (if player speed = 5 and they roll an 8, the attack would gain 5+8 AP and Damage). If used as a ranged attack all of the above remains true but also roll 1D10 for accuracy check. Base Accuracy is 90% at 10M and is reduced by 20% per additional 5M.
- Now: Strike once with D20+5. Attack gains AP and a temporary Damage bonus equal to one speed roll (if player speed = 5 and they roll an 8, the attack would gain 5+8 to both). If used as a ranged attack all of the above remains true but also roll 1D10 for accuracy check. Base Accuracy is 90% at 10M and is reduced by 20% per additional 5M.

**Heaven’s Fall (Dragoon Tier 4, Mythic)**
- Was: Leap up to the distance of 2 speed rolls. Strike once with 2D20. Attack gains AP and damage equal to the combined speed rolls. Strike once with D10 to all entities that are within 3M of the leapt line.
- Now: Leap up to the distance of 2 speed rolls. Strike once with 2D20. Attack gains AP and a temporary Damage bonus equal to the combined speed rolls. Strike once with D10 to all entities that are within 3M of the leapt line.

**Weapon of the People (Sentinel Tier 1, perk)**
- Was: Provide a +1 attack bonus to all friendly characters within 10M.
- Now: Provide a +1 temporary Damage bonus to all friendly characters within 10M.

**Intercepting Thrust (Sentinel Tier 2, Rare)**
- Was: Strike once with D10. Target must roll strength check against user’s roll (with attack bonuses). If damage is higher the attack fails. If the target succeeds, the user is targeted for the intercepted attack.
- Now: Strike once with D10. Target must roll strength check against user’s roll (with Damage bonus). If damage is higher the attack fails. If the target succeeds, the user is targeted for the intercepted attack.

**Sweeping Whirlwind (Sentinel Tier 3, Rare)**
- Was: Strike once with D20 to all enemies in reach in a 180° arc. All entities in a 180° arc extending 5M roll strength against users strike, if the strength roll fails, entity is pushed back 2M.
- Now: Strike once with D20+5 to all enemies in reach in a 180° arc. All entities in a 180° arc extending 5M roll strength against users strike, if the strength roll fails, entity is pushed back 2M.

### Greatsword

**Awe Inspiring Weapon (Base Tier 3, perk)**
- Was: When the user kills an enemy, all friendly characters within view range gain +1 attack bonus for their next ability.
- Now: When the user kills an enemy, all friendly characters within view range gain +1 temporary Damage bonus for their next ability.

**Aggressive Parry (Knight Tier 2, Rare)**
- Was: Strike once with D20+5. If strike damage total is higher than the incoming attack, deal damage to the enemy. If strike damage total is lower than the incoming attack, reduce damage from attack by rolled strike.
- Now: Strike once with D20+10. If strike damage total is higher than the incoming attack, deal damage to the enemy. If strike damage total is lower than the incoming attack, reduce damage from attack by rolled strike.

**King’s Guard Vortex (Knight Tier 4, Mythic)**
- Was: Strike once with 2D12. Damages all enemies within 2M. All enemies within 5M are pulled 2M closer (but not overlapping another character). While performing King’s Guard Vortex armor is increased by 4 and the user is immune to actions that would prevent continuation of the attack. May perform this ability for 3 phases continuously.
- Now: Strike once with 2D12. Damages all enemies within 2M. All enemies within 5M are pulled 2M closer (but not overlapping another character). While performing King’s Guard Vortex armor is increased by 4 and the user is immune to actions that would prevent continuation of the attack. May perform this ability for 3 phases continuously. The rarity multiplier counts in the first phase only.

### Battle Axe

**Leaping Chop (Base Tier 2, Rare)**
- Was: Strike once with D12 +1D6 per 2.5M fallen before striking. Apply one bleeding stack per 8 damage dealt to the target.
- Now: Strike once with D12 +1D6 per 2.5M fallen before striking. Apply one bleeding stack per 12 damage dealt to the target.

**Pain Invigoration (Base Tier 3, perk)**
- Was: Gain +1 attack bonus for user’s next phase per damaging attack against user. Stacks up to max of +3 attack bonus.
- Now: Gain +1 temporary Damage bonus for user’s next phase per damaging attack against user. Stacks up to max of +3 temporary Damage bonus.

**Cleaving Blows (Base Tier 4, Epic)**
- Was: Strike twice with D12. Apply one bleeding stack per 8 damage dealt to the target.
- Now: Strike twice with D12. Apply one bleeding stack per 12 damage dealt to the target.

**Barbarian’s Gambit (Barbarian Tier 3, Rare)**
- Was: Roll D10 with no modifiers against target’s D10 roll of the same nature. If the target rolls higher they strike once with a basic attack. If the user rolls higher they strike once with 2D20 +1D20 per 5 fury expended. Apply one bleeding stack per 10 damage dealt to the target.
- Now: Roll D10 with no modifiers against target’s D10 roll of the same nature. If the target rolls higher they strike once with a basic attack. If the user rolls higher they strike once with 2D20+5, +1D20 per 5 fury expended. Apply one bleeding stack per 10 damage dealt to the target.

**Legacy of War (Barbarian Tier 4, Epic)**
- Was: Expend 25 Fury and 50% of current HP. Strike once with 4D20+10. All enemies within reach are hit. Apply one bleeding stack per 10 damage dealt to a target.
- Now: Expend 25 Fury and 50% of current HP. Strike once with 4D20+30. All enemies within reach are hit. Apply one bleeding stack per 10 damage dealt to a target.

**Executioner's Chop (Executioner Tier 1, Basic)**
- Was: Strike once with D12+D4. Apply one bleeding stack per 10 damage dealt. Deals 2 additional damage to targets below 50% HP.
- Now: Strike once with D12+D4. Apply one bleeding stack per 10 damage dealt. Gain +2 temporary Damage bonus against targets below 50% HP.

**Mark for Execution (Executioner Tier 2, Rare)**
- Was: User’s attacks against marked target gain +2 attack bonus. If user kills marked target they may mark a new target as a quick ability.
- Now: User’s attacks against marked target gain +2 temporary Damage bonus. If user kills marked target they may mark a new target as a quick ability.

### Warhammer

**Crushing Strike (Base Tier 1, Common)**
- Was: Strike once with D10. Apply 5AP to strike. AP exceeding the target's armor is dealt as bonus damage.
- Now: Strike once with D10. Apply 5AP to strike. AP exceeding the target's armor is dealt as extra damage.

**Purpose of Steel (Base Tier 2, perk)**
- Was: Gain an attack bonus of 1 against targets wearing crafted armor.
- Now: Gain +1 temporary Damage bonus against targets wearing crafted armor.

**Ground Pound (Base Tier 4, Uncommon)**
- Was: Strike once with D8. Apply 5AP to strike. Damage is applied to up to 3 entities within 2M radius of the user.
- Now: Strike once with D12. Apply 5AP to strike. Damage is applied to up to 3 entities within 2M radius of the user.

**Rallying Bell (Warlord Tier 1, perk)**
- Was: Whenever you damage a target’s armor all allies within 10M receive +1 attack bonus on any attack they use in their next phase.
- Now: Whenever you damage a target’s armor all allies within 10M receive +1 temporary Damage bonus on any attack they use in their next phase.

**Arc of Destruction (Warlord Tier 2, Rare)**
- Was: Strike once with D20. Apply 8AP to strike. Strike hits all enemies in a 2M 180° arc. All enemies must roll strength against the user. Upon failure they are thrown back one meter per difference in strength roll.
- Now: Strike once with D20+5. Apply 8AP to strike. Strike hits all enemies in a 2M 180° arc. All enemies must roll strength against the user. Upon failure they are thrown back one meter per difference in strength roll.

**Sundering Hammerfall (Warlord Tier 3, Legendary)**
- Was: Strike once with 2D20+10. Apply 10 AP to strike. Bonus from strength is doubled. Damage is dealt to the target and their equipped armor. If their armor breaks, it explodes striking once with D12 damage to all enemies within 5M.
- Now: Strike once with 2D20+10. Apply 10 AP to strike. Strength counts twice in the Damage bonus. Damage is dealt to the target and their equipped armor. If their armor breaks, it explodes striking once with D12 damage to all enemies within 5M.

**Heavy Grip (Juggernaut Tier 2, perk)**
- Was: The user may wield a warhammer one-handed. If wielded two-handed gain +1 attack bonus.
- Now: The user may wield a warhammer one-handed. If wielded two-handed gain +1 Damage bonus.

### Bow

**Mark Target (Base Tier 2, Common)**
- Was: Strike once with D10. Strike is ranged with base accuracy. Expends 1 arrow. Upon damaging the target, all allies gain +2 attack bonus against the marked target on their next attack against them within 3 phases.
- Now: Strike once with D10. Strike is ranged with base accuracy. Expends 1 arrow. Upon damaging the target, all allies gain +2 temporary Damage bonus against the marked target on their next attack against them within 3 phases.

**Piercing Shot (Base Tier 4, Uncommon)**
- Was: Strike once with D10. Strike is ranged with base accuracy. Strike pierces up to 3 targets in a straight line dealing damage to each of them. Expends 1 arrow.
- Now: Strike once with D10+3. Strike is ranged with base accuracy. Strike pierces up to 3 targets in a straight line dealing damage to each of them. Expends 1 arrow.

**Dahn Shard Execution (Marksman Tier 4, Mythic)**
- Was: Strike once with 2D20. Strike is ranged with 100% accuracy and range of up to 100M. Shot is a guaranteed critical hit. Deal 50% more after all other modifiers if the target is under 50% HP. Expends 1 arrow.
- Now: Strike once with 2D20. Strike is ranged with 100% accuracy and range of up to 100M. Shot is a guaranteed critical hit. Deal 50% more after the Damage bonus and critical damage if the target is under 50% HP. Expends 1 arrow.

### Crossbow

**Overcranked Shot (Machinist Tier 2, Uncommon)**
- Was: Strike once with 2D20. Crossbow takes 1D4 damage to condition. Strike is ranged with base accuracy. Expends 1 bolt.
- Now: Strike once with 3D20. Crossbow takes 1D4 damage to condition. Strike is ranged with base accuracy. Expends 1 bolt.

**Heavy Weapon Expert (Heavy Infantry Tier 1, perk)**
- Was: User gains 50% of their strength bonus rounded down for all crossbow strikes. For example, if a user has 2 agility, 4 strength, and a tier 2 crossbow their modifier would go from 4 to 6 with the addition of half their strength bonus.
- Now: User adds 50% of their Strength, rounded down, to their crossbow Damage bonus. For example, if a user has 2 agility, 4 strength, and a tier 2 crossbow their Damage bonus would go from 4 to 6 (before path tiers).

**Armored Artillery (Heavy Infantry Tier 2, perk)**
- Was: User gains 50% of their armor tier as a bonus to their damage modifier. For example having tier 4 armor would increase the user’s damage modifier by 2.
- Now: User gains 50% of their armor tier as part of their crossbow Damage bonus. For example having tier 4 armor would increase the user’s crossbow Damage bonus by 2.

**Fortified Siege Engine (Heavy Infantry Tier 3, Rare)**
- Was: User must be braced. Strike once with D20 to every enemy in a 20M straight line. Crossbow is reloaded after the strike. Expends 1 bolt.
- Now: User must be braced. Strike once with D20+5 to every enemy in a 20M straight line. Crossbow is reloaded after the strike. Expends 1 bolt.

**Siege Wall (Heavy Infantry Tier 4, perk)**
- Was: Your armor is increased by half your crossbow damage modifier. Note this armor is not counted while calculating bonus from Armored Artillery perk. For example, a user with 2 agility, 4 strength, a tier 2 crossbow, and tier 4 armor would have a crossbow damage modifier of 2 + (4/2) + 2 + (4/2) = 8. This would now also increase their armor rating by half that value or 4.
- Now: Your armor is increased by half your crossbow Damage bonus, not counting path tiers. Note this armor is not counted while calculating bonus from Armored Artillery perk. For example, a user with 2 agility, 4 strength, a tier 2 crossbow, and tier 4 armor would have a crossbow Damage bonus of 2 + (4/2) + 2 + (4/2) = 8 before path tiers. This would now also increase their armor rating by half that value or 4.

### Shield

**Stalwart Block (Base Tier 3, Uncommon)**
- Was: Block 1D20 from a single attack. Upon blocking 20+ damage, reduce attackers attack bonus by 3 for the next phase. Fails on rolls of 1.
- Now: Block 1D20 from a single attack. Upon blocking 20+ damage, reduce the attacker's Damage bonus by 3 for the next phase. Fails on rolls of 1.

**Mastery Block (Base Tier 4, Epic)**
- Was: Block 1D20 from every attack against the user for one phase. Upon blocking 20+ damage, reduce attackers attack bonus by 3 for the next phase. Fails on rolls of 1.
- Now: Block 1D20 from every attack against the user for one phase. Upon blocking 20+ damage, reduce the attacker's Damage bonus by 3 for the next phase. Fails on rolls of 1.

**Weighted Rim (Shieldbreaker Tier 1, perk)**
- Was: Shield strikes add the shield's tier to one strike, as a weapon would.
- Now: Shield strikes add the shield's tier to the Damage bonus, as a weapon would.

### Fire Magic

**Scorching Executioner (Incineration Mage Tier 2, perk)**
- Was: Gain a +4 damage modifier to targets below 30% HP.
- Now: Gain a +4 temporary Damage bonus to targets below 30% HP.

**Beam of Incineration (Incineration Mage Tier 4, Mythic)**
- Was: Strike once with 3D10. 25M range. Rolls of 20-27 are increased by 50%. Rolls of 28+ are increased by 100%. As long as the user is not incapacitated and does not move, they may continue to cast every phase without using another card.
- Now: Strike once with 3D10. 25M range. Rolls of 20-27 are increased by 50%. Rolls of 28+ are increased by 100%. As long as the user is not incapacitated and does not move, they may continue to cast every phase without using another card. The rarity multiplier counts in the first phase only.

### Frost Magic

**Ice Spike (Base Tier 1, Uncommon)**
- Was: Strike once with D10. 10M range. Attacks that would deal 8 or more damage after modifiers and reductions deal 50% more damage. Deals physical damage.
- Now: Strike once with D10. 10M range. Attacks that would deal 8 or more damage after the Damage bonus and reductions deal 50% more damage. Deals physical damage.

**Icy Spear (Base Tier 3, Uncommon)**
- Was: Strike once with D12. 10M range. Attacks that would deal 8 or more damage after modifiers and reductions deal 50% more damage and pierce the target dealing 50% damage to an entity behind the initial target. Deals physical damage.
- Now: Strike once with D12. 10M range. Attacks that would deal 8 or more damage after the Damage bonus and reductions deal 50% more damage and pierce the target dealing 50% damage to an entity behind the initial target. Deals physical damage.

**Shard Blast (Base Tier 4, Common)**
- Was: Strike once with D12 in 2M AOE around the user. Apply 1 frozen stack to all affected entities.
- Now: Strike once with D12+3 in 2M AOE around the user. Apply 1 frozen stack to all affected entities.

**Icy Volley (Base Tier 4, Rare)**
- Was: Strike three times with D12. 10M range. Attacks that would deal 8 or more damage after modifiers and reductions deal 50% more damage and pierce the target dealing 50% damage to an entity behind the initial target. Deals physical damage.
- Now: Strike three times with D12. 10M range. Attacks that would deal 8 or more damage after the Damage bonus and reductions deal 50% more damage and pierce the target dealing 50% damage to an entity behind the initial target. Deals physical damage.

**Eternal Winter (Cryomancer Tier 4, Mythic)**
- Was: Strike once with 2D10 and apply 1 frozen stack to all entities within 4M of caster in whatever arch around themselves they choose (this means they can cast this just in front of them, all around them, or some in-between arch). As long as the user is not incapacitated and does not move, they may continue to cast every phase with increasing effects without using another card. Each phase increase the number of D10 rolled by 1, applied frozen stacks by 1, and the radius by 2M up to a maximum of 5D10, 4 frozen stacks, and 10M radius at 5 sustained phases.
- Now: Strike once with 2D10 and apply 1 frozen stack to all entities within 4M of caster in whatever arch around themselves they choose (this means they can cast this just in front of them, all around them, or some in-between arch). As long as the user is not incapacitated and does not move, they may continue to cast every phase with increasing effects without using another card. Each phase increase the number of D10 rolled by 1, applied frozen stacks by 1, and the radius by 2M up to a maximum of 5D10, 4 frozen stacks, and 10M radius at 5 sustained phases. The rarity multiplier counts in the first phase only.

**Frost Shard (Cryolancer Tier 1, Basic)**
- Was: Strike twice with D8. 10M range. Strikes that would deal 8 or more damage after modifiers and reductions deal 50% more damage. Deals physical damage.
- Now: Strike twice with D8. 10M range. Strikes that would deal 8 or more damage after the Damage bonus and reductions deal 50% more damage. Deals physical damage.

**Shatter Lance (Cryolancer Tier 2, Rare)**
- Was: Strike once with 3D6 and 4AP. 10M range. Attacks that would deal 12 or more damage after modifiers and reductions deal 50% more damage and pierce the target dealing 50% damage to any entity in 90 degree 3M arch behind the initial target. Deals physical damage.
- Now: Strike once with 3D6 and 4AP. 10M range. Attacks that would deal 12 or more damage after the Damage bonus and reductions deal 50% more damage and pierce the target dealing 50% damage to any entity in 90 degree 3M arch behind the initial target. Deals physical damage.

**Shard Storm (Cryolancer Tier 3, Epic)**
- Was: Strike 6 times with D6 to all entities within a 2.5M AOE of a selected area you can see or sense within 15M. Strikes that would deal 6+ damage after modifiers and reductions deal 50% more damage. Deals physical damage.
- Now: Strike 6 times with D6 to all entities within a 2.5M AOE of a selected area you can see or sense within 15M. Strikes that would deal 6+ damage after the Damage bonus and reductions deal 50% more damage. Deals physical damage.

**Glacial Spear (Cryolancer Tier 4, Mythic)**
- Was: Form the projectile in a space it will fit within 10M of the user at 2M long and 1M wide. Then launch it in a straight 10M line in any direction. Strike once with 3D20 and 10AP against the first target impacted. They roll strength against 1D20+users knowledge bonus. If they lose they are pinned and fly backwards the full distance of the line before the projectile detonates. On detonation strike once with D20 and apply 1 frozen stack in AOE of 3M. Deals physical damage.
- Now: Form the projectile in a space it will fit within 10M of the user at 2M long and 1M wide. Then launch it in a straight 10M line in any direction. Strike once with 3D20 and 10AP against the first target impacted. They roll strength against 1D20 plus the user's Knowledge. If they lose they are pinned and fly backwards the full distance of the line before the projectile detonates. On detonation strike once with D20 and apply 1 frozen stack in AOE of 3M. Deals physical damage.

**Frozen Weapon (Cryolancer Tier 4, Common)**
- Was: Users can create and maintain up to 4 permafrost weapons with a +3 modifier. Wielders without frost resistance have a 50% chance to gain one frozen stack per phase while wielding permafrost weapons. Users must be within 50M of permafrost weapons or they dissipate.
- Now: Users can create and maintain up to 4 permafrost weapons with a +3 temporary Damage bonus. Wielders without frost resistance have a 50% chance to gain one frozen stack per phase while wielding permafrost weapons. Users must be within 50M of permafrost weapons or they dissipate.

### Shock Magic

**Chain Lightning (Base Tier 2, Rare)**
- Was: Strike once with D10 ignoring metal armor. 10M range. The bolt jumps to another target after the first having pre-mitigation damage reduced by 2 each time until it is less than or equal to zero. It can not hit the same target twice. Attacks on targets with static stacks discharge a stack for 1D6 ignoring metal armor.
- Now: Strike once with D10 ignoring metal armor. 10M range. The bolt jumps to another target after the first, with the number rolled reduced by 2 each time, until it is zero or less. It can not hit the same target twice. The Damage bonus is shared among the targets, like an area attack. Attacks on targets with static stacks discharge a stack for 1D6 ignoring metal armor.

**Static Bolt (Base Tier 2, Rare)**
- Was: Strike once with D4 ignoring metal armor. 10M range. The target must be touching the ground. Apply static stacks equal to the damage done to the target.
- Now: Strike once with D4 ignoring metal armor. 10M range. The target must be touching the ground. If it deals damage, apply static stacks equal to the number rolled on the die.

**Conductive Discharge (Storm Mage Tier 1, perk)**
- Was: When the user discharges static stacks, the discharge uses the user's Knowledge damage modifier.
- Now: When the user discharges static stacks, the discharge adds the user's Shock Magic Damage bonus once.

**Static Shielding (Storm Mage Tier 4, perk)**
- Was: When the user is attacked by an enemy with static stacks applied by the user, they receive a -1 modifier per static stack.
- Now: When the user is attacked by an enemy with static stacks applied by the user, their Damage bonus is 1 lower per static stack.

**Flash Point Discharge (Overcharge Caster Tier 4, Mythic)**
- Was: Expends all stored stacks of overcharge. Strike once with 3D10 to all entities in a straight line ignoring metal armor. 10M range. Gain a +1 modifier for every stack of overcharge expended. If at least 5 stacks were expended, range is increased to 25M. If at least 8 stacks were expended, all entities within 1.5M of the spell are damaged. If at least 12 stacks were expended, spell is cast in a 25M 45 degree arc. If at least 16 stacks were expended, the user may instead flash in front of a single target, and strike once at melee range for 3D12 ignoring metal armor.
- Now: Expends all stored stacks of overcharge. Strike once with 3D10 to all entities in a straight line ignoring metal armor. 10M range. Gain a +1 temporary Damage bonus for every stack of overcharge expended. If at least 5 stacks were expended, range is increased to 25M. If at least 8 stacks were expended, all entities within 1.5M of the spell are damaged. If at least 12 stacks were expended, spell is cast in a 25M 45 degree arc. If at least 16 stacks were expended, the user may instead flash in front of a single target, and strike once at melee range for 3D12 ignoring metal armor.

### Soul Rifting Magic

**Soul Tear (Soul Caster Tier 3, Rare)**
- Was: Strike once with D20 against a living target ignoring all resistance and armor (gains no bonus from users attack or knowledge modifiers). If the target is over level 4, gain 3 soul shards. Targets under level 3 are stunned for a phase and are unable to act. If a target under level 10 dies within 4 phases, trap their soul in an appropriate vessel.
- Now: Strike once with D20 against a living target ignoring all resistance and armor (gains no Damage bonus). If the target is over level 4, gain 3 soul shards. Targets under level 3 are stunned for a phase and are unable to act. If a target under level 10 dies within 4 phases, trap their soul in an appropriate vessel.

**Trap of Unyielding Damnation (Soul Caster Tier 4, Mythic)**
- Was: User creates a 50M^2 continuous zone of soul trapping for 5 phases. Entities under level 15 within the zone or that enter the zone are soul trapped if they die while the zone is active. When cast, place 3 marks on every living entity within the zone. Every phase the zone is active places a mark on living entities within it. If the number of marks is higher than their level they are executed and soul trapped. At the end of 5 phases, strike once with D10 per mark on each living entity ignoring all resistances and armor (gains no bonus from users attack or knowledge modifiers).
- Now: User creates a 50M^2 continuous zone of soul trapping for 5 phases. Entities under level 15 within the zone or that enter the zone are soul trapped if they die while the zone is active. When cast, place 3 marks on every living entity within the zone. Every phase the zone is active places a mark on living entities within it. If the number of marks is higher than their level they are executed and soul trapped. At the end of 5 phases, strike once with D10 per mark on each living entity ignoring all resistances and armor (gains no Damage bonus).

**Reanimated Revenant (Necromage Tier 4, Mythic)**
- Was: Soul rift the bones and soul of a previously living entity the user took part in killing up to level 15. Reanimate it with 100% HP and base stats. Upon summoning it cause a shockwave of poisonous damage striking once with D20 to all entities within 10M not marked as protected by the user. Revenant causes one strike of D12 poison damage to all living entities not marked as protected by the user within 3M of it every phase. After losing 50% of its HP or being reanimated for 5 phases, the revenant becomes enraged gaining an additional ability use each phase. Reanimated entity is dispelled after 10 phases.
- Now: Soul rift the bones and soul of a previously living entity the user took part in killing up to level 15. Reanimate it with 100% HP and base stats. Upon summoning it cause a shockwave of poisonous damage striking once with D20 to all entities within 10M not marked as protected by the user. Revenant causes one strike of D12 poison damage to all living entities not marked as protected by the user within 3M of it every phase. After losing 50% of its HP or being reanimated for 5 phases, the revenant becomes enraged gaining an additional ability use each phase. Reanimated entity is dispelled after 10 phases. The rarity multiplier counts in the first phase only.

### Sensory Magic

**Curse of Knowledge (Mage Breaker Tier 4, Mythic)**
- Was: User targets a single entity with knowledge. For 6 phases they take 1 strike 2D20 psychic damage each phase if they do not cast a magic ability. If the magic ability is rare or lower they still take 1 strike D20 psychic damage. If they cast a magic ability the user may redirect, dissipate, or delay its reaction for one phase if they beat the target in a knowledge roll.
- Now: User targets a single entity with knowledge. For 6 phases they take 1 strike 2D20 psychic damage each phase if they do not cast a magic ability. If the magic ability is rare or lower they still take 1 strike D20 psychic damage. If they cast a magic ability the user may redirect, dissipate, or delay its reaction for one phase if they beat the target in a knowledge roll. The rarity multiplier counts in the first phase only.

### Alteration Magic

**Empower Weapon (Base Tier 2, Rare)**
- Was: User targets a weapon within 10M. The next attack ability that utilizes the weapon gains a +6 modifier.
- Now: User targets a weapon within 10M. The next attack ability that utilizes the weapon gains +6 temporary Damage bonus.

**Stone Lance (Transmuter Tier 3, Rare)**
- Was: Form a stone lance and launch it up to 10M at a target for 1 strike 2D20 damage with 4AP. Requires stone to form the lance.
- Now: Form a stone lance and launch it up to 10M at a target for 1 strike 2D20+5 damage with 4AP. Requires stone to form the lance.

**Chosen Weapon (Battle Alterer Tier 2, perk)**
- Was: User gains +1 modifier with any physical weapon they wield.
- Now: User gains +1 Damage bonus with any physical weapon they wield.

### Restoration Magic

**Protector’s Wall (Warder Tier 4, Mythic)**
- Was: User creates a ward spanning 10M. 10M is continuous but can curve as the user wills it and shift by the user's will. This ward has 250 HP. User can continually cast the ward each phase replenishing 50HP per phase. Projectiles and spells from allies that pass through the ward gain a +3 modifier. All entities marked as allies that can be considered behind the ward are healed for 1D10 per phase.
- Now: User creates a ward spanning 10M. 10M is continuous but can curve as the user wills it and shift by the user's will. This ward has 250 HP. User can continually cast the ward each phase replenishing 50HP per phase. Projectiles and spells from allies that pass through the ward gain +3 temporary Damage bonus. All entities marked as allies that can be considered behind the ward are healed for 1D10 per phase.

### Knowledge

**Master Scholar (Scholar Tier 4, perk)**
- Was: Analyze also reveals the target's level and current HP. Allies within 10M gain +1 attack bonus against the analyzed target until the end of the phase.
- Now: Analyze also reveals the target's level and current HP. Allies within 10M gain +1 temporary Damage bonus against the analyzed target until the end of the phase.

### Speed

**Momentum (Charger Tier 1, perk)**
- Was: When the user charges, the first strike of their attack deals bonus damage equal to their Speed.
- Now: When the user charges, the first strike of their attack gains a temporary Damage bonus equal to their Speed.

**Crushing Momentum (Charger Tier 4, perk)**
- Was: Momentum's bonus damage is doubled, and the first strike of a charge gains AP equal to the user's Speed.
- Now: Momentum's temporary Damage bonus is doubled, and the first strike of a charge gains AP equal to the user's Speed.

### Roguery

**Ambusher (Shadow Tier 2, perk)**
- Was: The first strike of a sneak attack by the user deals bonus damage equal to their Agility.
- Now: The first strike of a sneak attack by the user gains a temporary Damage bonus equal to their Agility.

## NPC Guide

**Bandit Lord (attributes)**
- Was: Rally the Band: Quick, once per combat. Every allied outlaw within 10M may immediately move up to 3M and gains +1 attack bonus until the end of the phase. Call for Ransom: When a player character is downed within its sight, the Bandit Lord may order them taken alive. Its allies stop attacking that character, and the GM may let the party bargain for them after the fight. Boss: takes two turns each phase (each rolls on its tactics table). Usually fights with a Bandit Lieutenant and a band of Bandits nearby.
- Now: Rally the Band: Quick, once per combat. Every allied outlaw within 10M may immediately move up to 3M and gains +1 temporary Damage bonus until the end of the phase. Call for Ransom: When a player character is downed within its sight, the Bandit Lord may order them taken alive. Its allies stop attacking that character, and the GM may let the party bargain for them after the fight. Boss: takes two turns each phase (each rolls on its tactics table). Usually fights with a Bandit Lieutenant and a band of Bandits nearby.

**Ash Corsair Warlord (attributes)**
- Was: War Horn: Quick, once per combat. Every allied Ash Corsair within 10M gains +2 attack bonus until the end of the phase. 50% resistant to all poisons and toxins. +4 to speech for intimidation speech rolls.
- Now: War Horn: Quick, once per combat. Every allied Ash Corsair within 10M gains +2 temporary Damage bonus until the end of the phase. 50% resistant to all poisons and toxins. +4 to speech for intimidation speech rolls.

Humanoids that fight with player skills use the same Damage bonus: damage stat + weapon tier + path tier.

## Game Master's Guide

Target numbers are now only here, as suggestions. New section:

### Suggested target numbers (GM only)
**These are suggestions, not rules.** Use them as a starting point and adjust for the situation, the character's approach, and the story. They are kept out of the Codex and the character sheet on purpose: players should not know what a roll needs.
- Checks (D10 plus a stat and bonuses), as a guide: Easy 4, Moderate 6, Hard 8, Very Hard 10, Heroic 12 or more.
- Natural rolls: a natural 1 usually fails. A natural 10 usually succeeds, on anything you have ruled possible.
- Climbing: around 6 for a rough surface, 9 for a sheer one.
- Tracking: around 5 for fresh tracks, 8 for a day old, and 3 more for rain or hard ground.
- Traps: around 6 Strength to break free of a snare. Spotting or disarming: around 6 plus the trapper's Roguery bonus.
- Abilities outside combat (D10): around 4 for Rare, 7 for Epic, 9 for Legendary.
- Persuasion: beating the difficulty by about 5 can move an attitude two steps; failing by about 5 moves it one step worse.

Other places to change:

- **Humanoids:** they use the same Damage bonus as players (the Game Guide's Damage section above). The old modifier per die is gone from here too.
- **Starting equipment:** the GM rolls the D4 with the player and decides what the equipment includes, after hearing about the character.
- **Shops:** Mage merchants also sell the Magic focus.
- **Enemy budgets:** the numbers stay. They were worked out with the old modifier, and average damage under the Damage bonus is close to it.
