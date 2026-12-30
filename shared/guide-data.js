// Primordium 2.0 guide text more than one app shows, hand-transcribed from Game Guide 2.0: race lore, skill summaries (stat: the
// damage stat, A, S, or K), the background traits intro and sections, the rules sections, starting wealth,
// and starting equipment (condition: the share of full Condition its gear starts at; maxTier: the highest tier it allows). Read by the Codex and by the character sheet's guided
// character creation. Edit game text here only to match the guides.
window.PRIMORDIUM_GUIDE = {
 "raceLore": {
  "Imperios": {
   "id": "imperios",
   "common": "Light Elves",
   "roles": "Mages, Diplomats, Guardians",
   "country": "The Imperial Expanse",
   "population": "4,000,000",
   "deity": "Aurau",
   "appearance": {
    "Skin": "Tan to golden with few or no flaws",
    "Height": "Slightly above average (M: 6'2\", F: 5'9\")",
    "Weight": "Slightly below average for height"
   },
   "desc": "A race of elves generally believed to be the most ancient and pure of elves. They reside in elegant and ancient structures. Wise and swift but frail, their pure blood rapidly repairs their bodies when damaged. They protect their lands with elegance and the wrath of primordium magic."
  },
  "Etherios": {
   "id": "etherios",
   "common": "Dark Elves",
   "roles": "Scouts, Assassins, Rogues",
   "country": "Etriun",
   "population": "2,250,000",
   "deity": "N/A",
   "appearance": {
    "Skin": "Various shades of ashen grey",
    "Height": "Slightly below average (M: 5'6\", F: 5'1\")",
    "Weight": "Average for height"
   },
   "desc": "Elves who used magic to remove themselves from the line of the Imperios. Kind to outsiders while keeping to themselves, with far better capacity to go unseen thanks to their acceptance of the dark. Thought dangerous by many, but calm and well liked by those who know them."
  },
  "Lyros": {
   "id": "lyros",
   "common": "River Elves",
   "roles": "Tradesman, Diplomats, Sailors",
   "country": "Lyra's Well",
   "population": "2,000,000",
   "deity": "Lyra",
   "appearance": {
    "Skin": "Iridescent silvery blue or green",
    "Height": "Approximately average (M: 5'10\", F: 5'4\")",
    "Weight": "Average for height"
   },
   "desc": "Lyros live near the Well of Lyra in stilted wooden structures along the rivers. They welcome all who follow their laws, benefiting from the diversity of trade, and exercise a natural aptitude for languages."
  },
  "Magnion": {
   "id": "magnion",
   "common": "Cinder Orc",
   "roles": "Mercenaries, Warriors",
   "country": "Ashlands",
   "population": "800,000",
   "deity": "Magnis",
   "appearance": {
    "Skin": "Pale green, grey, or black",
    "Height": "Above average (M: 6'4\", F: 6')",
    "Weight": "Above average for height"
   },
   "desc": "Large, strong, resilient folk believed to have once been elven. They live in homes of ashwood and obsidian and are known for orcish weapons of cast lava. Many cultures employ them as craftsmen or mercenaries."
  },
  "Asrahelm": {
   "id": "asrahelm",
   "common": "Mountain Dwarves",
   "roles": "Tanks, Barbarians, Warriors",
   "country": "Vira's Belt",
   "population": "2,500,000",
   "deity": "Vira",
   "appearance": {
    "Skin": "Standard human skin tones",
    "Height": "Well below average (M: 4', F: 4')",
    "Weight": "Well above average for height"
   },
   "desc": "Dwarves of great strongholds built upon and into the mountains. Densely built, thick skinned, powerful defensive warriors with a long rivalry against the Iron dwarves."
  },
  "Uundrahelm": {
   "id": "uundrahelm",
   "common": "Iron Dwarves or Architects",
   "roles": "Engineers, Mages, Craftsmen",
   "country": "The Dwarven Plains",
   "population": "2,500,000",
   "deity": "Kato",
   "appearance": {
    "Skin": "Standard human skin tones",
    "Height": "Well below average (M: 4', F: 4')",
    "Weight": "Above average for height"
   },
   "desc": "Dwarves who specialize in engineering and underground cities that just peek out of the ground. Widely known for their understanding of crafting, they are often called Architect Dwarves."
  },
  "Trin": {
   "id": "trin",
   "common": "Trin, Humans, Men",
   "roles": "Any",
   "country": "Trinimar",
   "population": "5,000,000",
   "deity": "N/A",
   "appearance": {
    "Skin": "Standard human skin tones",
    "Height": "Approximately average (M: 5'10\", F: 5'4\")",
    "Weight": "Average for height"
   },
   "desc": "Unique in their lack of specialization, Trin use their blank slate to fill any role. They live in large cities and towns in the east and are active across the continent."
  },
  "Kled": {
   "id": "kled",
   "common": "Kled, Giants, Men",
   "roles": "Hunters, Warriors, Tanks",
   "country": "The Frostlands",
   "population": "1,000,000",
   "deity": "Commetriun",
   "appearance": {
    "Skin": "Standard tones, generally rather pale",
    "Height": "Giant (M: 6'8\", F: 6'4\")",
    "Weight": "Average for height"
   },
   "desc": "A larger variety of human from the cold North-East, mostly nomads with few permanent strongholds. Rarely at war, but known to unite in a mighty military should the need arise."
  },
  "Druna": {
   "id": "druna",
   "common": "Druna, Ocean Men",
   "roles": "Sailors, Strategists, Leaders",
   "country": "Isles of Drune",
   "population": "3,500,000",
   "deity": "Lyra",
   "appearance": {
    "Skin": "Standard tones, generally tan or dark",
    "Height": "Approximately average (M: 5'10\", F: 5'4\")",
    "Weight": "Average for height"
   },
   "desc": "Humans of the South-Western isles whose society is built around naval capacity. Excellent coordination and an in-born sense of teamwork make them fierce and highly desirable allies."
  },
  "Avichai": {
   "id": "avichai",
   "common": "Chai",
   "roles": "Mages, Healers, Academics",
   "country": "None",
   "population": "200,000",
   "deity": "N/A",
   "appearance": {
    "Skin": "Grey, black, green, yellow, or a combination",
    "Height": "Approximately average (M: 5'10\", F: 5'4\")",
    "Weight": "Well above average for height"
   },
   "desc": "A reptilian humanoid race with stony scales and no permanent home, settling for centuries wherever they find peace, adventure, or knowledge. Strongly connected to Primordium, they excel as scholars and mages."
  },
  "Aquilan": {
   "id": "aquilan",
   "common": "Quills, Birdfolk",
   "roles": "Scouts, Assassins, Agile Soldiers",
   "country": "Vidriun Forest",
   "population": "1,000,000",
   "deity": "No Primary Deity",
   "appearance": {
    "Skin": "Feathers of browns, whites, blacks, greys, and gold",
    "Height": "Slightly below average (M: 5'6\", F: 5'2\")",
    "Weight": "Well below average for height"
   },
   "desc": "A winged eagle-like race living in tree-top towns of the Vidriun Forest. Their flight is powerful but unsustainable, and their society is very secretive. Fragile, with wings as a weak spot."
  }
 },
 "traitsIntro": "Every character begins with 2 Background Trait points and can have up to 6 traits. Traits never change once selected. Some have negative costs, which grant points. You can take one trait for each stat, one for age, one previous job, and one gameplay changing trait.",
 "traitSections": [
  {
   "id": "stats",
   "title": "Stats",
   "groups": [
    "Strength",
    "Agility",
    "Knowledge",
    "Speed",
    "Perception",
    "Speech"
   ],
   "note": "One trait for each stat, whether it raises or lowers it."
  },
  {
   "id": "age",
   "title": "Age",
   "groups": [
    "Age"
   ],
   "note": "One at most."
  },
  {
   "id": "job",
   "title": "Previous job",
   "groups": [
    "Previous job"
   ],
   "note": "What you did before. It starts you in a skill. One at most."
  },
  {
   "id": "other",
   "title": "Other",
   "groups": [
    "Other"
   ],
   "note": "As many as your points allow."
  },
  {
   "id": "major",
   "title": "Gameplay changing",
   "groups": [
    "Gameplay changing"
   ],
   "note": "These change how you play, so talk to your GM first. One at most."
  }
 ],
 "skillNotes": {
  "Sword": {
   "stat": "A",
   "summary": "Precise combat against individual or small groups of targets."
  },
  "Dagger": {
   "stat": "A",
   "summary": "Close range single target combat, deadly against unsuspecting targets."
  },
  "One Handed Axe": {
   "stat": "S",
   "summary": "High lingering damage through bleeding."
  },
  "Mace": {
   "stat": "S",
   "summary": "Damage against lightly armored targets and their weapons."
  },
  "Spear": {
   "stat": "A",
   "summary": "Area denial and precise damage, with 2M reach."
  },
  "Greatsword": {
   "stat": "A",
   "summary": "Combating magic and high level individual targets, with 2M reach."
  },
  "Battle Axe": {
   "stat": "S",
   "summary": "Extreme stacking bleeding damage against high level targets, with 2M reach."
  },
  "Warhammer": {
   "stat": "S",
   "summary": "Damage against heavily armored targets, with 2M reach."
  },
  "Bow": {
   "stat": "A",
   "summary": "Precise ranged damage."
  },
  "Crossbow": {
   "stat": "A",
   "summary": "Heavy ranged damage at a slow pace."
  },
  "Shield": {
   "summary": "Blocking and protecting allies."
  },
  "Fire Magic": {
   "stat": "K",
   "summary": "High damage and lasting flame."
  },
  "Frost Magic": {
   "stat": "K",
   "summary": "Damage and slowing through frozen stacks."
  },
  "Shock Magic": {
   "stat": "K",
   "summary": "Damage that ignores worn metal armor, chaining and charging."
  },
  "Soul Rifting Magic": {
   "stat": "K",
   "summary": "Summoning, reanimating, and harnessing souls."
  },
  "Sensory Magic": {
   "stat": "K",
   "summary": "Emotions, illusions, support, and countering magic."
  },
  "Alteration Magic": {
   "stat": "K",
   "summary": "Altering the world, empowering allies, and bending its laws."
  },
  "Restoration Magic": {
   "stat": "K",
   "summary": "Healing and warding."
  },
  "Strength": {
   "summary": "Raises Strength by 4 when fully trained, with perks that fit it."
  },
  "Agility": {
   "summary": "Raises Agility by 4 when fully trained, with perks that fit it."
  },
  "Knowledge": {
   "summary": "Raises Knowledge by 4 when fully trained, with perks that fit it."
  },
  "Speed": {
   "summary": "Raises Speed by 4 when fully trained, with perks that fit it."
  },
  "Perception": {
   "summary": "Raises Perception by 4 when fully trained, with perks that fit it."
  },
  "Speech": {
   "summary": "Raises Speech by 4 when fully trained, with perks that fit it."
  },
  "Endurance": {
   "summary": "Raises maximum HP instead of a stat."
  },
  "Tactics": {
   "summary": "Improves your tactical deck and how you play it."
  },
  "Crafting": {
   "summary": "Assists every crafting attempt."
  },
  "Roguery": {
   "summary": "Sneaking, lockpicking, pickpocketing, disarming, and traps."
  }
 },
 "rules": [
  {
   "id": "stats",
   "title": "Stats",
   "group": "Character",
   "entries": [
    [
     "HP",
     "Damage you can take and keep going. Average 40 for a player. At 0 a character is downed. Raised every 5th level, by Endurance, or by magic."
    ],
    [
     "Strength",
     "Physical power. Damage stat for the One Handed Axe, Mace, Battle Axe, and Warhammer."
    ],
    [
     "Agility",
     "Precision movement, dodging, catching. Damage stat for the Dagger, Sword, Spear, Greatsword, Bow, and Crossbow."
    ],
    [
     "Knowledge",
     "Critical thinking and understanding. Damage stat for magic."
    ],
    [
     "Speed",
     "Movement is 5M plus Speed (minimum 2M)."
    ],
    [
     "Perception",
     "Noticing things, visually or otherwise. Also modifies initiative."
    ],
    [
     "Speech",
     "How well a character forms words. Players say what they want; the roll decides how well it lands."
    ]
   ]
  },
  {
   "id": "checks",
   "title": "Making Checks",
   "group": "Character",
   "entries": [
    [
     "The check",
     "Roll D10 and add the stat that fits the action, plus any bonuses from skills, perks, traits or items. Meet or beat the difficulty to succeed. The GM names the stat and the difficulty."
    ],
    [
     "Difficulty",
     "The harder the task, the higher you need to roll. The GM decides how hard it is: fresh tracks are easier to follow than day-old ones, and a rough wall is easier to climb than a sheer one."
    ],
    [
     "Helping",
     "One ally who could reasonably help gives +2. They must describe how they help."
    ],
    [
     "Trying again",
     "A failed check can be retried only when something changes: more time, a better tool, a new approach, or a different character."
    ],
    [
     "Group rolls",
     "If a group can logically all take part in a roll to overcome a threshold, a group roll may be made. Each participating character rolls, and the group succeeds if at least half of them succeed. Group-roll bonuses (Druna, Team Oriented) add to every participant's roll."
    ]
   ]
  },
  {
   "id": "creation",
   "title": "Character Creation",
   "group": "Character",
   "entries": [
    [
     "Race",
     "Sets starting HP, stats, and special attributes."
    ],
    [
     "Background traits",
     "2 trait points. Chosen at creation and never change."
    ],
    [
     "Skills",
     "2 skill points, each in a different skill."
    ],
    [
     "Starting wealth",
     "Roll a D4 for your starting marks."
    ],
    [
     "Starting equipment",
     "A separate D4 roll, made with your GM, sets the condition of your equipment. Your GM decides what it includes once they know your character."
    ]
   ]
  },
  {
   "id": "leveling",
   "title": "Leveling and XP",
   "group": "Character",
   "entries": [
    [
     "Start",
     "Level 1 with 0/100 XP, 2 skill points, and 2 trait points."
    ],
    [
     "XP curve",
     "Each level needs 25 more XP than the last (125 for level 3, 150 for level 4, and so on)."
    ],
    [
     "Every level",
     "+1 skill point."
    ],
    [
     "Every 5th level",
     "Milestone: +25 maximum HP and +1 bonus skill point."
    ],
    [
     "Path tiers",
     "Each path tier has a minimum character level: Path Tier 1 at level 5, Tier 2 at level 8, Tier 3 at level 11, and Tier 4 at level 14. From level 14, only your skill points limit any path."
    ],
    [
     "Enemy XP",
     "Listed in each creature's stat block and split evenly across the party. It is set by role and by the party level the creature was built for, not by its own level: role multiplier × (20 + 6 × that party level), rounded with halves up. Minion ×0.25, Standard ×1, Elite ×3, Boss ×10."
    ],
    [
     "Outside combat",
     "Measured in Standard Encounters (SE): the XP of one Standard enemy built for the party's level, given to each player. Up to 0.5 SE for standout roleplay."
    ]
   ]
  },
  {
   "id": "turns",
   "title": "Phases and Initiative",
   "group": "Combat",
   "entries": [
    [
     "Phase",
     "One full round, about 6 to 10 seconds: everyone takes a turn, then the phase resolves. Stacks deal damage, per-phase effects resolve, durations tick."
    ],
    [
     "Initiative",
     "Players roll D10 plus Perception. Enemies have a base of 5 plus or minus their Perception. Players win ties; between players, higher Perception first."
    ],
    [
     "Ambush",
     "Ambushers take a surprise phase first. Ambushed characters can not use Defensive or Quick abilities. Normal initiative starts the next phase."
    ]
   ]
  },
  {
   "id": "actions",
   "title": "Actions and Movement",
   "group": "Combat",
   "entries": [
    [
     "Standard",
     "One Standard ability on your own turn."
    ],
    [
     "Quick",
     "Once per phase, at any time, resolving when played (even between an enemy's movement and its attack)."
    ],
    [
     "Defensive",
     "Once per phase, as a reaction to an enemy's attack. Block and dodge use this reaction."
    ],
    [
     "Without training",
     "Anyone can use a weapon's Tier 0 basic attack without training in it, with their normal Damage bonus."
    ],
    [
     "Unarmed strike",
     "A Standard attack anyone can use with no weapon: strike once with D6. Its damage stat is Strength."
    ],
    [
     "Extra actions",
     "Effects that grant extra actions double Standard abilities only, are short, and do not stack with each other."
    ],
    [
     "Movement",
     "5M plus Speed, minimum 2M. Or make a Speed roll (D10 plus Speed) and move exactly what you roll, same 2M minimum."
    ],
    [
     "Movement reactions",
     "Effects that trigger when someone moves near you, such as Dangerous Reach, are reactions. Some perks and abilities let a character move without triggering them."
    ],
    [
     "Leaving melee range",
     "When someone leaves your melee range by their own movement, you may use your one reaction to strike them once with D6, with any melee weapon or your bare hands. Like every reaction, it gets half your Damage bonus. You can not dodge or block for the rest of that phase, and you can not make this strike if you already have."
    ],
    [
     "Charge",
     "Move at least 4M in a straight line toward a target, then attack it the same turn."
    ],
    [
     "Contests",
     "Both roll D10 plus the named stat; higher wins. Ties go to the defender, except dodges, where ties go to the attacker."
    ]
   ]
  },
  {
   "id": "cards",
   "title": "The Tactical Deck",
   "group": "Combat",
   "entries": [
    [
     "Paying",
     "An ability can be paid for with a card of its rarity or higher."
    ],
    [
     "Hand",
     "Draw 3 at the start of combat. Each played card is replaced immediately."
    ],
    [
     "Pairs",
     "Two cards of the same rarity play as one card a rarity higher (two Legendaries make a Mythic). A paired card may itself be paired: two Epics make a Legendary, and that with the joker makes a Mythic."
    ],
    [
     "Re-Evaluate",
     "A Standard action with no card: discard 1 to 3 cards and draw back to 3."
    ],
    [
     "Out of cards",
     "You may still use Basic abilities, with no card."
    ],
    [
     "Disoriented",
     "Abilities need a card one rarity higher."
    ],
    [
     "Suit riders",
     "Unlocked by Tactics. Spades: reroll one damage die. Hearts: recovery roll or heal 1D4. Diamonds: reroll a natural 1 or failed accuracy. Clubs: +2 armor until your next turn."
    ],
    [
     "Between fights",
     "The deck lasts until a full rest. A breather recovers 8 cards from the discard once per day. A full rest reshuffles everything. After a fight you may discard cards from your hand; if combat begins again shortly, draw back to 3, otherwise keep one card and discard the rest."
    ],
    [
     "Outside combat",
     "No cards. Basic to Uncommon usually need no roll. Rare and above need a D10 roll, and the rarer the ability, the higher it must be. On a failure, wait an encounter and try again."
    ]
   ]
  },
  {
   "id": "damage",
   "title": "Damage",
   "group": "Combat",
   "entries": [
    [
     "Damage bonus",
     "One number for each weapon or magic you use: your damage stat, plus the tier of the weapon or magic focus in your hand, plus your path tier in that skill, plus bonuses that always apply. Shield strikes use the shield's tier. There is no roll to hit in melee."
    ],
    [
     "Two weapons",
     "An off-hand ability uses the Damage bonus of the weapon in your off hand. An ability written to use both weapons uses the average of the two bonuses, rounded down. Everything else uses your main hand."
    ],
    [
     "Hands",
     "The Greatsword, Battle Axe, Warhammer, Bow, and Crossbow need two hands (the Heavy Grip perk lets a Warhammer be held in one). The Sword, Dagger, One Handed Axe, Mace, and Spear need one."
    ],
    [
     "Using your bonus",
     "After you roll an attack, hand your Damage bonus out among its strikes: all on one, or split however you like. Each strike can have its own target. Then armor comes off every strike. A failed strike can not be given any."
    ],
    [
     "Bonus by rarity",
     "The rarity of the ability multiplies your Damage bonus: Rare x1.5, Epic x2, Legendary x3, Mythic x4. Quick and Defensive abilities, and strikes from perks, get half. The multiplier always uses the rarity printed on the ability. Work it out once and round down at the end. When an ability strikes over several phases, the multiplier counts in the first phase only; after that it uses your bonus as it is."
    ],
    [
     "Temporary bonuses",
     "A temporary Damage bonus comes and goes: help from an ally, an elixir, a stat raised during the fight, or a perk with a condition. Add it once per attack, after the multiplier. It is never multiplied or halved."
    ],
    [
     "Area attacks",
     "Roll once for everyone in the area. You have one Damage bonus for the whole ability, shared out among everyone it hits as you choose, not given in full to each."
    ],
    [
     "Critical hits",
     "The extra damage of a critical hit also counts the Damage bonus given to that strike."
    ],
    [
     "Natural 1s",
     "A strike with several dice only fails if every die rolls a 1."
    ],
    [
     "Spell accuracy",
     "Spells hit automatically within their listed range unless the ability says otherwise. Targets may still dodge or block them."
    ],
    [
     "Thresholds",
     "Unless an ability says per strike, thresholds read the total of the attack."
    ],
    [
     "Percentages",
     "Percentage bonuses add together and apply once, after the Damage bonus."
    ],
    [
     "Physical",
     "Weapons. Reduced by armor."
    ],
    [
     "Elemental",
     "Fire, frost, and shock. Reduced by armor unless stated; shock ignores worn metal armor."
    ],
    [
     "Psychic",
     "Ignores armor, reduced by magic resistance."
    ],
    [
     "Radiant",
     "Holy damage that ignores physical armor against undead and unholy targets."
    ],
    [
     "Soul",
     "Soul Rifting damage that ignores physical armor."
    ],
    [
     "Stack damage",
     "Bleed, flame, poison, and acid. Ignores armor and gets no Damage bonus."
    ]
   ]
  },
  {
   "id": "defense",
   "title": "Defense",
   "group": "Combat",
   "entries": [
    [
     "Dodge",
     "Basic Defensive. Agility contest against the attacker; ties go to the attacker. A failed dodge takes 1.5x damage. A natural 1 fails."
    ],
    [
     "Block",
     "Basic Defensive. Block rolls add the shield's tier. A natural 1 fails."
    ],
    [
     "Declaring a dodge or block",
     "Say that you will dodge or block when you are told you are being targeted, before any attack or damage is rolled."
    ],
    [
     "Heavy armor",
     "2 armor per material tier, starting at 2 for Tier 0. Under 3 Strength, it reduces Speed by 2."
    ],
    [
     "Light armor",
     "1 armor per material tier, starting at 1 for Tier 0."
    ],
    [
     "Natural armor",
     "Racial armor and perks such as Thick Skin. Adds to worn armor."
    ],
    [
     "Magic armor",
     "From Alteration. Adds to other armor but not to other Alteration armor."
    ],
    [
     "Resistance",
     "Percentage reduction after armor. Resistances add, capped at 75%. Immunity is separate."
    ],
    [
     "Condition",
     "Weapons and armor break at Condition 0. Weapons start at 12 + 3 per material tier, shields at 14 + 3, armor sets at 10 + 3. Dwarven metals and Pitch have +50%; Mag-Glass and PriGlass -50% (see the Condition table). A failed strike costs the weapon 1 Condition, and a critical hit against you costs your armor 1."
    ],
    [
     "Enemy armor",
     "Armor an enemy wears has Condition like yours. At 0 it breaks and no longer protects them. Hide, scale, and shell can not be broken."
    ],
    [
     "Cover",
     "Ranged weapons lose 20% accuracy against you, and you get +2 to dodge spells that need a clear line to you."
    ],
    [
     "Wards",
     "A ward takes damage first. Armor then reduces whatever gets through. Wards block magic too: a newly cast attack, psychic included, has to get through the ward to harm you."
    ],
    [
     "How many wards",
     "Each caster can keep one ward at a time, unless a perk or ability gives them more, and casting another replaces it. Free and passive wards do not count toward this. Wards from different casters stack."
    ],
    [
     "Wards and stacks",
     "While a ward absorbs an attack, that attack can not add stacks to you. If damage gets through as the ward breaks, that hit can. Stacks and effects you already had before the ward stay, and keep hurting you behind it."
    ],
    [
     "Where a ward protects",
     "A ward in front of you does not stop attacks from the side or behind. A ward around your whole body, or one with no size given, covers every side."
    ]
   ]
  },
  {
   "id": "stacks",
   "title": "Stacks and Conditions",
   "group": "Combat",
   "entries": [
    [
     "Damaging stacks",
     "Bleed, flame, poison, and acid. Each deals 1D4 at the end of the phase. Recovery removes 3 or half, whichever is more."
    ],
    [
     "Stack limit",
     "Level + 3, for players and creatures alike. It is how many stacks an entity can hold before Frozen or Paralysis stops it, and half of it is how much Calm, Anger, or Fear it can ignore."
    ],
    [
     "Frozen",
     "At 3+ stacks an entity is Chilled: no Defensive abilities, and Quick abilities only as Standard on its own turn. More frozen stacks than its stack limit: frozen solid until it recovers."
    ],
    [
     "Paralysis",
     "Each stack is -1 Strength and Agility. More stacks than its stack limit: paralyzed until it recovers."
    ],
    [
     "Static",
     "Stored charge that shock abilities can discharge for damage."
    ],
    [
     "Calm, Anger, Fear",
     "More of one than half its stack limit: Knowledge check against 1D10 + those stacks or be calmed (no offensive action), enraged (attacks whatever is closest), or terrified (flees) for a phase."
    ],
    [
     "Overcharge, Rage, Fury",
     "Personal resources built and spent by Shock, the One Handed Axe, and the Battle Axe. They are not stacks: no recovery rolls, unaffected by stack clearing, and reset at the end of combat."
    ],
    [
     "Recovery",
     "D4 on the afflicted entity's turn. After a new stack a 4 is needed; the target drops by 1 each phase down to 2. A 1 never recovers."
    ],
    [
     "Disoriented",
     "All abilities have their rarity increased by one."
    ],
    [
     "Weakened",
     "Stats reduced by an ability."
    ],
    [
     "Silenced",
     "Can not cast magic abilities."
    ],
    [
     "Invisible",
     "Can not be seen, but can be perceived through interactions with physical objects. It works like hiding: an enemy must win a Perception contest before targeting you, and your first attack is a sneak attack and ends the invisibility."
    ],
    [
     "Immobilized",
     "Can not move."
    ],
    [
     "Held or pinned",
     "The same thing under two names. Can not move, dodge, block, or use channeled abilities, but can still fight. Once each phase, a Strength contest to break free, which costs no action."
    ],
    [
     "Stunned",
     "Can not act."
    ]
   ]
  },
  {
   "id": "keywords",
   "title": "Ability Keywords",
   "group": "Combat",
   "entries": [
    [
     "Melee range",
     "Within the weapon's reach of the user. The Spear, Greatsword, Battle Axe, and Warhammer reach 2M. Every other melee weapon, and bare hands, reach 1M."
    ],
    [
     "Armor penetration (AP)",
     "Armor directly ignored when the ability is used on a target. If a target has 5 armor and an ability has 4AP, only 1 point of damage is mitigated by the armor per strike."
    ],
    [
     "Accuracy",
     "The chance a ranged attack hits. A D10 or D20 is rolled for accuracy before the attack damage is rolled."
    ],
    [
     "Ward",
     "A barrier with its own HP that absorbs damage before it reaches its target. See Wards under Defense."
    ],
    [
     "Entity with knowledge",
     "Anything with a mind, animals included. Mindless creatures, such as slimes and strawmen, do not count."
    ],
    [
     "Temporary HP",
     "Absorbs damage first. It does not stack (take the higher amount) and lasts until a rest unless stated otherwise."
    ],
    [
     "Deflect",
     "Prevent an attack or an amount of damage by redirecting it. Differs from Reflect by being uncontrolled."
    ],
    [
     "Reflect",
     "Prevent an attack or an amount of damage by redirecting it back at the entity that used the ability."
    ]
   ]
  },
  {
   "id": "stealth",
   "title": "Sneak Attacks",
   "group": "Combat",
   "entries": [
    [
     "Hiding",
     "A contest of sneaking against each observer's Perception. In combat it needs cover and Roguery Base Tier 2 (Standard) or the Shadow path (Quick)."
    ],
    [
     "Sneak attack",
     "An attack against an unaware target. It can not be dodged or blocked, and it reveals the attacker. Extra damage comes only from perks."
    ]
   ]
  },
  {
   "id": "death",
   "title": "Dying and Death",
   "group": "Combat",
   "entries": [
    [
     "Downed",
     "At 0 HP or below, which count the same. Can not act, and a 3-phase death clock starts."
    ],
    [
     "Hit while downed",
     "Removes one phase from the clock per hit. A hit on a stabilized character starts the clock again, with the phases that were left."
    ],
    [
     "Stabilize",
     "Adjacent ally, Standard action, Knowledge check. Stops the clock; stays downed until healed or rested."
    ],
    [
     "Healing back",
     "Two things bring a downed character back during a fight, before the clock runs out. An adjacent ally can use a healing potion on them, once per character per fight. Deep Healing (Restoration Base Tier 4) works at range with no limit, within the 3 phases. Healing starts from 0 HP."
    ],
    [
     "After the fight",
     "Outside combat, a healer can bring a downed character back to normal, as long as they have not died."
    ],
    [
     "Prevent falling",
     "Only one such effect may trigger per character per combat."
    ],
    [
     "Death",
     "When the clock runs out. Permanent unless the GM rules otherwise."
    ]
   ]
  },
  {
   "id": "rest",
   "title": "Rest",
   "group": "World",
   "entries": [
    [
     "Breather",
     "About 10 minutes, once per day. Recover 8 cards from the discard, regain 25% of maximum HP, clear all stacks."
    ],
    [
     "Full rest",
     "6 to 8 hours, once per day. Full HP, full deck reshuffle, stacks cleared, once-per-day and once-per-rest abilities restored. Stabilized characters recover."
    ]
   ]
  },
  {
   "id": "exploration",
   "title": "Exploration",
   "group": "World",
   "entries": [
    [
     "Carrying",
     "10 + Strength significant items. Over that: -2 Speed. At double: no running or rolled movement."
    ],
    [
     "Falling",
     "Damage by size, ignoring armor: Tiny none, Small 1D6 per 5M, Average 1D6 per 2.5M, Large 1D8 per 2.5M, Huge 1D10 per 2.5M, Massive 1D12 per 2.5M. Under 2.5M is harmless, and damage stops growing at 50M. Hitting a wall counts as a fall for the distance that was left."
    ],
    [
     "Climbing",
     "Half speed. Agility or Strength check, harder on a sheer surface than a rough one; failure means a fall."
    ],
    [
     "Flight",
     "Flyers move in any direction at their normal movement or a stated flight speed. If flight ends in midair, the falling rule applies."
    ],
    [
     "Difficult terrain",
     "Costs double movement."
    ],
    [
     "Chases",
     "Both make Speed rolls each phase; the leader gains 1M per point of difference. Escape at a 10M lead or by breaking line of sight."
    ],
    [
     "Traps",
     "Snare: Agility contest or be held until a Strength check frees you. Alarm: alerts the trapper. Spike: D10 ignoring armor. Spot or disarm: Perception or Agility check, harder the better the trapper is at Roguery."
    ],
    [
     "Tracking",
     "Perception check. Fresh tracks are easiest to follow; age, rain, and hard ground make it harder."
    ],
    [
     "NPC attitudes",
     "Hostile, Unfriendly, Neutral, Friendly, Allied. A successful persuasion moves one step, and a great one can move two; a bad failure moves one step worse."
    ],
    [
     "Languages",
     "Everyone speaks Common plus their race's language."
    ],
    [
     "Overlapping effects",
     "Identical effects do not stack."
    ]
   ]
  },
  {
   "id": "crafting",
   "title": "Crafting and Enchanting",
   "group": "World",
   "entries": [
    [
     "The check",
     "D10 + Knowledge + crafting bonus against the recipe's threshold."
    ],
    [
     "Results",
     "Natural 1 loses all materials. Below threshold loses half (none at Crafting Base Tier 4). Beat by 5+: great success, +50% Condition."
    ],
    [
     "Time",
     "Small 2h, medium 4h, large 8h, plus 1h per material tier. Careful work doubles time for +2; rushing halves it for -2."
    ],
    [
     "Where",
     "Field kit for Tier 0 to 1 and repairs. Higher work needs a forge or enchanting circle."
    ],
    [
     "Materials",
     "About 40% of the finished item's value."
    ],
    [
     "Enchant ranks",
     "Ranks 1 to 4, thresholds 10, 14, 18, 22. An item holds up to rank 1 + half its material tier."
    ],
    [
     "Active enchantments",
     "2 soul shards per rank to create, 1 per rank per use. Quick action, no card."
    ],
    [
     "Passive enchantments",
     "5 soul shards per rank to create, always on."
    ],
    [
     "Soul shards",
     "A trapped soul gives one per level of the creature. Mage merchants sell at 25 marks, buy at 12. Kept in a soul vessel (15 each; an empty one is about 100 marks)."
    ]
   ]
  },
  {
   "id": "currency",
   "title": "Marks and Prices",
   "group": "World",
   "entries": [
    [
     "Coins",
     "Copper mark = 1. Silver mark = 10. Gold mark = 100. Players track one total."
    ],
    [
     "Prices",
     "Meal about 1, inn night about 3, laborer's day about 5, horse about 150. Weapon, armor and ammunition prices roughly double per material tier: an Iron sword is 55, a PriSteel sword 8,000 (see the Prices table)."
    ],
    [
     "Selling",
     "Merchants buy at 50% of value (60% with Haggler)."
    ],
    [
     "Consumables",
     "Drinking, throwing, or applying is a Quick action with no card. Thrown items: 80% accuracy at 5M."
    ]
   ]
  }
 ],
 "wealth": [
  {
   "roll": 1,
   "marks": 0
  },
  {
   "roll": 2,
   "marks": 35
  },
  {
   "roll": 3,
   "marks": 70
  },
  {
   "roll": 4,
   "marks": 100
  }
 ],
 "equipment": [
  {
   "roll": 1,
   "gear": "Damaged: basic Tier 0 gear at half Condition.",
   "condition": 0.5,
   "maxTier": 0
  },
  {
   "roll": 2,
   "gear": "Worn: basic Tier 0 gear at three quarters Condition.",
   "condition": 0.75,
   "maxTier": 0
  },
  {
   "roll": 3,
   "gear": "Functional: basic Tier 0 gear in good condition.",
   "condition": 1,
   "maxTier": 0
  },
  {
   "roll": 4,
   "gear": "Functional low-level gear (Tier 0 to 1) that supports the character's build.",
   "condition": 1,
   "maxTier": 1
  }
 ]
};
